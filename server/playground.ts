import { Server } from 'socket.io'
import type { PlayToClient, PlayToServer } from '../shared/playground.ts'

const io = new Server<PlayToServer, PlayToClient>(3100, {
  cors: { origin: 'http://localhost:5173' },
})

io.on('connection', async (socket) => {
  // Catch-all: every incoming event
  socket.onAny((event, ...args) => console.log('in', event, args))

  // Several arguments of different types
  socket.on('hello', (count, label, data) => {
    socket.emit('hello', `${label} x${count}, ${data.bytes.length} bytes`)
  })

  // Acknowledgement: answer a question
  socket.on('request', (_question, reply) => reply({ status: 'ok' }))

  // Rooms
  socket.on('join', (room) => socket.join(room))
  socket.on('leave', (room) => socket.leave(room))
  socket.on('shout', (room) => {
    io.to(room).emit('hello', `to the room ${room}`)
    io.except(room).emit('hello', `to everyone outside ${room}`)
  })

  // Broadcast
  io.emit('hello', 'someone opened the playground')

  // The server can ask, too
  try {
    const answer = await socket.timeout(5000).emitWithAck('request', 'ready?')
    console.log('the browser says', answer.status)
  } catch {
    console.log('the browser did not answer')
  }
})