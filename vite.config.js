import { defineConfig } from 'vite'

export default defineConfig({
  environments: {
    ssr: { build: { ssr: './server.js', outDir: 'dist/server', emitAssets: true } },
    client: { build: { outDir: 'dist/client' } },
  },
  builder: {
    sharedPlugins: true,
    async buildApp(builder) {
      await builder.build(builder.environments.client)
      await builder.build(builder.environments.ssr)
    },
  },
})
