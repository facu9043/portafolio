import { cpSync } from 'node:fs'

// Publica la versión académica en /entrega-academica/ junto al sitio principal
cpSync('entrega-academica', 'dist/entrega-academica', {
  recursive: true,
  filter: (ruta) => !ruta.endsWith('README.md'),
})
