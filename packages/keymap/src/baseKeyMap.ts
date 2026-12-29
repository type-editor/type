/**
 * A basic keymap containing bindings not specific to any schema.
 * Binds the following keys (when multiple commands are listed, they
 * are chained with [`chainCommands`](#commands.chainCommands)):
 *
 * * **Enter** to `newlineInCode`, `createParagraphNear`, `liftEmptyBlock`, `splitBlock`
 * * **Mod-Enter** to `exitCode`
 * * **Backspace** and **Mod-Backspace** to `deleteSelection`, `joinBackward`, `selectNodeBackward`
 * * **Delete** and **Mod-Delete** to `deleteSelection`, `joinForward`, `selectNodeForward`
 * * **Mod-Delete** to `deleteSelection`, `joinForward`, `selectNodeForward`
 * * **Mod-a** to `selectAll`
 */
import {
    autoDeleteLink,
    autoLink,
    backspace,
    chainCommands,
    clearTextFormatting,
    createParagraphNear,
    del,
    exitCode,
    insertHardBreak,
    liftEmptyBlock,
    newlineInCode,
    selectAll,
    selectHorizontallyBackward,
    selectHorizontallyForward,
    selectTextblockEnd,
    selectTextblockStart,
    selectVerticallyDown,
    selectVerticallyUp,
    setBlockType,
    skipIgnoredNodesAfter,
    splitBlock,
    toggleMark,
    wrapIn,
    zoomIn,
    zoomOut,
    zoomReset,
} from '@type-editor/commands';
import { browser } from '@type-editor/commons';
import type { Command } from '@type-editor/editor-types';
import { redo, undo } from '@type-editor/history';
import { liftListItem, sinkListItem, splitListItem, wrapInList } from '@type-editor/schema';

import { withMarkType, withNodeType } from './schema-commands';

export const pcBaseKeymap: Record<string, Command> = {

    // Space for auto-linking
    'Space': autoLink('Space'),

    // Bold, Italic, ...
    'Meta-b': withMarkType('strong', (t) => toggleMark(t)),
    'Meta-i': withMarkType('em', (t) => toggleMark(t)),
    'Meta-u': withMarkType('underline', (t) => toggleMark(t)),
    'Meta-s': withMarkType('strikethrough', (t) => toggleMark(t)),
    'Meta-h': withMarkType('highlight', (t) => toggleMark(t)),

    // Subscript, superscript
    'Meta-,': withMarkType('subscript', (t) => toggleMark(t)),
    'Meta-.': withMarkType('superscript', (t) => toggleMark(t)),

    // Alignment
    'Meta-Shift-l': withNodeType('paragraph', (t) => setBlockType(t, { textAlign: 'left' })),
    'Meta-shift-e': withNodeType('paragraph', (t) => setBlockType(t, { textAlign: 'center' })),
    'Meta-shift-r': withNodeType('paragraph', (t) => setBlockType(t, { textAlign: 'right' })),
    'Meta-Shift-j': withNodeType('paragraph', (t) => setBlockType(t, { textAlign: 'justify' })),

    // Clear text format
    'Meta-Alt-0': clearTextFormatting,

    // Headings
    'Meta-Alt-1': withNodeType('heading', (t) => setBlockType(t, {level: 1})),
    'Meta-Alt-2': withNodeType('heading', (t) => setBlockType(t, {level: 2})),
    'Meta-Alt-3': withNodeType('heading', (t) => setBlockType(t, {level: 3})),
    'Meta-Alt-4': withNodeType('heading', (t) => setBlockType(t, {level: 4})),
    'Meta-Alt-5': withNodeType('heading', (t) => setBlockType(t, {level: 5})),
    'Meta-Alt-6': withNodeType('heading', (t) => setBlockType(t, {level: 6})),

    // List
    'Meta-Shift-7': withNodeType('ordered_list', (t) => wrapInList(t)),
    'Meta-Shift-8': withNodeType('bullet_list', (t) => wrapInList(t)),

    // Quote
    'Meta-Shift-b': withNodeType('blockquote', (t) => wrapIn(t)),

    // Code
    'Meta-e': withMarkType('code', (t) => toggleMark(t)),
    'Meta-Alt-c': withNodeType('code_block', (t) => setBlockType(t)),

    // Undo / Redo
    // Undo / Redo
    'Meta-z': undo,
    'Shift-Meta-z': redo,
    
    'Enter': chainCommands(autoLink('Enter'), withNodeType('list_item', (t) => splitListItem(t)), newlineInCode, createParagraphNear, liftEmptyBlock, splitBlock),
    'Mod-Enter': chainCommands(exitCode, withNodeType('hard_break', (t) => insertHardBreak(t))),
    'Shift-Enter': chainCommands(exitCode, withNodeType('hard_break', (t) => insertHardBreak(t))),
    'Backspace': chainCommands(autoDeleteLink('Backspace'), backspace),
    'Mod-Backspace': backspace,
    'Shift-Backspace': backspace,
    'Delete': chainCommands(autoDeleteLink('Delete'), del),
    'Mod-Delete': del,
    'Mod-a': selectAll,
    'Tab': withNodeType('list_item', (t) => sinkListItem(t)),
    'Shift-Tab': withNodeType('list_item', (t) => liftListItem(t)),
    'ArrowLeft': selectHorizontallyBackward,
    'ArrowRight': selectHorizontallyForward,
    'ArrowUp': selectVerticallyUp,
    'ArrowDown': chainCommands(selectVerticallyDown, skipIgnoredNodesAfter),

    'Mod-+': zoomIn,
    'Mod--': zoomOut,
    'Mod-0': zoomReset,
};

/**
 * A copy of `pcBaseKeymap` that also binds **Ctrl-h** like Backspace,
 * **Ctrl-d** like Delete, **Alt-Backspace** like Ctrl-Backspace, and
 * **Ctrl-Alt-Backspace**, **Alt-Delete**, and **Alt-d** like
 * Ctrl-Delete.
 */
export const macBaseKeymap: Record<string, Command> = {
    ...{
        'Ctrl-h': pcBaseKeymap.Backspace,
        'Alt-Backspace': pcBaseKeymap['Mod-Backspace'],
        'Ctrl-d': pcBaseKeymap.Delete,
        'Ctrl-Alt-Backspace': pcBaseKeymap['Mod-Delete'],
        'Alt-Delete': pcBaseKeymap['Mod-Delete'],
        'Alt-d': pcBaseKeymap['Mod-Delete'],
        'Ctrl-a': selectTextblockStart,
        'Ctrl-e': selectTextblockEnd
    },
    ...pcBaseKeymap
};

export const baseKeymap: Record<string, Command> = browser.mac ? macBaseKeymap : pcBaseKeymap;
