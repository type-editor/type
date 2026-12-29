import type { PmEditorView } from '@type-editor/editor-types';

const STYLE_ID = 'type-editor-table-size-picker-style';
const INITIAL_SIZE = 5;
const MAX_SIZE = 20;

const LIGHT_VARS = `
    --tp-bg: #fff;
    --tp-fg: #1f2328;
    --tp-border: #c4c9d0;
    --tp-cell-bg: #f3f4f6;
    --tp-cell-border: #b6bcc5;
    --tp-hl-bg: #cfe3ff;
    --tp-hl-border: #2f6fdd;
    --tp-focus: #2f6fdd;`;

const DARK_VARS = `
    --tp-bg: #22252a;
    --tp-fg: #e6e8eb;
    --tp-border: #4a4f57;
    --tp-cell-bg: #2e3238;
    --tp-cell-border: #565c66;
    --tp-hl-bg: #1f4a8f;
    --tp-hl-border: #6aa2ff;
    --tp-focus: #6aa2ff;`;

// Dark mode follows the OS setting; `data-theme="light|dark"` on <html> or a `.dark` ancestor overrides it.
const STYLES = `
.type-table-picker {${LIGHT_VARS}
    position: fixed;
    z-index: 10000;
    box-sizing: border-box;
    padding: 10px;
    background: var(--tp-bg);
    color: var(--tp-fg);
    border: 1px solid var(--tp-border);
    border-radius: 6px;
    box-shadow: 0 6px 20px rgba(0, 0, 0, .2);
    font: 13px/1.3 system-ui, sans-serif;
}
@media (prefers-color-scheme: dark) {
    .type-table-picker {${DARK_VARS}
    }
    :root[data-theme="light"] .type-table-picker {${LIGHT_VARS}
    }
}
:root[data-theme="dark"] .type-table-picker, .dark .type-table-picker {${DARK_VARS}
}
.type-table-picker__grid {
    display: grid;
    gap: 3px;
    outline: none;
    border-radius: 3px;
}
.type-table-picker__grid:focus-visible {
    outline: 2px solid var(--tp-focus);
    outline-offset: 3px;
}
.type-table-picker__cell {
    width: 18px;
    height: 18px;
    box-sizing: border-box;
    background: var(--tp-cell-bg);
    border: 1px solid var(--tp-cell-border);
    border-radius: 2px;
    cursor: pointer;
}
.type-table-picker__cell--hl {
    background: var(--tp-hl-bg);
    border-color: var(--tp-hl-border);
}
.type-table-picker__status {
    margin-top: 8px;
    text-align: center;
    min-height: 1.3em;
}
`;

function ensureStyles(doc: Document): void {
    if (doc.getElementById(STYLE_ID)) {
        return;
    }
    const style: HTMLStyleElement = doc.createElement('style');
    style.id = STYLE_ID;
    style.textContent = STYLES;
    doc.head.appendChild(style);
}

/**
 * A popup that lets the user choose the number of columns and rows of a new table
 * by hovering a grid of squares or by using the keyboard (arrow keys, Enter, Escape).
 * The grid grows when the pointer or the keyboard reaches its last column or row.
 */
export class TableSizePicker {

    private readonly doc: Document;
    private readonly popup: HTMLElement;
    private readonly grid: HTMLElement;
    private readonly status: HTMLElement;
    private cells: Array<Array<HTMLElement>> = [];
    private gridCols = INITIAL_SIZE;
    private gridRows = INITIAL_SIZE;
    private cols = 0;
    private rows = 0;
    private closed = false;

    private readonly onOutsidePointerDown = (event: Event): void => {
        if (!this.popup.contains(event.target as Node)) {
            this.close();
        }
    };
    private readonly onClose = (): void => { this.close(); };

    constructor(private readonly view: PmEditorView,
                private readonly anchor: { menu: DOMRect; item: DOMRect },
                private readonly onSelect: (columns: number, rows: number) => void,
                private readonly onCancel?: () => void) {
        this.doc = view.dom.ownerDocument;
        ensureStyles(this.doc);

        this.popup = this.doc.createElement('div');
        this.popup.className = 'type-table-picker';
        this.popup.setAttribute('role', 'dialog');
        this.popup.setAttribute('aria-label', 'Insert table');

        this.grid = this.doc.createElement('div');
        this.grid.className = 'type-table-picker__grid';
        this.grid.tabIndex = 0;
        this.grid.setAttribute('role', 'application');
        this.grid.setAttribute('aria-label',
            'Table size. Use the arrow keys to choose columns and rows, Enter to insert, Escape to cancel.');

        this.status = this.doc.createElement('div');
        this.status.className = 'type-table-picker__status';
        this.status.setAttribute('role', 'status');
        this.status.setAttribute('aria-live', 'polite');

        this.popup.append(this.grid, this.status);
        this.buildGrid();
        this.updateHighlight();

        this.grid.addEventListener('keydown', (e: KeyboardEvent) => { this.onKeyDown(e); });
        this.grid.addEventListener('mousemove', (e: MouseEvent) => { this.onMouseMove(e); });
        this.grid.addEventListener('click', (e: MouseEvent) => { this.onClick(e); });

        this.doc.body.appendChild(this.popup);
        this.position();

        this.doc.addEventListener('pointerdown', this.onOutsidePointerDown, true);
        this.doc.defaultView?.addEventListener('resize', this.onClose);
        this.doc.defaultView?.addEventListener('blur', this.onClose);
        this.grid.focus();
    }

