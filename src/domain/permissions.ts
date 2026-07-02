import { Role } from './types';
export type Permission = 'open_shift' | 'close_shift' | 'sell' | 'stock_entry' | 'view_all_history' | 'manage_debts' | 'review_difference';
const permissions: Record<Role, Permission[]> = {
  admin: ['open_shift','close_shift','sell','stock_entry','view_all_history','manage_debts','review_difference'],
  manager: ['open_shift','close_shift','sell','stock_entry','view_all_history','manage_debts','review_difference'],
  seller: ['sell'],
};
export const can = (role: Role | undefined, permission: Permission) => !!role && permissions[role].includes(permission);
export const roleLabel: Record<Role, string> = { admin: 'Administrador', manager: 'Encargado', seller: 'Vendedor' };
