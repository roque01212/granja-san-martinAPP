export type Role = 'admin' | 'manager' | 'seller';
export type ProductCode = 'medium' | 'selection' | 'super';
export type PaymentStatus = 'paid' | 'credit';
export type MovementType = 'sale' | 'stock_entry' | 'opening_adjustment' | 'closing_adjustment' | 'payment' | 'debt';
export type SyncState = 'synced' | 'queued' | 'error';
export interface Product { id: string; code: ProductCode; name: string; subtitle: string; unitsPerBox: number; unitsPerTray: number; icon: string; }
export interface Breakdown { boxes: number; trays: number; loose: number; }
export interface StockItem { product: Product; units: number; lowThreshold: number; }
export interface Profile { id: string; establishmentId: string; displayName: string; email: string; role: Role; active: boolean; }
export interface Shift { id: string; status: 'open' | 'closed'; openedAt: string; openedBy: string; openingCounts: Record<ProductCode, Breakdown>; closedAt?: string; notes?: string; }
export interface SaleLine extends Breakdown { productCode: ProductCode; }
export interface Movement { id: string; type: MovementType; title: string; detail: string; amount?: number; deltaUnits?: number; productCode?: ProductCode; createdAt: string; createdBy: string; syncState: SyncState; clientOperationId: string; }
export interface Debt { id: string; kind: 'customer' | 'supplier'; name: string; reference: string; total: number; paid: number; dueAt?: string; status: 'pending' | 'overdue' | 'paid'; createdAt: string; }
export interface StockDifference { id: string; productCode: ProductCode; saleId?: string; unitsAfter: number; reason: 'negative_stock' | 'physical_count'; createdAt: string; reviewedAt?: string; reviewedBy?: string; }
export interface QueuedOperation { id: string; kind: 'sale' | 'stock_entry' | 'payment' | 'debt'; payload: Record<string, unknown>; createdAt: string; attempts: number; lastError?: string; }