    public get isOpen(): boolean {
        return !this.closed;
    }

    public close(): void {
        if (this.closed) {
            return;
        }
        this.closed = true;
        this.doc.removeEventListener('pointerdown', this.onOutsidePointerDown, true);
        this.doc.defaultView?.removeEventListener('resize', this.onClose);
        this.doc.defaultView?.removeEventListener('blur', this.onClose);
        this.popup.remove();
        this.view.focus();
    }

    private buildGrid(): void {
        this.grid.style.gridTemplateColumns = `repeat(${this.gridCols}, 18px)`;
        this.grid.replaceChildren();
        this.cells = [];
        for (let r = 0; r < this.gridRows; r++) {
            const row: Array<HTMLElement> = [];
            for (let c = 0; c < this.gridCols; c++) {
                const cell: HTMLElement = this.doc.createElement('div');
                cell.className = 'type-table-picker__cell';
                cell.dataset.col = String(c + 1);
                cell.dataset.row = String(r + 1);
                this.grid.appendChild(cell);
                row.push(cell);
            }
            this.cells.push(row);
        }
    }

    /** Places the popup beside the menu, on the side with more room, or below it as a last resort. */
    private position(): void {
        const {menu, item} = this.anchor;
        const win: Window = this.doc.defaultView;
        const width: number = this.popup.offsetWidth;
        const height: number = this.popup.offsetHeight;
        const gap = 2;
        const spaceRight: number = win.innerWidth - menu.right;
        const spaceLeft: number = menu.left;

        let left: number;
        let top: number = item.top;
        if (spaceRight >= width + gap || spaceRight >= spaceLeft && spaceRight >= width / 2) {
            left = menu.right + gap;
        } else if (spaceLeft >= width + gap) {
            left = menu.left - width - gap;
        } else {
            left = menu.left;
            top = menu.bottom + gap;
        }

        left = Math.max(4, Math.min(left, win.innerWidth - width - 4));
        top = Math.max(4, Math.min(top, win.innerHeight - height - 4));
        this.popup.style.left = `${left}px`;
        this.popup.style.top = `${top}px`;
    }

    private setSize(cols: number, rows: number): void {
        cols = Math.max(1, Math.min(MAX_SIZE, cols));
        rows = Math.max(1, Math.min(MAX_SIZE, rows));

        const newGridCols: number = Math.min(MAX_SIZE, Math.max(this.gridCols, cols + 1));
        const newGridRows: number = Math.min(MAX_SIZE, Math.max(this.gridRows, rows + 1));
        const grew: boolean = newGridCols !== this.gridCols || newGridRows !== this.gridRows;
        this.gridCols = newGridCols;
        this.gridRows = newGridRows;

        if (grew) {
            this.buildGrid();
            this.position();
        }

        if (grew || cols !== this.cols || rows !== this.rows) {
            this.cols = cols;
            this.rows = rows;
            this.updateHighlight();
        }
    }

    private updateHighlight(): void {
        for (let r = 0; r < this.cells.length; r++) {
            for (let c = 0; c < this.cells[r].length; c++) {
                this.cells[r][c].classList.toggle(
                    'type-table-picker__cell--hl', c < this.cols && r < this.rows);
            }
        }
        this.status.textContent = this.cols > 0
            ? `${this.cols} × ${this.rows}`
            : 'Select table size';
    }

    private cellFromEvent(event: Event): HTMLElement | null {
        const target = event.target as HTMLElement;
        return target.dataset?.col ? target : null;
    }

    private onMouseMove(event: MouseEvent): void {
        const cell: HTMLElement | null = this.cellFromEvent(event);
        if (cell) {
            this.setSize(Number(cell.dataset.col), Number(cell.dataset.row));
        }
    }

    private onClick(event: MouseEvent): void {
        const cell: HTMLElement | null = this.cellFromEvent(event);
        if (cell) {
            this.confirm(Number(cell.dataset.col), Number(cell.dataset.row));
        }
    }

    private onKeyDown(event: KeyboardEvent): void {
        let dx = 0;
        let dy = 0;
        switch (event.key) {
            case 'ArrowRight': dx = 1; break;
            case 'ArrowLeft': dx = -1; break;
            case 'ArrowDown': dy = 1; break;
            case 'ArrowUp': dy = -1; break;
            case 'Enter':
            case ' ':
                event.preventDefault();
                if (this.cols > 0) {
                    this.confirm(this.cols, this.rows);
                }
                return;
            case 'Escape':
            case 'Tab':
                event.preventDefault();
                this.close();
                this.onCancel?.();
                return;
            default:
                return;
        }
        event.preventDefault();
        this.setSize(this.cols + dx, this.rows + dy);
    }

    private confirm(cols: number, rows: number): void {
        this.close();
        this.onSelect(cols, rows);
    }
}
