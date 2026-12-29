import {browser} from '@type-editor/commons';
import type {PmEditorView, PmMouseDown, PmSelection} from '@type-editor/editor-types';
import type {PmNode, ResolvedPos} from '@type-editor/model';
import {selectionBetween} from '@type-editor/selection-util';
import {Selection, SelectionFactory} from '@type-editor/state';

import {type ClickType, runClickHandlers} from './click-handlers';
import {getWordAt} from './get-word-at';
import {selectionForTripleClick} from './selection-for-triple-click';

/** A document position found for mouse coordinates. */
export interface MousePos {
    pos: number;
    inside: number;
    affinity: -1 | 0 | 1;
}

interface SelectionRange {
    from: number;
    to: number;
}

interface DragInfo {
    node: PmNode;
    elt: Element | undefined;
    pos: number;
    addAttr: boolean;
}

// Min mouse movement to consider as drag vs click (px)
const MOUSE_MOVE_THRESHOLD = 8;

// Distance from the scroll container edge at which drag scrolling starts (px)
const DRAG_SCROLL_MARGIN = 6;

const SELECT_NODE_MODIFIER: 'metaKey' | 'ctrlKey' = browser.mac ? 'metaKey' : 'ctrlKey';

/**
 * Manages a mouse press in the editor. Creates the editor selection for the
 * pressed position (and for the positions the mouse is dragged over), unless
 * the press may start dragging a node or the selected content.
 */
export class MouseDown implements PmMouseDown {

    /** The document when the mouse press started */
    private readonly startDoc: PmNode;
    /** Whether the node selection modifier key was held */
    private readonly selectNode: boolean;
    /** True if this is a shift selection */
    private readonly extend: boolean;
    /** Information about the node (or selection) that this press may drag */
    private _mightDrag: DragInfo | boolean;
    private didMove = false;
    private lastPos = -1;
    private readonly scrollParents: { x: HTMLElement | null, y: HTMLElement | null };
    private scrollSpeedX = 0;
    private scrollSpeedY = 0;
    private scrolling: ReturnType<typeof setInterval> | null = null;
    private lastEvent: MouseEvent;

    /**
     * Anchor for the selection. With shift held, this will be the original
     * start selection. Otherwise, it'll be the selection created for the
     * initial position.
     */
    private anchorRange: SelectionRange | null = null;
    /**
     * If the document changes during selection, we try to reconstruct an
     * anchor from the (document-relative) coordinates of the old one.
     */
    private anchorDoc: PmNode;
    private readonly anchorOffset: { x: number, y: number; };

    private readonly upHandler: (event: MouseEvent) => void;
    private readonly moveHandler: (event: MouseEvent) => void;

    /**
     * @param view - The editor view
     * @param startPos - The document position where the mouse press occurred
     * @param event - The mousedown event
     * @param type - Whether this is a single, double, or triple click
     */
    constructor(private readonly view: PmEditorView,
                private readonly startPos: MousePos,
                private readonly event: MouseEvent,
                private readonly type: ClickType) {
        this.startDoc = view.state.doc;
        this.selectNode = event[SELECT_NODE_MODIFIER];
        this.extend = event.shiftKey;
        this.anchorDoc = this.startDoc;
        this.scrollParents = scrollableParents(view.dom);
        this.lastEvent = event;

        const startBase = docBase(view);
        if (this.extend) {
            const sel: PmSelection = view.state.selection;
            const isNodeSel: boolean = sel.isNodeSelection();
            this.anchorRange = isNodeSel ? {from: sel.from, to: sel.to} : {from: sel.anchor, to: sel.anchor};
            const rect = isNodeSel
                ? (view.nodeDOM(sel.from) as HTMLElement).getBoundingClientRect()
                : view.coordsAtPos(sel.anchor);
            this.anchorOffset = {
                x: (rect.left + rect.right) / 2 - startBase.x,
                y: (rect.top + rect.bottom) / 2 - startBase.y
            };
        } else {
            this.anchorOffset = {x: event.clientX - startBase.x, y: event.clientY - startBase.y};
        }

        this._mightDrag = type === 'singleClick' ? this.findMightDrag() : false;

        this.upHandler = this.up.bind(this);
        this.moveHandler = this.move.bind(this);
        const doc = view.dom.ownerDocument;
        doc.addEventListener('mouseup', this.upHandler);
        doc.addEventListener('mousemove', this.moveHandler);

        if (!this._mightDrag) {
            this.select(this.startPos);
        }
    }

