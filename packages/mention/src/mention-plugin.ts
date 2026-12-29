import type { PmEditorState, PmEditorView, PmPlugin } from '@type-editor/editor-types';
import type { PmNode } from '@type-editor/model';
import { Plugin, PluginKey } from '@type-editor/state';

import type { MentionPluginOptions, MentionUser } from './types';
import { UserStore } from './UserStore';

const DEFAULT_CACHE_DURATION = 5 * 60 * 1000;

export const mentionPluginKey: PluginKey = new PluginKey('mention');

interface MentionMatch {
    from: number;
    to: number;
    query: string;
}

/**
 * Creates the mention plugin. Typing the trigger character followed by at least one character
 * opens a popup with matching users; selecting one replaces the typed text by a non-editable
 * mention node.
 */
export function mentionPlugin(options: MentionPluginOptions): PmPlugin {
    const triggerChar: string = options.triggerChar ?? '@';
    const nodeName: string = options.nodeName ?? 'mention';
    const visibleItems: number = options.visibleItems ?? 5;
    const noMatchText: string = options.noMatchText ?? 'No match';
    const store = new UserStore(options.users, options.cacheDuration ?? DEFAULT_CACHE_DURATION);

    return new Plugin({
        key: mentionPluginKey,
        view(view: PmEditorView) {
            const controller = new MentionController(view, store, triggerChar, nodeName, visibleItems, noMatchText);
            return {
                update: (updatedView: PmEditorView) => { controller.update(updatedView.state); },
                destroy: () => { controller.destroy(); },
            };
        },
    });
}

/** Finds `<trigger><query>` directly before the cursor; the trigger must start a word. */
export function findMention(state: PmEditorState, triggerChar: string): MentionMatch | null {
    const { selection } = state;
    if (!selection.empty || !selection.$from.parent.isTextblock || selection.$from.parent.type.spec.code) {
        return null;
    }
    const $from = selection.$from;
    const textBefore: string = $from.parent.textBetween(0, $from.parentOffset, undefined, '\ufffc');
    const index: number = textBefore.lastIndexOf(triggerChar);
    if (index < 0) {
        return null;
    }
    const query: string = textBefore.slice(index + triggerChar.length);
    if (query.length === 0 || /\s|\ufffc/.test(query)) {
        return null;
    }
    if (index > 0 && !/\s/.test(textBefore.charAt(index - 1))) {
        return null;
    }
    const from: number = $from.start() + index;
    return { from, to: $from.pos, query };
}

class MentionController {

    private popup: HTMLElement | null = null;
    private items: Array<MentionUser> = [];
    private selected = 0;
    private match: MentionMatch | null = null;
    private dismissedAt = -1;
    private token = 0;

    constructor(private readonly view: PmEditorView,
                private readonly store: UserStore,
                private readonly triggerChar: string,
                private readonly nodeName: string,
                private readonly visibleItems: number,
                private readonly noMatchText: string) {
        // Capture phase on the document, so that navigation keys are consumed before the editor's
        // own key handling (e.g. a keymap binding Enter to "split block") sees them.
        view.dom.ownerDocument.addEventListener('keydown', this.onKeyDown, true);
    }

    private readonly onKeyDown = (event: KeyboardEvent): void => {
        if (!(event.target instanceof Node) || !this.view.dom.contains(event.target)) {
            return;
        }
        if (this.handleKey(event) || this.handleDelete(event)) {
            event.stopPropagation();
        }
    };

    /** Mentions are not selectable, so Backspace/Delete next to one removes it directly. */
    private handleDelete(event: KeyboardEvent): boolean {
        const backward: boolean = event.key === 'Backspace';
        if ((!backward && event.key !== 'Delete') || event.ctrlKey || event.metaKey || event.altKey) {
            return false;
        }
        const { state } = this.view;
        const { selection } = state;
        if (!selection.empty) {
            return false;
        }
        const node: PmNode | null | undefined = backward ? selection.$from.nodeBefore : selection.$from.nodeAfter;
        if (node?.type.name !== this.nodeName) {
            return false;
        }
        const pos: number = selection.from;
        this.view.dispatch(state.transaction.delete(backward ? pos - node.nodeSize : pos, backward ? pos : pos + node.nodeSize));
        event.preventDefault();
        return true;
    }

