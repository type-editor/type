import type {Attrs, ResolvedPos} from '@type-editor/model';
import {NodeType} from '@type-editor/model';
import type {EditorState, Transaction} from '@type-editor/state';

import {InputRule} from '../InputRule';
import type {InputRuleOptions} from '../types/InputRuleOptions';

/**
 * Build an input rule that changes the type of a textblock when the
 * matched text is typed into it. You'll usually want to start your
 * regexp with `^` to that it is only matched at the start of a
 * textblock. The optional `getAttrs` parameter can be used to compute
 * the new node's attributes, and works the same as in the
 * `wrappingInputRule` function.
 *
 * Instead of positional arguments, a configuration object can be
 * passed. In addition to `nodeType` and `getAttrs`, it accepts the
 * {@link InputRuleOptions} (`undoable`, `inCode`, `inCodeMark`) that
 * are passed on to the created rule.
 *
 * @param regexp
 * @param nodeType - The node type, or a configuration object
 * @param getAttrs
 */
export function textblockTypeInputRule(regexp: RegExp, config: TextblockTypeInputRuleConfig): InputRule;
export function textblockTypeInputRule(regexp: RegExp,
                                       nodeType: NodeType,
                                       getAttrs?: Attrs | null | ((match: RegExpMatchArray) => Attrs | null)): InputRule;
export function textblockTypeInputRule(regexp: RegExp,
                                       nodeTypeOrConfig: NodeType | TextblockTypeInputRuleConfig,
                                       positionalGetAttrs: Attrs | null | ((match: RegExpMatchArray) => Attrs | null) = null): InputRule {
    const config: TextblockTypeInputRuleConfig = nodeTypeOrConfig instanceof NodeType
        ? {nodeType: nodeTypeOrConfig, getAttrs: positionalGetAttrs}
        : nodeTypeOrConfig;
    const {nodeType, getAttrs, ...options} = config;

    return new InputRule(regexp, (state: EditorState, match: RegExpMatchArray, start: number, end: number): Transaction => {
        const $start: ResolvedPos = state.doc.resolve(start);
        const attrs: Attrs = getAttrs instanceof Function ? getAttrs(match) : getAttrs;
        if (!$start.node(-1).canReplaceWith($start.index(-1), $start.indexAfter(-1), nodeType)) {
            return null;
        }

        return state.transaction.delete(start, end).setBlockType(start, start, nodeType, attrs);
    }, options);
}

/**
 * Configuration object for {@link textblockTypeInputRule}.
 */
export interface TextblockTypeInputRuleConfig extends InputRuleOptions {
    /** The node type to change the textblock to. */
    nodeType: NodeType;
    /** Attributes for the new node, or a function computing them from the match. */
    getAttrs?: Attrs | null | ((match: RegExpMatchArray) => Attrs | null);
}
