import type {PmEditorView, PmSelection} from '@type-editor/editor-types';
import type {PmNode, ResolvedPos} from '@type-editor/model';
import {SelectionFactory, Selection} from '@type-editor/state';

/**
 * The kinds of mouse click the mouse handling distinguishes between.
 */
export type ClickType = 'singleClick' | 'doubleClick' | 'tripleClick';

type ContextHandlerName = 'handleClickOn' | 'handleDoubleClickOn' | 'handleTripleClickOn';

/**
 * Runs click handlers (handleClickOn, handleDoubleClickOn, handleTripleClickOn)
 * for nodes in the editor tree, traversing from the clicked position up through
 * parent nodes.
 *
 * @param view - The editor view
 * @param propName - The name of the handler prop to invoke
 * @param pos - The document position where the click occurred
 * @param inside - The position inside the clicked node (-1 if not inside a node)
 * @param event - The mouse event
 * @returns True if a handler processed the click
 */
function runHandlerOnContext(view: PmEditorView,
                             propName: ContextHandlerName,
                             pos: number,
                             inside: number,
                             event: MouseEvent): boolean {
    if (inside === -1) {
        return false;
    }

    const $pos: ResolvedPos = view.state.doc.resolve(inside);

    // Walk up the node hierarchy from innermost to outermost,
    // giving each node a chance to handle the click
    for (let i = $pos.depth + 1; i > 0; i--) {
        if (view.someProp(propName, callbackFunc => i > $pos.depth
            ? callbackFunc(view, pos, $pos.nodeAfter, $pos.before(i), event, true)
            : callbackFunc(view, pos, $pos.node(i), $pos.before(i), event, false))) {

            return true;
        }
    }
    return false;
}

/**
 * Updates the editor selection, focusing the editor if necessary and
 * dispatching a transaction if the selection changed.
 */
function updateSelection(view: PmEditorView, selection: PmSelection, origin: string): void {
    if (!view.focused) {
        view.focus();
    }

    if (view.state.selection.eq(selection)) {
        return;
    }

    const transaction = view.state.transaction.setSelection(selection);
    if (origin === 'pointer') {
        transaction.setMeta('pointer', true);
    }
    view.dispatch(transaction);
}

/**
 * Attempts to select a leaf node (atom) at the clicked position if it's selectable.
 */
function selectClickedLeaf(view: PmEditorView, inside: number): boolean {
    if (inside === -1) {
        return false;
    }

    const $pos: ResolvedPos = view.state.doc.resolve(inside);
    const node: PmNode = $pos.nodeAfter;

    if (node && node.isAtom && Selection.isNodeSelectable(node)) {
        updateSelection(view, SelectionFactory.createNodeSelection($pos), 'pointer');
        return true;
    }

    return false;
}

/**
 * Attempts to select a node at the clicked position, cycling through node
 * selections when clicking on already-selected nodes with the selectNode modifier.
 */
function selectClickedNode(view: PmEditorView, inside: number): boolean {
    if (inside === -1) {
        return false;
    }

    const selection: PmSelection = view.state.selection;
    let selectedNode: PmNode | undefined;
    let selectAt: number | undefined;

    if (selection.isNodeSelection()) {
        selectedNode = selection.node;
    }

    const $pos: ResolvedPos = view.state.doc.resolve(inside);

    // Walk up the node tree to find selectable nodes
    for (let i = $pos.depth + 1; i > 0; i--) {
        const node: PmNode = i > $pos.depth ? $pos.nodeAfter : $pos.node(i);

        if (Selection.isNodeSelectable(node)) {
            // If we're clicking on an already selected node, select its parent instead
            // (allowing users to "cycle out" of nested selections)
            if (selectedNode && selection.$from.depth > 0
                && i >= selection.$from.depth
                && $pos.before(selection.$from.depth + 1) === selection.$from.pos) {

                selectAt = $pos.before(selection.$from.depth);
            } else {
                selectAt = $pos.before(i);
            }

            break;
        }
    }

    if (selectAt !== undefined) {
        updateSelection(view, SelectionFactory.createNodeSelection(view.state.doc, selectAt), 'pointer');
        return true;
    }
    return false;
}

/**
 * Handles a single click in the editor. Runs custom handlers first, then
 * attempts to select a node or leaf based on the selectNode flag.
 */
function handleSingleClick(view: PmEditorView,
                           pos: number,
                           inside: number,
                           event: MouseEvent,
                           selectNode: boolean): boolean {
    return runHandlerOnContext(view, 'handleClickOn', pos, inside, event)
        || view.someProp('handleClick', callbackFunc => callbackFunc(view, pos, event))
        || (selectNode ? selectClickedNode(view, inside) : selectClickedLeaf(view, inside));
}

/**
 * Handles a double click in the editor. Delegates to custom handlers.
 */
function handleDoubleClick(view: PmEditorView, pos: number, inside: number, event: MouseEvent): boolean {
    return runHandlerOnContext(view, 'handleDoubleClickOn', pos, inside, event)
        || view.someProp('handleDoubleClick', callbackFunc => callbackFunc(view, pos, event));
}

/**
 * Handles a triple click in the editor. Delegates to custom handlers.
 */
function handleTripleClick(view: PmEditorView, pos: number, inside: number, event: MouseEvent): boolean {
    return runHandlerOnContext(view, 'handleTripleClickOn', pos, inside, event)
        || view.someProp('handleTripleClick', callbackFunc => callbackFunc(view, pos, event));
}

/**
 * Runs the custom click handlers matching the given click type.
 *
 * @returns True if a handler (or default node-selection behavior) handled the click
 */
export function runClickHandlers(view: PmEditorView,
                                 type: ClickType,
                                 pos: number,
                                 inside: number,
                                 event: MouseEvent,
                                 selectNode: boolean): boolean {
    switch (type) {
        case 'singleClick':
            return !!handleSingleClick(view, pos, inside, event, selectNode);
        case 'doubleClick':
            return !!handleDoubleClick(view, pos, inside, event);
        default:
            return !!handleTripleClick(view, pos, inside, event);
    }
}