    /** Information about a potential drag operation */
    get mightDrag(): DragInfo | boolean {
        return this._mightDrag;
    }

    /**
     * Cleans up the mouse down state, removing event listeners and
     * restoring DOM attributes that were modified for dragging.
     */
    public done(): void {
        const doc = this.view.dom.ownerDocument;
        doc.removeEventListener('mouseup', this.upHandler);
        doc.removeEventListener('mousemove', this.moveHandler);

        if (this.view.input.mouseDown === this) {
            this.view.input.mouseDown = null;
        }

        const drag: DragInfo | boolean = this._mightDrag;
        if (typeof drag === 'object' && drag.addAttr) {
            this.view.domObserver.stopped(() => { drag.elt.removeAttribute('draggable'); });
        }
        this.setScrollSpeed(0, 0);
    }

    /**
     * Determines whether the press may be the start of a drag, and prepares
     * the DOM (makes the element draggable) when it is.
     */
    private findMightDrag(): DragInfo | boolean {
        const {view, startPos} = this;
        const {selection} = view.state;
        let targetNode: PmNode;
        let targetPos: number;
        let targetSelected = false;

        if (selection.isNodeSelection() && selection.from <= startPos.pos && startPos.pos < selection.to) {
            targetPos = selection.from;
            targetNode = selection.node;
            targetSelected = true;
        } else if (startPos.inside > -1) {
            targetNode = view.state.doc.nodeAt(startPos.inside);
            targetPos = startPos.inside;
        } else {
            const $pos: ResolvedPos = view.state.doc.resolve(startPos.pos);
            targetNode = $pos.parent;
            targetPos = $pos.depth ? $pos.before() : -1;
        }

        if (targetSelected
            || (targetPos > -1 && targetNode.type.spec.draggable && targetNode.type.spec.selectable)) {

            const elt = view.docView.descAt(targetPos)?.nodeDOM as HTMLElement | undefined;
            const info: DragInfo = {node: targetNode, elt, pos: targetPos, addAttr: false};
            if (elt && !elt.draggable) {
                info.addAttr = true;
                view.domObserver.stopped(() => {
                    elt.draggable = true;
                });
            }
            return info;
        }
        return isInSelection(view, this.event);
    }

    private up(event: MouseEvent): void {
        this.done();

        if (!this.view.dom.contains(event.target as HTMLElement)) {
            return;
        }

        let pos: MousePos = this.startPos;
        if (this.view.state.doc !== this.startDoc) {
            pos = eventPos(this.view, event);
        }

        let handled = false;
        if (!this.didMove) {
            handled = runClickHandlers(this.view, this.type, pos.pos, pos.inside, event, this.selectNode);
        }
        if (!handled && this.lastPos < 0) {
            this.select(pos);
        }
        event.preventDefault();
    }

    private move(event: MouseEvent): void {
        if (event.buttons === 0) {
            this.done();
            return;
        }

        if (!this.didMove
            && (Math.abs(this.event.clientX - event.clientX) > MOUSE_MOVE_THRESHOLD
                || Math.abs(this.event.clientY - event.clientY) > MOUSE_MOVE_THRESHOLD)) {
            this.didMove = true;
            this._mightDrag = false;
        }

        if (!this._mightDrag) {
            this.select(eventPos(this.view, event));
        }
        event.preventDefault();
        this.lastEvent = event;

        const win: Window = this.view.dom.ownerDocument.defaultView ?? window;
        let left = 0, top = 0, right = win.innerWidth, bottom = win.innerHeight;
        if (this.scrollParents.x) {
            ({left, right} = this.scrollParents.x.getBoundingClientRect());
        }
        if (this.scrollParents.y) {
            ({top, bottom} = this.scrollParents.y.getBoundingClientRect());
        }

        let sx = 0, sy = 0;
        if (event.clientX <= left + DRAG_SCROLL_MARGIN) {
            sx = -dragScrollSpeed(left - event.clientX);
        } else if (event.clientX >= right - DRAG_SCROLL_MARGIN) {
            sx = dragScrollSpeed(event.clientX - right);
        }
        if (event.clientY <= top + DRAG_SCROLL_MARGIN) {
            sy = -dragScrollSpeed(top - event.clientY);
        } else if (event.clientY >= bottom - DRAG_SCROLL_MARGIN) {
            sy = dragScrollSpeed(event.clientY - bottom);
        }
        this.setScrollSpeed(sx, sy);
    }

