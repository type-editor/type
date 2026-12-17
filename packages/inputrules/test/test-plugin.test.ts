import {describe, expect, it} from 'vitest';
import {EditorState, SelectionFactory} from '@type-editor/state';
import {code, doc, p, schema} from '@type-editor/test-builder';
import {inputRulesPlugin} from '@src/builder/input-rules-plugin';
import {InputRule} from '@src/InputRule';

function run(docNode: ReturnType<typeof doc>, rule: InputRule, text: string, storedCode = false) {
    const plugin = inputRulesPlugin({rules: [rule]});
    let state = EditorState.create({doc: docNode, plugins: [plugin]});
    const pos = docNode.tag.a as number;
    state = state.apply(state.transaction.setSelection(SelectionFactory.createTextSelection(state.doc.resolve(pos))));
    if (storedCode) {
        state = state.apply(state.transaction.setStoredMarks([schema.marks.code.create()]));
    }
    let applied = false;
    const view = {
        state, composing: false, docView: {},
        dispatch(tr: any) { applied = true; state = state.apply(tr); },
    } as any;
    const handled = plugin.props.handleTextInput.call(plugin, view, pos, pos, text);
    return {handled, applied, state};
}

describe("input rules plugin", () => {
    it("passes the typed text to the handler", () => {
        let received: string | undefined;
        const rule = new InputRule(/a$/, (_state, _match, _start, _end, text) => {
            received = text;
            return null;
        });
        run(doc(p("<a>")), rule, 'a');
        expect(received).toBe('a');
    });

    it("skips inCodeMark=false rules when stored marks contain code", () => {
        const rule = new InputRule(/a$/, 'b', {inCodeMark: false});
        expect(run(doc(p("x<a>")), rule, 'a', true).handled).toBe(false);
        expect(run(doc(p("x<a>")), rule, 'a').handled).toBe(true);
    });

    it("skips inCodeMark=false rules when the cursor is inside a code mark", () => {
        const rule = new InputRule(/a$/, 'b', {inCodeMark: false});
        const state = run(doc(p(code("x<a>"))), rule, 'a');
        expect(state.handled).toBe(false);
    });
});
