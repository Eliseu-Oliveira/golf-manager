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
  const [year, month] = selected.split("-");
  const totals = months.map((_, i) => {
    const key = year + "-" + String(i + 1).padStart(2, "0");
    return Object.values(sample[key] || {}).reduce((a, b) => a + b, 0);
  });
  const details = Object.entries(sample[selected] || {}).sort((a, b) => b[1] - a[1]);
  const monthly = totals[Number(month) - 1];
  const annual = totals.reduce((a, b) => a + b, 0);
  const peak = Math.max(...totals, 1);
  const years = [...new Set([new Date().getFullYear(), ...Object.keys(sample).map(key => Number(key.slice(0, 4)))])].sort((a,b) => b-a);
  return <main className="garage-report">
    <header className="gr-top"><div className="gr-wrap gr-nav">
      <strong className="gr-brand"><i aria-hidden="true">≋</i> Golf Manager</strong>
      <a href="/">Minha garagem <span aria-hidden="true">↗</span></a>
    </div></header>
    <div className="gr-wrap gr-body">
      <div className="gr-intro"><div><p className="gr-label">Relatório do veículo</p><h1>Golf Generation <small>2004</small></h1></div>
        <label className="gr-filter">Ano do relatório<select value={year} onChange={e => setSelected(e.target.value + "-" + month)}>{years.map(y => <option key={y}>{y}</option>)}</select></label>
      </div>
      <section className="gr-summary" aria-label="Resumo financeiro">
        <div className="gr-primary"><span>Gasto anual</span><strong>{money.format(annual)}</strong><small>Janeiro a dezembro de {year}</small></div>
        <div><span>Gasto no mês</span><strong>{money.format(monthly)}</strong><small>{months[Number(month)-1]} de {year}</small></div>
        <div><span>Maior gasto mensal</span><strong>{money.format(Math.max(...totals))}</strong><small>{annual ? months[totals.indexOf(peak)] : "Sem lançamentos"}</small></div>
      </section>
      <div className="gr-panels"><section className="gr-panel"><h2>Evolução dos gastos</h2><p>Selecione uma coluna para consultar o mês.</p>
        <div className="gr-plot">{months.map((name,i) => {
          const key = year + "-" + String(i+1).padStart(2,"0");
          return <button type="button" key={key} aria-pressed={key===selected} aria-label={name + ", " + money.format(totals[i])} title={name + " · " + money.format(totals[i])} onClick={() => setSelected(key)}>
            <span className="gr-track"><span style={{height: (100 * totals[i] / peak) + "%"}} /></span>
            <span>{name.slice(0,3)}</span>
          </button>;
        })}</div>
      </section>
      <section className="gr-panel" aria-live="polite"><p className="gr-label">{months[Number(month)-1]} · {year}</p><h2>Gastos por categoria</h2>
        {details.length ? <dl>{details.map(([cat,value]) => <div key={cat}><dt>{categories[cat]}</dt><dd>{money.format(value)}</dd><div className="gr-meter" aria-hidden="true"><i style={{width: (100 * value / monthly) + "%"}} /></div></div>)}</dl> : <p className="gr-empty">Nenhum gasto registrado neste mês.</p>}
      </section></div>
      <footer>Demonstração com dados fictícios</footer>
    </div>
  </main>;
}
