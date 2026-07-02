import * as SQLite from 'expo-sqlite';
import { QueuedOperation } from '@/domain/types';
let database: SQLite.SQLiteDatabase | null = null;
async function db() {
  if (!database) {
    database = await SQLite.openDatabaseAsync('granja-san-martin.db');
    await database.execAsync(`PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON; CREATE TABLE IF NOT EXISTS operation_queue (id TEXT PRIMARY KEY NOT NULL, kind TEXT NOT NULL, payload TEXT NOT NULL, created_at TEXT NOT NULL, attempts INTEGER NOT NULL DEFAULT 0, last_error TEXT);`);
  }
  return database;
}
export async function enqueueOperation(operation: QueuedOperation) {
  const database = await db();
  await database.runAsync('INSERT OR REPLACE INTO operation_queue (id,kind,payload,created_at,attempts,last_error) VALUES (?,?,?,?,?,?)', operation.id, operation.kind, JSON.stringify(operation.payload), operation.createdAt, operation.attempts, operation.lastError ?? null);
}
export async function listQueuedOperations(): Promise<QueuedOperation[]> {
  try { const database=await db(); const rows=await database.getAllAsync<{id:string;kind:QueuedOperation['kind'];payload:string;created_at:string;attempts:number;last_error:string|null}>('SELECT * FROM operation_queue ORDER BY created_at ASC'); return rows.map(r=>({id:r.id,kind:r.kind,payload:JSON.parse(r.payload),createdAt:r.created_at,attempts:r.attempts,lastError:r.last_error??undefined})); } catch { return []; }
}
export async function removeQueuedOperation(id:string) { const database=await db(); await database.runAsync('DELETE FROM operation_queue WHERE id = ?',id); }
export async function markQueueError(id:string,error:string) { const database=await db(); await database.runAsync('UPDATE operation_queue SET attempts=attempts+1,last_error=? WHERE id=?',error,id); }
export async function queueCount() { try { const database=await db(); const row=await database.getFirstAsync<{count:number}>('SELECT COUNT(*) as count FROM operation_queue'); return row?.count ?? 0; } catch { return 0; } }
