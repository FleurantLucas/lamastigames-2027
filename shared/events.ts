// Browser -> server
export interface ClientToServerEvents {
  'chat message': (
    text: string,
    clientOffset: string,
    done: () => void,
  ) => void
}

// Server -> browser
export interface ServerToClientEvents {
  'chat message': (message: ChatMessage) => void
}

export interface ChatMessage {
  id: number
  text: string
}