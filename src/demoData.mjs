export const INITIAL = {
  car:{marca:"Volkswagen",modelo:"Golf Generation",ano:2004,motor:"1.6 8v",placa:"",cor:"",kmAtual:0},
  abastecimentos:[], trocasOleo:[], servicos:[], pneus:[],
  alertas:[], documentos:[], despesasFixas:[],
  onboardingDone: false,
};

export function createDemoData() {
  const fuel = (id, data, km, litros, pessoa) => ({
    id, data, km, litros, pessoa, valorLitro: 6, total: litros * 6,
    tipo: "Gasolina", posto: "Posto Central",
  });
  return {
    ...INITIAL, onboardingDone: true, car: { ...INITIAL.car, kmAtual: 149520 },
    abastecimentos: [
      fuel(4, "2027-03-12", 149520, 32.5, "Eliseu"),
      fuel(3, "2027-02-10", 149210, 35, "Elias"),
      fuel(2, "2027-01-16", 148860, 40, "Eliseu"),
      fuel(1, "2026-12-18", 148480, 30, "Elias"),
    ],
    trocasOleo: [{id:5, data:"2027-01-18", km:148870, valor:150, oficina:"Oficina Central", proxKm:158870}],
    pneus: [{id:6, data:"2027-02-12", km:149220, tipo:"Substituição", valor:320}],
    servicos: [
      {id:7, data:"2027-03-13", km:149520, tipo:"Alinhamento", valor:90},
      {id:8, data:"2026-12-19", km:148490, tipo:"Balanceamento", valor:95},
    ],
  };
}