    public update(state: PmEditorState): void {
        const match: MentionMatch | null = findMention(state, this.triggerChar);
        if (!match || match.from === this.dismissedAt) {
            if (!match) {
                this.dismissedAt = -1;
            }
            this.close();
            return;
        }

        const token: number = ++this.token;
        this.match = match;
        if (this.store.isFresh()) {
            this.show(match);
            return;
        }
        void this.store.ensureLoaded().then(() => {
            if (token === this.token) {
                this.show(match);
            }
        });
    }

    private handleKey(event: KeyboardEvent): boolean {
        if (!this.popup) {
            return false;
        }
        if (this.items.length === 0) {
            // only "No match" is shown: Enter/Escape just close the popup, other keys pass through
            if (event.key !== 'Escape' && event.key !== 'Enter') {
                return false;
            }
            this.dismissedAt = this.match?.from ?? -1;
            this.close();
            event.preventDefault();
            return true;
        }
        switch (event.key) {
            case 'ArrowDown':
                this.select((this.selected + 1) % this.items.length);
                break;
            case 'ArrowUp':
                this.select((this.selected - 1 + this.items.length) % this.items.length);
                break;
            case 'Enter':
            case 'Tab':
                this.insert(this.items[this.selected]);
                break;
            case 'Escape':
                this.dismissedAt = this.match?.from ?? -1;
                this.close();
                break;
            default:
                return false;
        }
        event.preventDefault();
        return true;
    }

    public destroy(): void {
        this.view.dom.ownerDocument.removeEventListener('keydown', this.onKeyDown, true);
        this.close();
    }

    private show(match: MentionMatch): void {
        // the selection may have moved on while data was loading
        const current: MentionMatch | null = findMention(this.view.state, this.triggerChar);
        if (!current || current.from !== match.from || current.query !== match.query) {
            return;
        }
        const items: Array<MentionUser> = this.store.search(match.query);
        this.match = match;
        this.items = items;
        this.selected = 0;
        this.render();
    }

    private render(): void {
        const doc: Document = this.view.dom.ownerDocument;
        if (!this.popup) {
            this.popup = doc.createElement('ul');
            this.popup.className = 'ProseMirror-mention-popup';
            this.popup.setAttribute('role', 'listbox');
            // keep focus in the editor
            this.popup.addEventListener('mousedown', (event: MouseEvent) => { event.preventDefault(); });
            doc.body.appendChild(this.popup);
        }
        const popup: HTMLElement = this.popup;
        popup.replaceChildren();

        if (this.items.length === 0) {
            const empty: HTMLElement = doc.createElement('li');
            empty.className = 'ProseMirror-mention-item ProseMirror-mention-no-match';
            empty.textContent = this.noMatchText;
            popup.appendChild(empty);
        }
        this.items.forEach((user: MentionUser, index: number) => {
            const item: HTMLElement = doc.createElement('li');
            item.className = 'ProseMirror-mention-item';
            item.setAttribute('role', 'option');
            item.textContent = user.name;
            item.addEventListener('click', () => { this.select(index); });
            item.addEventListener('dblclick', () => { this.insert(user); });
            popup.appendChild(item);
        });
        this.select(0);

        const first: HTMLElement | null = popup.firstElementChild as HTMLElement | null;
        const itemHeight: number = first?.offsetHeight || 32;
        popup.style.maxHeight = `${itemHeight * this.visibleItems}px`;

        const coords = this.view.coordsAtPos(this.match.to);
        popup.style.left = `${coords.left}px`;
        popup.style.top = `${coords.bottom + 4}px`;
    }

    private select(index: number): void {
        this.selected = index;
        if (!this.popup || this.items.length === 0) {
            return;
        }
        Array.from(this.popup.children).forEach((child: Element, i: number) => {
            child.classList.toggle('selected', i === index);
            child.setAttribute('aria-selected', String(i === index));
        });
        const el = this.popup.children[index] as HTMLElement | undefined;
        el?.scrollIntoView?.({ block: 'nearest' });
    }

    private insert(user: MentionUser): void {
        const match: MentionMatch | null = findMention(this.view.state, this.triggerChar);
        if (!match) {
            return;
        }
        const { state } = this.view;
        const nodeType = state.schema.nodes[this.nodeName];
        if (!nodeType) {
            return;
        }
        const node: PmNode = nodeType.create({ id: user.id, label: user.name, triggerChar: this.triggerChar });
        const tr = state.transaction.replaceWith(match.from, match.to, [node, state.schema.text(' ')]);
        this.close();
        this.view.dispatch(tr.scrollIntoView());
        this.view.focus();
    }

    private close(): void {
        this.token++;
        this.match = null;
        this.items = [];
        this.popup?.remove();
        this.popup = null;
    }
}
