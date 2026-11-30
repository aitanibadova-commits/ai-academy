-- Схема базы D1 (то же создаёт сам Worker при первом запросе). Ручной запуск: npx wrangler d1 execute ai-academy --remote --file=schema.sql
CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY, v BLOB, e TEXT NOT NULL, t INTEGER NOT NULL) WITHOUT ROWID;
