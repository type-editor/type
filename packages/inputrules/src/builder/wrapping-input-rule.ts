import type {Attrs, Node, NodeRange, ResolvedPos} from '@type-editor/model';
import {NodeType} from '@type-editor/model';
import type {EditorState, Transaction,} from '@type-editor/state';
import {canJoin, findWrapping,} from '@type-editor/transform';

import {InputRule} from '../InputRule';
import type {InputRuleOptions} from '../types/InputRuleOptions';

/**
 * Build an input rule for automatically wrapping a textblock when a
 * given string is typed. The `regexp` argument is
 * directly passed through to the `InputRule` constructor. You'll
 * probably want the regexp to start with `^`, so that the pattern can
 * only occur at the start of a textblock.
 *
 * `nodeType` is the type of node to wrap in. If it needs attributes,
 * you can either pass them directly, or pass a function that will
 * compute them from the regular expression match.
 *
 * By default, if there's a node with the same type above the newly
 * wrapped node, the rule will try to [join](#transform.Transform.join) those
 * two nodes. You can pass a join predicate, which takes a regular
 * expression match and the node before the wrapped node, and can
 * return a boolean to indicate whether a join should happen.
 *
 * Instead of positional arguments, a configuration object can be
 * passed. In addition to `nodeType`, `getAttrs` and `joinPredicate`,
 * it accepts the {@link InputRuleOptions} (`undoable`, `inCode`,
 * `inCodeMark`) that are passed on to the created rule.
 *
 * @param regexp
 * @param nodeType - The node type, or a configuration object
 * @param getAttrs
 * @param joinPredicate
 */
export function wrappingInputRule(regexp: RegExp, config: WrappingInputRuleConfig): InputRule;
export function wrappingInputRule(regexp: RegExp,
                                  nodeType: NodeType,
                                  getAttrs?: Attrs | null | ((matches: RegExpMatchArray) => Attrs | null),
                                  joinPredicate?: (match: RegExpMatchArray, node: Node) => boolean): InputRule;
export function wrappingInputRule(regexp: RegExp,
                                  nodeTypeOrConfig: NodeType | WrappingInputRuleConfig,
                                  positionalGetAttrs: Attrs | null | ((matches: RegExpMatchArray) => Attrs | null) = null,
                                  positionalJoinPredicate?: (match: RegExpMatchArray, node: Node) => boolean): InputRule {
    const config: WrappingInputRuleConfig = nodeTypeOrConfig instanceof NodeType
        ? {nodeType: nodeTypeOrConfig, getAttrs: positionalGetAttrs, joinPredicate: positionalJoinPredicate}
        : nodeTypeOrConfig;
    const {nodeType, getAttrs, joinPredicate, ...options} = config;

    return new InputRule(regexp, (state: EditorState, match: RegExpMatchArray, start: number, end: number): Transaction => {
        const attrs: Attrs = getAttrs instanceof Function ? getAttrs(match) : getAttrs;
        const transaction: Transaction = state.transaction.delete(start, end);
        const $start: ResolvedPos = transaction.doc.resolve(start);
        const range: NodeRange | null = $start.blockRange();
        const wrapping: Array<{ type: NodeType; attrs: Attrs | null }> | null = range ? findWrapping(range, nodeType, attrs) : null;

        if (!wrapping) {
            return null;
        }
        transaction.wrap(range, wrapping);

        // Check if we can join with the node before, but only if start > 0 to avoid resolving position -1
        if (start > 0) {
            const before: Node = transaction.doc.resolve(start - 1).nodeBefore;
            if (before?.type === nodeType
                && canJoin(transaction.doc, start - 1)
                && (!joinPredicate || joinPredicate(match, before))) {

                transaction.join(start - 1);
            }
        }
        return transaction;
    }, options);
}

/**
 * Configuration object for {@link wrappingInputRule}.
 */
export interface WrappingInputRuleConfig extends InputRuleOptions {
    /** The type of node to wrap in. */
    nodeType: NodeType;
    /** Attributes for the wrapper node, or a function computing them from the match. */
    getAttrs?: Attrs | null | ((matches: RegExpMatchArray) => Attrs | null);
    /** Decides whether to join with an adjacent node of the same type. */
    joinPredicate?: (match: RegExpMatchArray, node: Node) => boolean;
}
