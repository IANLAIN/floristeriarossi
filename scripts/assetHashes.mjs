import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'

/**
 * Calcula un hash SHA-256 corto (8 chars) por cada archivo de imagen en public/assets/images/.
 * Así, las imágenes sin cambios mantienen su caché entre despliegues y una foto reemplazada
 * obtiene una URL nueva automáticamente.
 */
export function computeImageHashes(rootDir = process.cwd()) {
  const imagesDir = path.join(rootDir, 'public', 'assets', 'images')
  const hashes = {}

  if (!fs.existsSync(imagesDir)) {
    return hashes
  }

  function walk(currentDir) {
    const entries = fs.readdirSync(currentDir, { withFileTypes: true })
    for (const entry of entries) {
      const fullPath = path.join(currentDir, entry.name)
      if (entry.isDirectory()) {
        walk(fullPath)
      } else if (entry.isFile()) {
        const relativePath = path
          .relative(path.join(rootDir, 'public'), fullPath)
          .split(path.sep)
          .join('/')
        const content = fs.readFileSync(fullPath)
        const digest = createHash('sha256').update(content).digest('hex').slice(0, 8)
        hashes[`/${relativePath}`] = digest
      }
    }
  }

  walk(imagesDir)
  return hashes
}
