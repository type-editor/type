import type {Mark} from '@type-editor/model';

import {AddMarkStep} from './AddMarkStep';
import {AddNodeMarkStep} from './AddNodeMarkStep';
import type {MarkRangeStep} from './MarkSetStep';
import {RemoveMarkStep} from './RemoveMarkStep';
import {RemoveNodeMarkStep} from './RemoveNodeMarkStep';

/**
 * Appends an add/remove mark step to `target`, extending the last step
 * instead if it is of the same kind, has an equal mark and ends where the
 * new range starts.
 *
 * @param kind - Whether to push an AddMarkStep or a RemoveMarkStep
 * @param from - Start of the range
 * @param to - End of the range
 * @param mark - The mark
 * @param target - The list of steps to append to
 */
export function pushMarkStep(kind: 'add' | 'remove',
                             from: number,
                             to: number,
                             mark: Mark,
                             target: Array<MarkRangeStep>): void {
    const cls = kind === 'add' ? AddMarkStep : RemoveMarkStep;
    const last: MarkRangeStep | undefined = target.length ? target[target.length - 1] : undefined;
    if (last && last instanceof cls && last.to === from && last.mark.eq(mark)) {
        target[target.length - 1] = new cls(last.from, to, mark);
    } else {
        target.push(new cls(from, to, mark));
    }
}

export class MarkStepFactory {
    
    public static createAddMarkStep(from: number, to: number, mark: Mark): AddMarkStep {
        return new AddMarkStep(from, to, mark);
    }

    public static createRemoveMarkStep(from: number, to: number, mark: Mark): RemoveMarkStep {
        return new RemoveMarkStep(from, to, mark);
    }
    
    public static createAddNodeMarkStep(pos: number, mark: Mark): AddNodeMarkStep {
        return new AddNodeMarkStep(pos, mark);
    }

    public static createRemoveNodeMarkStep(pos: number, mark: Mark): RemoveNodeMarkStep {
        return new RemoveNodeMarkStep(pos, mark);
    }
}
