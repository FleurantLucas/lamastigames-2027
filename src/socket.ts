import { io, type Socket } from 'socket.io-client'
import type {
  ClientToServerEvents,
  ServerToClientEvents,
} from '../shared/events.ts'

export const socket: Socket<ServerToClientEvents, ClientToServerEvents> = io({
  autoConnect: false,
  reconnectionDelay: 5000, // only for the demo: normally 1000
  ackTimeout: 10000,
  retries: 3,
})