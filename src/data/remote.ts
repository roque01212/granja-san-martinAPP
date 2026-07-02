import { supabase } from '@/lib/supabase';
import { Breakdown, PaymentStatus, ProductCode } from '@/domain/types';
export const rpc = {
  openShift: (id:string, counts:Record<ProductCode,Breakdown>) => supabase.rpc('open_shift',{p_client_operation_id:id,p_counts:counts}),
  sale: (id:string, lines:Array<Breakdown & {productCode:ProductCode}>, amount:number, status:PaymentStatus, customer?:string, paid=0) => supabase.rpc('register_sale',{p_client_operation_id:id,p_lines:lines.map(l=>({product_code:l.productCode,boxes:l.boxes,trays:l.trays,loose:l.loose})),p_amount:amount,p_payment_status:status,p_customer_name:customer??null,p_paid_amount:paid}),
  stockEntry: (id:string, lines:Array<Breakdown & {productCode:ProductCode}>, supplier:string) => supabase.rpc('register_stock_entry',{p_client_operation_id:id,p_lines:lines.map(l=>({product_code:l.productCode,boxes:l.boxes,trays:l.trays,loose:l.loose})),p_supplier_name:supplier}),
  debt: (id:string,kind:'customer'|'supplier',name:string,total:number,paid:number,notes?:string)=>supabase.rpc('register_debt',{p_client_operation_id:id,p_kind:kind,p_name:name,p_total:total,p_paid:paid,p_notes:notes??null}),
  payment: (id:string,debtId:string,amount:number,method:string)=>supabase.rpc('register_payment',{p_client_operation_id:id,p_debt_id:debtId,p_amount:amount,p_method:method}),
  closeShift: (id:string,counts:Record<ProductCode,Breakdown>,notes?:string)=>supabase.rpc('close_shift',{p_client_operation_id:id,p_counts:counts,p_notes:notes??null}),
  reviewDifference: (differenceId:string)=>supabase.rpc('review_stock_difference',{p_difference_id:differenceId}),
};