    private setScrollSpeed(sx: number, sy: number): void {
        this.scrollSpeedX = sx;
        this.scrollSpeedY = sy;
        if (sx || sy) {
            this.scrolling ??= setInterval(() => { this.scroll(); }, 50);
        } else if (this.scrolling !== null) {
            clearInterval(this.scrolling);
            this.scrolling = null;
        }
    }

    private scroll(): void {
        const {scrollSpeedX: x, scrollSpeedY: y} = this;
        const win: Window | null = this.view.dom.ownerDocument.defaultView;
        if (x) {
            if (this.scrollParents.x) {
                this.scrollParents.x.scrollLeft += x;
            }
            win?.scrollBy(x, 0);
        }
        if (y) {
            if (this.scrollParents.y) {
                this.scrollParents.y.scrollTop += y;
            }
            win?.scrollBy(0, y);
        }
        if (!this._mightDrag) {
            this.select(eventPos(this.view, this.lastEvent));
        }
    }

    /**
     * Updates the editor selection for the given mouse position, extending
     * from the anchor range created at the start of the press.
     */
    private select(pos: MousePos): void {
        if (pos.pos === this.lastPos) {
            return;
        }
        const first: boolean = this.lastPos < 0;
        if (!first) {
            this.didMove = true;
        }
        this.lastPos = pos.pos;

        const {view} = this;
        const {doc} = view.state;
        let selection: PmSelection | null = this.rangeForPos(doc, pos, first);
        if (!selection) {
            return;
        }

        if (first && !this.extend) {
            this.anchorRange = selection;
        } else {
            if (!doc.eq(this.anchorDoc)) {
                this.restoreAnchor();
            }
            if (this.anchorRange && this.anchorRange.from < selection.from) {
                selection = selectionBetween(view, doc.resolve(this.anchorRange.from), doc.resolve(selection.to));
            } else if (this.anchorRange && this.anchorRange.to > selection.to) {
                selection = selectionBetween(view, doc.resolve(this.anchorRange.to), doc.resolve(selection.from));
            }
        }

        if (first || !selection.eq(view.state.selection)) {
            view.input.mouseSelecting = pos;
            try {
                view.dispatch(view.state.transaction.setSelection(selection).setMeta('pointer', true));
            } finally {
                view.input.mouseSelecting = null;
            }
        }
    }

    /** The selection a click of this press's type would create at the position. */
    private rangeForPos(doc: PmNode, pos: MousePos, first: boolean): PmSelection | null {
        switch (this.type) {
            case 'singleClick':
                return clickedRange(this.view, doc, pos);
            case 'doubleClick':
                return getWordAt(doc, pos.pos);
            default:
                return selectionForTripleClick(doc, pos.inside, first);
        }
    }

    /**
     * Re-derives the anchor range after the document changed during the
     * selection, by mapping it through the change when possible, and by
     * re-querying the screen coordinates when not.
     */
    private restoreAnchor(): void {
        const range: SelectionRange | null = this.anchorRange;
        if (!range) {
            return;
        }

        const oldDoc: PmNode = this.anchorDoc;
        const newDoc: PmNode = this.view.state.doc;
        const diffStart: number | null = oldDoc.content.findDiffStart(newDoc.content);
        let diffEnd: { a: number; b: number } | null;

        if (diffStart !== null && diffStart >= range.to) {
            // Change is after the anchor, stay in place
        } else if ((diffEnd = oldDoc.content.findDiffEnd(newDoc.content)) && diffEnd.a <= range.from) {
            // Change is before the anchor. Offset
            const offset: number = newDoc.content.size - oldDoc.content.size;
            this.anchorRange = {from: range.from + offset, to: range.to + offset};
        } else {
            // Try to re-query the screen coords
            const base = docBase(this.view);
            const pos = this.view.posAtCoords({left: this.anchorOffset.x + base.x, top: this.anchorOffset.y + base.y});
            this.anchorRange = pos ? this.rangeForPos(newDoc, pos, false) : null;
        }
        this.anchorDoc = newDoc;
    }
}

