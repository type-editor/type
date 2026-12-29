import {describe, it} from 'vitest';
import {Fragment, Slice} from '@type-editor/model';
import ist from "ist";
import {doc, eq, p, schema} from '@type-editor/test-builder';
import {AddMarkStep} from "@src/change-steps/AddMarkStep";
import {RemoveMarkStep} from "@src/change-steps/RemoveMarkStep";
import {ReplaceStep} from "@src/change-steps/ReplaceStep";
import { StepMap } from '@src/change-map/StepMap';
import { AttrStep } from '@src/change-steps/AttrStep';

const testDoc = doc(p("foobar"));

function mkStep(from: number, to: number, val: string | null) {
    if (val == "+em")
        return new AddMarkStep(from, to, schema.marks.em.create());
    else if (val == "-em")
        return new RemoveMarkStep(from, to, schema.marks.em.create());
    else
        return new ReplaceStep(from, to, val == null ? Slice.empty : new Slice(Fragment.from(schema.text(val)), 0, 0));
}

describe("Step", () => {
    describe("merge", () => {
        function yes(from1: number, to1: number, val1: string | null, from2: number, to2: number, val2: string | null) {
            return () => {
                let step1 = mkStep(from1, to1, val1), step2 = mkStep(from2, to2, val2);
                let merged = step1.merge(step2);
                ist(merged);
                ist(merged!.apply(testDoc).doc, step2.apply(step1.apply(testDoc).doc!).doc, eq);
            };
        }
        function no(from1: number, to1: number, val1: string | null, from2: number, to2: number, val2: string | null) {
            return () => {
                let step1 = mkStep(from1, to1, val1), step2 = mkStep(from2, to2, val2);
                ist(!step1.merge(step2));
            };
        }

        it("merges typing changes", yes(2, 2, "a", 3, 3, "b"));

        it("merges inverse typing", yes(2, 2, "a", 2, 2, "b"));

        it("doesn't merge separated typing", no(2, 2, "a", 4, 4, "b"));

        it("doesn't merge inverted separated typing", no(3, 3, "a", 2, 2, "b"));

        it("merges adjacent backspaces", yes(3, 4, null, 2, 3, null));

        it("merges adjacent deletes", yes(2, 3, null, 2, 3, null));

        it("doesn't merge separate backspaces", no(1, 2, null, 2, 3, null));

        it("merges backspace and type", yes(2, 3, null, 2, 2, "x"));

        it("merges longer adjacent inserts", yes(2, 2, "quux", 6, 6, "baz"));

        it("merges inverted longer inserts", yes(2, 2, "quux", 2, 2, "baz"));

        it("merges longer deletes", yes(2, 5, null, 2, 4, null));

        it("merges inverted longer deletes", yes(4, 6, null, 2, 4, null));

        it("merges overwrites", yes(3, 4, "x", 4, 5, "y"));

        it("merges adding adjacent styles", yes(1, 2, "+em", 2, 4, "+em"));

        it("merges adding overlapping styles", yes(1, 3, "+em", 2, 4, "+em"));

        it("doesn't merge separate styles", no(1, 2, "+em", 3, 4, "+em"));

        it("merges removing adjacent styles", yes(1, 2, "-em", 2, 4, "-em"));

        it("merges removing overlapping styles", yes(1, 3, "-em", 2, 4, "-em"));

        it("doesn't merge removing separate styles", no(1, 2, "-em", 3, 4, "-em"));

        describe('touchedMap', () => {
            it('reports changed ranges for add-mark steps', () => {
                let seen: string[] = [],
                    step = new AddMarkStep(10, 20, schema.mark('strong'));
                step.touchedMap().forEach((fA, tA, fB, tB) => {
                    seen.push(`${fA}-${tA}/${fB}-${tB}`);
                });
                ist(seen.join(), '10-20/10-20');
                ist(step.getMap(), StepMap.empty);
            });

            it('reports changed ranges for remove-mark steps', () => {
                let seen: string[] = [],
                    step = new RemoveMarkStep(10, 20, schema.mark('strong'));
                step.touchedMap().forEach((fA, tA, fB, tB) => {
                    seen.push(`${fA}-${tA}/${fB}-${tB}`);
                });
                ist(seen.join(), '10-20/10-20');
                ist(step.getMap(), StepMap.empty);
            });

            it('reports changed ranges for attribute steps', () => {
                let seen: string[] = [],
                    step = new AttrStep(5, 'foo', 'bar');
                step.touchedMap().forEach((fA, tA, fB, tB) => {
                    seen.push(`${fA}-${tA}/${fB}-${tB}`);
                });
                ist(seen.join(), '5-6/5-6');
                ist(step.getMap(), StepMap.empty);
            });
        });
    });
});
