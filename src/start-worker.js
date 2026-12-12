export function startWorker() {
  if (typeof window === 'undefined') return
  return new Worker(new URL('./my.worker.js', import.meta.url), { type: 'module' })
}
