import {describe, it} from 'vitest';
import ist from 'ist';
import {userEvent} from 'vitest/browser';
import {Schema} from '@type-editor/model';
import {EditorState, SelectionFactory} from '@type-editor/state';
import {EditorView} from '@src/EditorView';

const schema = new Schema({
  nodes: {
    doc: {content: 'paragraph+'},
    paragraph: {content: 'text*', group: 'block', attrs: {}, toDOM: () => ['p', 0]},
    text: {group: 'inline', attrs: {}},
  },
  marks: {
    locked: {toDOM: () => ['strong', {contenteditable: 'false'}, 0]},
  },
});

// "my " + locked("not") + " editable": positions 1..4 before "not", 4..7 locked, 7.. after
function createView(pos: number): EditorView {
  document.body.innerHTML = '<div id="workspace" tabindex="0"></div>';
  const space = document.querySelector('#workspace') as HTMLElement;
  const locked = schema.marks.locked.create();
  const doc = schema.node('doc', null, [
    schema.node('paragraph', null, [
      schema.text('my '),
      schema.text('not', [locked]),
      schema.text(' editable'),
    ]),
  ]);
  const state = EditorState.create({
    doc,
    schema,
    selection: SelectionFactory.createTextSelection(doc.resolve(pos)),
  });
  const view = new EditorView(space, {state});
  view.dom.focus();
  return view;
}

function press(view: EditorView, key: string): void {
  view.dom.dispatchEvent(new KeyboardEvent('keydown', {key, bubbles: true, cancelable: true}));
}

function caretInsideUneditable(view: EditorView): boolean {
  let node: Node | null = view.root.getSelection()?.focusNode ?? null;
  while (node && node !== view.dom) {
    if (node.nodeType === 1 && (node as HTMLElement).getAttribute('contenteditable') === 'false') {
      return true;
    }
    node = node.parentNode;
  }
  return false;
}

describe('Uneditable inline element navigation', () => {
  it('jumps over the element with ArrowRight and keeps a visible caret', () => {
    const view = createView(4);
    press(view, 'ArrowRight');
    ist(view.state.selection.from, 7);
    ist(caretInsideUneditable(view), false);
    view.destroy();
  });

  it('jumps over the element with ArrowLeft and keeps a visible caret', () => {
    const view = createView(7);
    press(view, 'ArrowLeft');
    ist(view.state.selection.from, 4);
    ist(caretInsideUneditable(view), false);
    view.destroy();
  });

  it('places the DOM caret outside the element at its edges', () => {
    for (const pos of [4, 7]) {
      const view = createView(pos);
      ist(view.state.selection.from, pos);
      ist(caretInsideUneditable(view), false);
      view.destroy();
    }
  });

  for (const [name, pos, key] of [['Backspace after', 7, '{Backspace}'], ['Delete before', 4, '{Delete}']] as const) {
    it(`removes the whole element with ${name} and keeps focus and caret`, async () => {
      const view = createView(pos);
      await userEvent.keyboard(key);
      ist(view.state.doc.textContent, 'my  editable');
      ist(view.dom.querySelector('[contenteditable=false]'), null);
      ist(view.state.selection.from, 4);
      ist(view.hasFocus(), true);
      ist(caretInsideUneditable(view), false);
      view.destroy();
    });
  }

  function lockedText(view: EditorView): string {
    let text = '';
    view.state.doc.descendants(node => {
      if (node.isText && node.marks.some(m => m.type === schema.marks.locked)) {
        text += node.text;
      }
    });
    return text;
  }

  for (const [name, pos] of [['after', 7], ['before', 4]] as const) {
    it(`does not add typed text ${name} the element to the element`, async () => {
      const view = createView(pos);
      await userEvent.keyboard('x');
      ist(view.state.doc.textContent, pos === 7 ? 'my notx editable' : 'my xnot editable');
      ist(lockedText(view), 'not');
      view.destroy();
    });

    it(`does not add plain pasted text ${name} the element to the element`, () => {
      const view = createView(pos);
      const data = new DataTransfer();
      data.setData('text/plain', 'pasted');
      view.input.shiftKey = true;
      view.dom.dispatchEvent(new ClipboardEvent('paste', {clipboardData: data, bubbles: true, cancelable: true}));
      ist(view.state.doc.textContent.includes('pasted'), true);
      ist(lockedText(view), 'not');
      view.destroy();
    });
  }
});
