import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const IMAGES_DIR = fileURLToPath(new URL('./public/images', import.meta.url))
const VIRTUAL_ID = 'virtual:gallery-images'
const RESOLVED_ID = `\0${VIRTUAL_ID}`

function readWebpSize(file) {
  const fd = fs.openSync(file, 'r')

  try {
    const buffer = Buffer.alloc(30)
    fs.readSync(fd, buffer, 0, buffer.length, 0)

    if (
      buffer.toString('ascii', 0, 4) !== 'RIFF' ||
      buffer.toString('ascii', 8, 12) !== 'WEBP'
    ) {
      return null
    }

    const type = buffer.toString('ascii', 12, 16)

    if (type === 'VP8X') {
      return {
        width: 1 + buffer.readUIntLE(24, 3),
        height: 1 + buffer.readUIntLE(27, 3),
      }
    }

    if (type === 'VP8 ') {
      return {
        width: buffer.readUInt16LE(26) & 0x3fff,
        height: buffer.readUInt16LE(28) & 0x3fff,
      }
    }

    if (type === 'VP8L') {
      const bits = buffer.readUInt32LE(21)
      return {
        width: 1 + (bits & 0x3fff),
        height: 1 + ((bits >> 14) & 0x3fff),
      }
    }

    return null
  } finally {
    fs.closeSync(fd)
  }
}

function galleryManifest() {
  const readImages = () => {
    if (!fs.existsSync(IMAGES_DIR)) return []

    return fs
      .readdirSync(IMAGES_DIR)
      .filter((file) => /\.webp$/i.test(file))
      .sort((a, b) => a.localeCompare(b, 'es', { numeric: true, sensitivity: 'base' }))
      .map((file) => {
        const size = readWebpSize(path.join(IMAGES_DIR, file))
        return {
          file,
          width: size?.width ?? null,
          height: size?.height ?? null,
        }
      })
  }

  return {
    name: 'gallery-manifest',
    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_ID
    },
    load(id) {
      if (id !== RESOLVED_ID) return null
      return `export default ${JSON.stringify(readImages())}`
    },
    configureServer(server) {
      server.watcher.add(IMAGES_DIR)

      const refresh = (file) => {
        if (!file.startsWith(`${IMAGES_DIR}${path.sep}`)) return
        const mod = server.moduleGraph.getModuleById(RESOLVED_ID)
        if (mod) server.moduleGraph.invalidateModule(mod)
        server.ws.send({ type: 'full-reload' })
      }

      server.watcher.on('add', refresh)
      server.watcher.on('unlink', refresh)
      server.watcher.on('change', refresh)
    },
  }
}

export default defineConfig({
  plugins: [react(), galleryManifest()],
  build: {
    target: 'es2020',
    minify: 'oxc',
    cssMinify: 'lightningcss',
    reportCompressedSize: false,
  },
})
