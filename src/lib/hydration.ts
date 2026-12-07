// Estimación basal publicada en /assets/js/portal.js; no es prescripción de líquidos.
export function hydrationForWeight(weight: number): { ml: number; glasses: number } | null {
  if (!Number.isFinite(weight) || weight < 1 || weight > 200) return null;
  const ml = weight <= 10 ? weight * 100 : weight <= 20 ? 1000 + (weight - 10) * 50 : 1500 + (weight - 20) * 20;
  return { ml, glasses: Math.ceil(ml / 250) };
}
