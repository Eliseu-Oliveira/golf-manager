import "./annual.css";

const months = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
const categories = { ab: "Combustível", oleo: "Óleo", serv: "Serviços", pneu: "Pneus", doc: "Documentos" };
const money = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function AnnualOverview({ theme, records, selected, onSelect }) {
  const [year, month] = selected.split("-");
  const current = new Date().getFullYear();
  const years = [...new Set([2027, current, Number(year), ...Object.keys(records)
    .filter(key => /^\d{4}-(0[1-9]|1[0-2])$/.test(key)).map(key => Number(key.slice(0, 4)))])].sort((a, b) => b - a);
  const keys = months.map((_, i) => year + "-" + String(i + 1).padStart(2, "0"));
  const totals = keys.map(key => Object.keys(categories).reduce((sum, cat) =>
    sum + Math.round(Number(records[key]?.[cat] || 0) * 100), 0));
  const max = Math.max(1, ...totals);
  const annual = totals.reduce((sum, cents) => sum + cents, 0);
  return <section className="gm-year" aria-label="Evolução anual" style={{
    "--surface": theme.card, "--line": theme.border, "--muted": theme.sub,
    "--ink": theme.white, "--active": theme.accent, "--column": theme.sub,
  }}>
    <header><div><h2>Gastos no ano</h2><strong>{money.format(annual / 100)}</strong></div>
      <label>Ano <select value={year} onChange={e => onSelect(e.target.value + "-" + month)}>
        {years.map(y => <option key={y}>{y}</option>)}
      </select></label>
    </header>
    <div className="gm-periods">{keys.map((key, i) =>
      <button type="button" key={key} aria-pressed={selected === key}
        aria-label={months[i] + ", " + money.format(totals[i] / 100)}
        title={months[i] + " · " + money.format(totals[i] / 100)} onClick={() => onSelect(key)}>
        <span className="gm-track"><i style={{height: (100 * totals[i] / max) + "%"}} /></span>
        <span>{months[i].slice(0,3)}</span>
      </button>)}</div>
  </section>;
}
