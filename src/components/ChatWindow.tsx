import { useEffect, useRef, useState, type SubmitEvent } from 'react'
import type { ChatMessage } from '../../shared/events.ts'
import { ConnectionButton } from './ConnectionButton.tsx'
import { socket } from './../socket.ts'
import './ChatWindow.css'

export function ChatWindow() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [text, setText] = useState('')
  const lastId = useRef(0) // the newest message this page has
  const [error, setError] = useState('')

  useEffect(() => {
    function onMessage(message: ChatMessage) {
      setMessages((previous) =>
        previous.some((m) => m.id === message.id)
          ? previous
          : [...previous, message].sort((a, b) => a.id - b.id),
      )
      lastId.current = Math.max(lastId.current, message.id)
    }

    // Called at each connection, so it always sends the current value
    socket.auth = (send) => send({ serverOffset: lastId.current })
    socket.on('chat message', onMessage)
    socket.connect()
    return () => {
      socket.off('chat message', onMessage)
      socket.disconnect()
    }
  }, [])

  // After each new message, scroll to the bottom
  useEffect(() => {
    window.scrollTo(0, document.body.scrollHeight)
  }, [messages])

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!text.trim()) return
    setText('')
    setError('')
    try {
      await socket.emitWithAck('chat message', text, crypto.randomUUID())
    } catch {
      setError(`Not sent: ${text}`)
    }
  }

  return (
      <>
      <ul className="messages">
        {messages.map((message) => (
          <li key={message.id}>{message.text}</li>
        ))}
      </ul>

      {error && <p role="alert">{error}</p>}

      <form className="composer" onSubmit={handleSubmit}>
        <input
          aria-label="Message"
          autoComplete="off"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
        <button>Send</button>
        <ConnectionButton />
      </form>
    </>
  )
}