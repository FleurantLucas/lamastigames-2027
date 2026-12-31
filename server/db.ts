import { DatabaseSync } from 'node:sqlite'
import type { ChatMessage } from '../shared/events.ts'

const db = new DatabaseSync('chat.db', { timeout: 5000 })

db.exec(`
  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    client_offset TEXT UNIQUE,
    content TEXT NOT NULL
  )
`)

const insert = db.prepare(`
  INSERT INTO messages (content, client_offset) VALUES (?, ?)
  ON CONFLICT (client_offset) DO NOTHING
`)
const selectAfter = db.prepare(
  'SELECT id, content FROM messages WHERE id > ? ORDER BY id',
)

// Returns null if this message was already saved
export function saveMessage(
    text: string,
    clientOffset: string,
): ChatMessage | null {
    const result = insert.run(text, clientOffset)
    if (result.changes === 0) return null
    return { id: Number(result.lastInsertRowid), text }
}

export function messagesAfter(id: number): ChatMessage[] {
  return selectAfter
    .all(id)
    .map((row) => ({ id: Number(row.id), text: String(row.content) }))
}