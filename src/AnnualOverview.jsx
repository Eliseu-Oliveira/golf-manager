import { useState } from "react";
import "./annual.css";

const months = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
const categories = { ab: "Combustível", oleo: "Óleo", serv: "Serviços", pneu: "Pneus", doc: "Documentos" };
const money = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function AnnualOverview({ records, selected, onSelect }) {
  const [year, month] = selected.split("-");
  const current = new Date().getFullYear();
  const years = [...new Set([2027, current, Number(year), ...Object.keys(records)
    .filter(key => /^\d{4}-(0[1-9]|1[0-2])$/.test(key)).map(key => Number(key.slice(0, 4)))])].sort((a, b) => b - a);
  const keys = months.map((_, i) => year + "-" + String(i + 1).padStart(2, "0"));
  const totals = keys.map(key => Object.keys(categories).reduce((sum, cat) =>
    sum + Math.round(Number(records[key]?.[cat] || 0) * 100), 0));
  return <section className="gm-year" aria-label="Gastos por ano">
    <header><div><h2>Gastos por ano</h2><p>Combustível, óleo, serviços, pneus e documentos</p></div>
      <label>Ano <select value={year} onChange={e => onSelect(e.target.value + "-" + month)}>
        {years.map(y => <option key={y}>{y}</option>)}
      </select></label>
    </header>
    <p className="gm-total">{money.format(totals.reduce((a, b) => a + b, 0) / 100)}</p>
    <div className="gm-months">{keys.map((key, i) =>
      <button type="button" key={key} aria-pressed={selected === key} onClick={() => onSelect(key)}>
        <span>{months[i]}</span><strong>{money.format(totals[i] / 100)}</strong>
      </button>)}</div>
  </section>;
}

const sample = {
  "2026-12": { ab: 180, serv: 95 },
  "2027-01": { ab: 240, oleo: 150 },
  "2027-02": { ab: 210, pneu: 320 },
  "2027-03": { ab: 195, serv: 90 },
};

export function GolfDemo() {
  const [selected, setSelected] = useState("2027-01");
  const details = Object.entries(sample[selected] || {});
  return <main className="gm-demo">
    <div className="gm-shell">
      <p>Golf Manager · Demonstração</p><h1>Garagem do Golf Generation 2004</h1>
      <p>Explore o relatório com lançamentos fictícios. Selecione um mês para ver os gastos.</p>
      <AnnualOverview records={sample} selected={selected} onSelect={setSelected} />
      <section aria-live="polite"><h2>{months[Number(selected.slice(5)) - 1]} de {selected.slice(0, 4)}</h2>
        {details.length ? <dl>{details.map(([cat, value]) => <div key={cat}><dt>{categories[cat]}</dt><dd>{money.format(value)}</dd></div>)}</dl> : <p>Nenhum gasto registrado neste mês.</p>}
      </section><a href="/">Voltar para minha garagem</a>
    </div>
  </main>;
}
