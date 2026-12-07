import assert from "node:assert/strict";
import test from "node:test";
import { createDemoData } from "../src/demoData.mjs";
import { gastosPorMes, lancamentosDoMes, totalDoMes } from "../src/monthlyReport.mjs";

test("janeiro de 2027 soma combustível e óleo da garagem demonstrativa", () => {
  const janeiro = gastosPorMes(createDemoData())["2027-01"];
  assert.equal(janeiro.ab, 240);
  assert.equal(janeiro.oleo, 150);
  assert.equal(totalDoMes(janeiro), 390);
});

test("fevereiro detalha pneus e abastecimento do mais recente para o mais antigo", () => {
  const data = createDemoData();
  const entries = lancamentosDoMes(data, "2027-02");
  assert.deepEqual(entries.map(item => [item.label, item.date, item.amount]), [
    ["Pneus", "2027-02-12", 320],
    ["Combustível", "2027-02-10", 210],
  ]);
  assert.equal(totalDoMes(gastosPorMes(data)["2027-02"]), 530);
  assert.deepEqual(lancamentosDoMes(data, "2027-04"), []);
});

test("documentos aparecem no mês de vencimento com valor e situação", () => {
  const data = createDemoData();
  data.documentos = [{ id: 12, tipo: "IPVA", vencimento: "2027-04-03", valor: 100, pago: false }];
  const [entry] = lancamentosDoMes(data, "2027-04");
  assert.equal(entry.label, "Documentos");
  assert.equal(entry.detail, "IPVA · Pendente");
  assert.equal(entry.amount, totalDoMes(gastosPorMes(data)["2027-04"]));
  data.documentos[0].pago = true;
  assert.equal(lancamentosDoMes(data, "2027-04")[0].detail, "IPVA · Pago");
});
