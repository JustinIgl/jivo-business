const EUR = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
export const euro = (n: number) => EUR.format(n).replace(/ /g, " ");
export const prozent = (anteil: number) => `${Math.round(anteil * 100)} %`;