/**
 * The position for a mouse event, with coordinates clamped to the editor so
 * that dragging outside of it still yields a position.
 */
function eventPos(view: PmEditorView, event: MouseEvent): MousePos {
    const rect: DOMRect = view.dom.getBoundingClientRect();
    const pos = view.posAtCoords({
        left: Math.max(rect.left + 3, Math.min(rect.right - 3, event.clientX)),
        top: Math.max(rect.top + 3, Math.min(rect.bottom - 3, event.clientY))
    });
    if (pos) {
        return pos;
    }
    const win: Window = view.dom.ownerDocument.defaultView ?? window;
    const before: boolean = event.clientY < rect.top
        || (win.getComputedStyle(view.dom).direction === 'ltr' ? event.clientX < rect.left : event.clientX > rect.right);
    return {pos: before ? 0 : view.state.doc.content.size, inside: -1, affinity: 0};
}

function dragScrollSpeed(dist: number): number {
    return Math.max(0, dist) * 0.7 + 8;
}

/** The nearest horizontally and vertically scrollable ancestors of the element. */
function scrollableParents(dom: HTMLElement): { x: HTMLElement | null, y: HTMLElement | null } {
    const doc: Document = dom.ownerDocument;
    let x: HTMLElement | null = null;
    let y: HTMLElement | null = null;
    let cur: Node | null = dom;
    while (cur && cur !== doc.body && !(x && y)) {
        if (cur.nodeType === 1) {
            const elt = cur as HTMLElement;
            const style: CSSStyleDeclaration = getComputedStyle(elt);
            if (!y && elt.scrollHeight > elt.clientHeight && /scroll|auto/.test(style.overflowY)) {
                y = elt;
            }
            if (!x && elt.scrollWidth > elt.clientWidth && /scroll|auto/.test(style.overflowX)) {
                x = elt;
            }
            cur = elt.assignedSlot ?? elt.parentNode;
        } else if (cur.nodeType === 11) {
            cur = (cur as ShadowRoot).host;
        } else {
            break;
        }
    }
    return {x, y};
}

/** The document-relative origin of the editor, used to track positions across scrolling and layout changes. */
function docBase(view: PmEditorView): { x: number, y: number; } {
    const rect: DOMRect = view.dom.getBoundingClientRect();
    return {x: rect.left - view.dom.scrollLeft, y: rect.top - view.dom.scrollTop};
}

/** The selection for a plain click at the position: a node selection for selectable atoms, a text selection otherwise. */
function clickedRange(view: PmEditorView, doc: PmNode, pos: MousePos): PmSelection {
    if (pos.inside > -1) {
        const target: PmNode = doc.nodeAt(pos.inside);
        if (target.isAtom && Selection.isNodeSelectable(target)) {
            return SelectionFactory.createNodeSelection(doc, pos.inside);
        }
    }
    const $pos: ResolvedPos = doc.resolve(pos.pos);
    return selectionBetween(view, $pos, $pos, pos.affinity);
}

/** Whether the mouse event happened on top of the currently selected (non-empty) content. */
function isInSelection(view: PmEditorView, event: MouseEvent): boolean {
    const {selection} = view.state;
    if (selection.empty) {
        return false;
    }

    const sel: ReturnType<PmEditorView['domSelection']> = view.domSelection();
    if (!sel || sel.rangeCount === 0) {
        return true;
    }

    const rects: DOMRectList = sel.getRangeAt(0).getClientRects();
    for (const rect of rects) {
        if (rect.left <= event.clientX && rect.right >= event.clientX
            && rect.top <= event.clientY && rect.bottom >= event.clientY) {
            return true;
        }
    }
    return false;
}
