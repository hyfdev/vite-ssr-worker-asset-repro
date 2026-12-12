const url = new URL('./data.wasm', import.meta.url)
self.onmessage = async () => {
  const res = await fetch(url)
  self.postMessage((await res.arrayBuffer()).byteLength)
}
