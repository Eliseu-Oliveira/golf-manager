const categories = {
  abastecimentos: "ab",
  trocasOleo: "oleo",
  servicos: "serv",
  pneus: "pneu",
  documentos: "doc",
};

export function gastosPorMes(data) {
  const months = {};
  for (const [collection, category] of Object.entries(categories)) {
    for (const item of data[collection]) {
      const date = item.data || item.vencimento;
      if (!date) continue;
      const month = date.slice(0, 7);
      months[month] ??= { ab: 0, oleo: 0, serv: 0, pneu: 0, doc: 0 };
      months[month][category] += item.total || item.valor || 0;
    }
  }
  return months;
}

export function totalDoMes(categories = {}) {
  return Object.values(categories).reduce((sum, amount) => sum + amount, 0);
}

const entryLabels = {
  abastecimentos: "Combustível", trocasOleo: "Óleo", servicos: "Serviços",
  pneus: "Pneus", documentos: "Documentos",
};

export function lancamentosDoMes(data, month) {
  const entries = [];
  for (const collection of Object.keys(categories)) {
    for (const item of data[collection]) {
      const date = item.data || item.vencimento;
      if (date?.slice(0, 7) !== month) continue;
      const details = collection === "abastecimentos"
        ? [item.posto, item.litros != null && item.litros + " L", item.pessoa]
        : [item.tipo, item.oficina, collection === "documentos" && (item.pago ? "Pago" : "Pendente")];
      entries.push({
        key: collection + "-" + item.id, date, label: entryLabels[collection],
        detail: details.filter(Boolean).join(" · "), amount: item.total || item.valor || 0,
      });
    }
  }
  return entries.sort((a, b) => b.date.localeCompare(a.date));
}
