import { useSyncExternalStore } from 'react'
import { socket } from '../socket.ts'

function subscribe(update: () => void) {
  socket.on('connect', update)
  socket.on('disconnect', update)
  return () => {
    socket.off('connect', update)
    socket.off('disconnect', update)
  }
}

export function ConnectionButton() {
  const connected = useSyncExternalStore(subscribe, () => socket.connected)

  function cutConnection() {
    socket.io.engine.close() // as if the network had dropped
  }

  return (
    <button type="button" disabled={!connected} onClick={cutConnection}>
      {connected ? 'Cut connection' : 'Offline…'}
    </button>
  )
}