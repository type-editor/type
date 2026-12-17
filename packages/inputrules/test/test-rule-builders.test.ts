import {describe, expect, it} from 'vitest';
import {textblockTypeInputRule} from '@src/builder/textblock-type-input-rule';
import {wrappingInputRule} from '@src/builder/wrapping-input-rule';
import {schema} from '@type-editor/test-builder';

describe("rule builders", () => {
    describe("wrappingInputRule", () => {
        it("keeps inCodeMark enabled for positional arguments", () => {
            const rule = wrappingInputRule(/^>\s$/, schema.nodes.blockquote);
            expect(rule.inCodeMark).toBe(true);
        });

        it("passes options of a config object on to the rule", () => {
            const rule = wrappingInputRule(/^>\s$/, {nodeType: schema.nodes.blockquote, inCodeMark: false, undoable: false});
            expect(rule.inCodeMark).toBe(false);
            expect(rule.undoable).toBe(false);
        });
    });

    describe("textblockTypeInputRule", () => {
        it("keeps inCodeMark enabled for positional arguments", () => {
            const rule = textblockTypeInputRule(/^```$/, schema.nodes.code_block);
            expect(rule.inCodeMark).toBe(true);
        });

        it("passes options of a config object on to the rule", () => {
            const rule = textblockTypeInputRule(/^```$/, {nodeType: schema.nodes.code_block, inCodeMark: false});
            expect(rule.inCodeMark).toBe(false);
        });
    });
});
