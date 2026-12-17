import {describe, it} from 'vitest';
import ist from "ist";
import {StepMap} from '@src/change-map/StepMap';
import {Mapping} from '@src/change-map/Mapping';

function testMapping(mapping: Mapping, ...cases: [number, number, number?, boolean?][]) {
    let inverted = mapping.invert();
    for (let i = 0; i < cases.length; i++) {
        let [from, to, bias = 1, lossy] = cases[i];
        ist(mapping.map(from, bias), to);
        if (!lossy) ist(inverted.map(to, bias), from);
    }
}

function testDel(mapping: Mapping, pos: number, side: number, flags: string) {
    let r = mapping.mapResult(pos, side), found = "";
    if (r.deleted) found += "d";
    if (r.deletedBefore) found += "b";
    if (r.deletedAfter) found += "a";
    if (r.deletedAcross) found += "x";
    ist(found, flags);
}

function mk(...args: (number[] | { [from: number]: number; })[]) {
    let mapping = new Mapping;
    args.forEach(arg => {
        if (Array.isArray(arg)) mapping.appendMap(new StepMap(arg));
        else for (let from in arg) mapping.setMirror(+from, arg[from]);
    });
    return mapping;
}

describe("Mapping", () => {
    it("can map through a single insertion", () => {
        testMapping(mk([2, 0, 4]), [0, 0], [2, 6], [2, 2, -1], [3, 7]);
    });

    it("can map through a single deletion", () => {
        testMapping(mk([2, 4, 0]), [0, 0], [2, 2, -1], [3, 2, 1, true], [6, 2, 1], [6, 2, -1, true], [7, 3]);
    });

    it("can map through a single replace", () => {
        testMapping(mk([2, 4, 4]), [0, 0], [2, 2, 1], [4, 6, 1, true], [4, 2, -1, true], [6, 6, -1], [8, 8]);
    });

    it("can map through a mirrorred delete-insert", () => {
        testMapping(mk([2, 4, 0], [2, 0, 4], { 0: 1 }), [0, 0], [2, 2], [4, 4], [6, 6], [7, 7]);
    });

    it("cap map through a mirrorred insert-delete", () => {
        testMapping(mk([2, 0, 4], [2, 4, 0], { 0: 1 }), [0, 0], [2, 2], [3, 3]);
    });

    it("can map through an delete-insert with an insert in between", () => {
        testMapping(mk([2, 4, 0], [1, 0, 1], [3, 0, 4], { 0: 2 }), [0, 0], [1, 2], [4, 5], [6, 7], [7, 8]);
    });

    it("assigns the correct deleted flags when deletions happen before", () => {
        testDel(mk([0, 2, 0]), 2, -1, "db");
        testDel(mk([0, 2, 0]), 2, 1, "b");
        testDel(mk([0, 2, 2]), 2, -1, "db");
        testDel(mk([0, 1, 0], [0, 1, 0]), 2, -1, "db");
        testDel(mk([0, 1, 0]), 2, -1, "");
    });

    it("assigns the correct deleted flags when deletions happen after", () => {
        testDel(mk([2, 2, 0]), 2, -1, "a");
        testDel(mk([2, 2, 0]), 2, 1, "da");
        testDel(mk([2, 2, 2]), 2, 1, "da");
        testDel(mk([2, 1, 0], [2, 1, 0]), 2, 1, "da");
        testDel(mk([3, 2, 0]), 2, -1, "");
    });

    it("assigns the correct deleted flags when deletions happen across", () => {
        testDel(mk([0, 4, 0]), 2, -1, "dbax");
        testDel(mk([0, 4, 0]), 2, 1, "dbax");
        testDel(mk([0, 4, 0]), 2, 1, "dbax");
        testDel(mk([0, 1, 0], [4, 1, 0], [0, 3, 0]), 2, 1, "dbax");
    });

    it("assigns the correct deleted flags when deletions happen around", () => {
        testDel(mk([4, 1, 0], [0, 1, 0]), 2, -1, "");
        testDel(mk([2, 1, 0], [0, 2, 0]), 2, -1, "dba");
        testDel(mk([2, 1, 0], [0, 1, 0]), 2, -1, "a");
        testDel(mk([3, 1, 0], [0, 2, 0]), 2, -1, "db");
    });
});

describe("StepMap.compose", () => {
    const step = (...ranges: number[]) => new StepMap(ranges);
    const str = (map: StepMap) => map.ranges.join();
    const del14 = step(1, 3, 0), ins2 = step(2, 0, 1);

    it("treats empty maps as identity", () => {
        ist(del14.compose(StepMap.empty), del14);
        ist(StepMap.empty.compose(ins2), ins2);
    });

    it("merges nested ranges", () => {
        ist(str(ins2.compose(del14)), "1,2,0");
    });

    it("merges partially overlapping ranges", () => {
        ist(str(step(0, 3, 2).compose(step(1, 5, 5))), "0,7,6");
    });

    it("properly handles offsetted changes", () => {
        ist(str(step(0, 0, 1, 4, 0, 1, 6, 0, 1).compose(step(2, 0, 1, 7, 0, 1))),
            "0,0,1,1,0,1,4,0,1,5,0,1,6,0,1");
    });

    it("can merge offsetted changes", () => {
        ist(str(step(0, 2, 0, 6, 0, 5).compose(step(1, 0, 1, 3, 3, 0))), "0,2,0,3,0,1,5,1,3");
    });

    it("orders insertions correctly", () => {
        ist(str(step(1, 0, 2).compose(step(3, 0, 1))), "1,0,2,1,0,1");
        ist(str(step(1, 0, 2).compose(step(1, 0, 1))), "1,0,1,1,0,2");
    });

    it("can pull together multiple overlapping changes", () => {
        ist(str(step(1, 0, 3, 3, 0, 3, 5, 0, 3).compose(step(3, 4, 0, 8, 4, 0))), "1,4,5");
    });

    it("works with inverted changes", () => {
        ist(str(new StepMap([0, 0, 2, 4, 5, 0], true).compose(new StepMap([1, 1, 0, 4, 0, 3], true))),
            "0,2,0,3,0,1,5,1,3");
    });

    it("returns non-inverted maps when composing with an empty map", () => {
        const composed = new StepMap([1, 2, 3], true).compose(StepMap.empty);
        ist(composed.inverted, false);
        ist(str(composed), "1,3,2");
    });

    it("survives random input", () => {
        const r = (n: number) => Math.floor(Math.random() * n);
        const random = (count: number) => {
            const ranges: number[] = [];
            let pos = 0;
            for (let i = 0; i < count; i++) {
                pos += r(5);
                const ins = r(4), del = r(4);
                ranges.push(pos, del, ins);
                pos += del;
            }
            return new StepMap(ranges);
        };
        const lenDiff = (map: StepMap) => {
            let diff = 0;
            for (let i = 0, rs = map.ranges; i < rs.length;) {
                const del = rs[i + 1], ins = rs[i + 2];
                i += 3;
                diff += ins - del;
            }
            return diff;
        };
        for (let i = 0; i < 200; i++) {
            const a = random(4), b = random(4);
            ist(lenDiff(a.compose(b)), lenDiff(a) + lenDiff(b));
        }
    });
});
