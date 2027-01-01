import { useEffect, useState } from 'react'
import { io, type Socket } from 'socket.io-client'
import type {
  PlayToClient,
  PlayToServer,
  Status,
} from '../../shared/playground.ts'

import "./Playground.css"

const socket: Socket<PlayToClient, PlayToServer> = io('http://localhost:3100', {
  autoConnect: false,
})

export function Playground() {
  const [log, setLog] = useState<string[]>([])

  function add(line: string) {
    setLog((previous) => [...previous, line])
  }

  useEffect(() => {
    function onHello(text: string) {
      setLog((previous) => [...previous, text])
    }
    function onRequest(_question: string, reply: (answer: Status) => void) {
      reply({ status: 'ok' })
    }
    socket.on('hello', onHello)
    socket.on('request', onRequest)
    socket.connect()
    return () => {
      socket.off('hello', onHello)
      socket.off('request', onRequest)
      socket.disconnect()
    }
  }, [])

  function askWithCallback() {
    socket.timeout(5000).emit('request', 'free?', (error, answer) => {
      add(error ? 'no answer' : `callback: ${answer.status}`)
    })
  }

  async function askWithPromise() {
    try {
      const answer = await socket.timeout(5000).emitWithAck('request', 'free?')
      add(`promise: ${answer.status}`)
    } catch {
      add('no answer')
    }
  }

  function sendSeveral() {
    socket.emit('hello', 3, 'apples', { bytes: Uint8Array.from([1, 2]) })
  }

  return (
    <div className='playground'>
      <button onClick={sendSeveral}>Several arguments</button>
      <button onClick={askWithCallback}>Ask (callback)</button>
      <button onClick={askWithPromise}>Ask (promise)</button>
      <button onClick={() => socket.emit('join', 'news')}>Join news</button>
      <button onClick={() => socket.emit('leave', 'news')}>Leave news</button>
      <button onClick={() => socket.emit('shout', 'news')}>Shout to news</button>
      <ol>
        {log.map((line, index) => (
          <li key={index}>{line}</li>
        ))}
      </ol>
    </div>
  )
}