import type {Mappable, StepJSON} from '@type-editor/editor-types';
import type {PmNode, Schema} from '@type-editor/model';

import type {AddMarkStep} from './AddMarkStep';
import type {RemoveMarkStep} from './RemoveMarkStep';
import {StepMap} from '../change-map/StepMap';
import {Step} from './Step';
import {StepResult} from './StepResult';

export type MarkRangeStep = AddMarkStep | RemoveMarkStep;

/**
 * A step that applies a sequence of add-mark and remove-mark steps.
 * It is produced when inverting a mark step over atoms that carry
 * different mark sets, and is not meant to be created directly.
 */
export class MarkSetStep extends Step {

    public readonly steps: ReadonlyArray<MarkRangeStep>;

    constructor(steps: ReadonlyArray<MarkRangeStep>) {
        super();
        this.steps = steps;
    }

    public static fromJSON(schema: Schema, json: StepJSON): MarkSetStep {
        const steps: Array<StepJSON> | undefined = json.steps;
        if (!Array.isArray(steps)
            || !steps.every((s: StepJSON): boolean => s.stepType === 'addMark' || s.stepType === 'removeMark')) {
            throw new RangeError('Invalid JSON for MarkSetStep');
        }
        return new MarkSetStep(steps.map((s: StepJSON): MarkRangeStep => Step.fromJSON(schema, s) as MarkRangeStep));
    }

    public apply(doc: PmNode): StepResult {
        let current: PmNode = doc;
        for (const step of this.steps) {
            const result: StepResult = step.apply(current);
            if (!result.doc) {
                return result;
            }
            current = result.doc;
        }
        return new StepResult(current, null);
    }

    public touchedMap(): StepMap {
        return this.steps.reduce((map: StepMap, step: MarkRangeStep): StepMap => map.compose(step.touchedMap()), StepMap.empty);
    }

    public invert(doc: PmNode): Step {
        const steps: Array<MarkRangeStep> = [];
        for (const step of this.steps) {
            const inverted: Step = step.invert(doc);
            if (inverted instanceof MarkSetStep) {
                steps.push(...inverted.steps);
            } else {
                steps.push(inverted as MarkRangeStep);
            }
        }
        return new MarkSetStep(steps);
    }

    public map(mapping: Mappable): Step | null {
        const result: Array<MarkRangeStep> = [];
        for (const step of this.steps) {
            const mapped: Step | null = step.map(mapping);
            if (mapped) {
                result.push(mapped as MarkRangeStep);
            }
        }
        return result.length ? new MarkSetStep(result) : null;
    }

    public toJSON(): StepJSON {
        return {stepType: 'markSet', steps: this.steps.map((s: MarkRangeStep): StepJSON => s.toJSON())};
    }
}

Step.registerStep('markSet', MarkSetStep);
