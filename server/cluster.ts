import cluster from 'node:cluster'
import { availableParallelism } from 'node:os'
import { setupPrimary } from '@socket.io/cluster-adapter'

if (cluster.isPrimary) {
  setupPrimary()
  const workers = Math.max(2, availableParallelism())
  for (let i = 0; i < workers; i++) {
    cluster.fork({ PORT: 3000 + i })
  }
} else {
  await import('./index.ts')
}