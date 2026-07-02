import { Breakdown, Product } from './types';
export const sanitizeCount = (value: number) => Math.max(0, Math.floor(Number.isFinite(value) ? value : 0));
export function breakdownToUnits(product: Product, value: Breakdown): number {
  return sanitizeCount(value.boxes) * product.unitsPerBox + sanitizeCount(value.trays) * product.unitsPerTray + sanitizeCount(value.loose);
}
export function unitsToBreakdown(product: Product, units: number): Breakdown {
  const sign = units < 0 ? -1 : 1;
  let rest = Math.abs(Math.trunc(units));
  const boxes = Math.floor(rest / product.unitsPerBox);
  rest %= product.unitsPerBox;
  const trays = Math.floor(rest / product.unitsPerTray);
  const loose = rest % product.unitsPerTray;
  return { boxes: boxes * sign, trays: trays * sign, loose: loose * sign };
}
export function formatBreakdown(product: Product, units: number): string {
  const b = unitsToBreakdown(product, units);
  const values = [
    b.boxes ? `${b.boxes} ${Math.abs(b.boxes) === 1 ? "caja" : "cajas"}` : '',
    b.trays ? `${b.trays} ${Math.abs(b.trays) === 1 ? "bandeja" : "bandejas"}` : '',
    b.loose ? `${b.loose} sueltos` : '',
  ].filter(Boolean);
  return values.length ? values.join(' · ') : '0 unidades';
}
export const formatCurrency = (value: number) => new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(value);
