import cluster from 'node:cluster'
import { createServer } from 'node:http'
import { join } from 'node:path'
import { createAdapter } from '@socket.io/cluster-adapter'
import express from 'express'
import { Server } from 'socket.io'
import type {
  ClientToServerEvents,
  ServerToClientEvents,
} from '../shared/events.ts'
import { messagesAfter, saveMessage } from './db.ts'

const port = Number(process.env.PORT ?? 3000)

const app = express()
const server = createServer(app)
const io = new Server<ClientToServerEvents, ServerToClientEvents>(server, {
  connectionStateRecovery: {},
  adapter: cluster.isWorker ? createAdapter() : undefined,
})

app.get('/api/hello', (_req, res) => {
  res.send('Hello from Express')
})

// The React app, after `npm run build`
app.use(express.static(join(import.meta.dirname, '../dist')))

io.on('connection', (socket) => {
  console.log('a user connected')

  socket.on('chat message', (text, clientOffset, done) => {
    try {
      const message = saveMessage(text, clientOffset)
      if (message) io.emit('chat message', message)
      done() // saved now, or saved by an earlier try
    } catch (error) {
      // No done(): the client will try again
      console.error('could not save the message', error)
    }
  })

  socket.on('disconnect', () => {
    console.log('a user disconnected')
  })

  // Recovery failed, or this is a new page: send what is missing
  if (!socket.recovered) {
    const serverOffset = Number(socket.handshake.auth.serverOffset) || 0
    for (const message of messagesAfter(serverOffset)) {
      socket.emit('chat message', message)
    }
  }
})

server.listen(port, () => {
  console.log(`server running at http://localhost:${port}`)
})