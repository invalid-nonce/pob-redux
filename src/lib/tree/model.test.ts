import { strict as assert } from "node:assert";
import { test } from "node:test";
import { parseTree } from "./model";

const node = (skill: number, extra = {}) => ({ skill, name: `Node ${skill}`, icon: "", group: 1, orbit: 0, orbitIndex: 0, connections: [], ...extra });

test("a PoE2 tree without nodeOverlay gets PoB's default frames", () => {
  const raw = {
    constants: { orbitRadii: [0], skillsPerOrbit: [1], orbitAnglesByOrbit: [[0]] },
    groups: [{ x: 0, y: 0, orbits: [0], nodes: [1, 2, 3, 4] }],
    nodes: { 1: node(1), 2: node(2, { isNotable: true }), 3: node(3, { isKeystone: true }), 4: node(4, { isJewelSocket: true }) },
    classes: [],
  };
  const { nodes } = parseTree("0_3", JSON.stringify(raw));
  assert.deepEqual(
    [1, 2, 3, 4].map((id) => nodes.get(id)?.overlay?.unalloc),
    ["PSSkillFrame", "NotableFrameUnallocated", "KeystoneFrameUnallocated", "JewelFrameUnallocated"],
  );
});
