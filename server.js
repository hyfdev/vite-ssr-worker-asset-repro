import { startWorker } from './src/start-worker.js'
startWorker()
export default { fetch: () => new Response('ok') }
