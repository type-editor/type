import type {TransformDocument} from '@type-editor/editor-types';
import type {Mark, PmNode} from '@type-editor/model';

import type {MarkRangeStep} from '../change-steps/MarkSetStep';
import {pushMarkStep} from '../change-steps/MarkStepFactory';

/**
 * Add a mark to all inline content between two positions.
 *
 * Marks that are excluded by the new mark are dropped when the step is
 * applied (via `Mark.addToSet`), and restored when the step is inverted.
 * Consecutive ranges are merged into a single step.
 *
 * @param transform - The transform to add steps to.
 * @param from - The start position of the range.
 * @param to - The end position of the range.
 * @param mark - The mark to add to inline content.
 * @throws {RangeError} When from is greater than to.
 */
export function addMark(transform: TransformDocument,
                        from: number,
                        to: number,
                        mark: Mark): void {
    if (from > to) {
        throw new RangeError(`Invalid range: from (${from}) cannot be greater than to (${to})`);
    }

    if (from === to) {
        return;
    }

    const added: Array<MarkRangeStep> = [];

    transform.doc.nodesBetween(
        from,
        to,
        (node: PmNode, pos: number, parent: PmNode): undefined => {
            if (!node.isInline) {
                return;
            }

            if (!mark.isInSet(node.marks) && parent.type.allowsMarkType(mark.type)) {
                const rangeStart: number = Math.max(pos, from);
                const rangeEnd: number = Math.min(pos + node.nodeSize, to);
                pushMarkStep('add', rangeStart, rangeEnd, mark, added);
            }
        }
    );

    added.forEach((step: MarkRangeStep): void => {
        transform.step(step);
    });
}
