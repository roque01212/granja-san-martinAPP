import { Product, ProductCode } from './types';
export const PRODUCTS: Product[] = [
  { id: '10000000-0000-0000-0000-000000000001', code: 'medium', name: 'Huevos Medianos', subtitle: 'Categoría estándar', unitsPerBox: 180, unitsPerTray: 30, icon: 'egg-outline' },
  { id: '10000000-0000-0000-0000-000000000002', code: 'selection', name: 'Huevos Selección', subtitle: 'Calidad premium', unitsPerBox: 180, unitsPerTray: 30, icon: 'star-circle-outline' },
  { id: '10000000-0000-0000-0000-000000000003', code: 'super', name: 'Huevos Súper Selección', subtitle: 'Tamaño extra grande', unitsPerBox: 180, unitsPerTray: 20, icon: 'crown-outline' },
];
export const productByCode = (code: ProductCode) => PRODUCTS.find((product) => product.code === code)!;
