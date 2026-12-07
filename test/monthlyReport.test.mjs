import assert from "node:assert/strict";
import test from "node:test";
import { createDemoData } from "../src/demoData.mjs";
import { gastosPorMes, totalDoMes } from "../src/monthlyReport.mjs";

test("janeiro de 2027 soma combustível e óleo da garagem demonstrativa", () => {
  const janeiro = gastosPorMes(createDemoData())["2027-01"];
  assert.equal(janeiro.ab, 240);
  assert.equal(janeiro.oleo, 150);
  assert.equal(totalDoMes(janeiro), 390);
});
