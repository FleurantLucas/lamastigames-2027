export interface Status {
  status: 'ok' | 'busy'
}

export interface PlayToServer {
  hello: (count: number, label: string, data: { bytes: Uint8Array }) => void
  request: (question: string, reply: (answer: Status) => void) => void
  join: (room: string) => void
  leave: (room: string) => void
  shout: (room: string) => void
}

export interface PlayToClient {
  hello: (text: string) => void
  request: (question: string, reply: (answer: Status) => void) => void
}