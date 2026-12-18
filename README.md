# Nomacoda — Portfolio & Blog CMS

Monorepo del portfolio de Nomacoda y del CMS de su blog.

## Estructura

| Carpeta   | Qué es | Despliegue |
|-----------|--------|------------|
| `/web`    | Portfolio en **Angular** (SSG + Netlify Functions en `web/netlify/functions`). | Netlify (base directory `web`, ver `web/netlify.toml`). |
| `/studio` | **Sanity Studio** del blog (proyecto `a5eryyb2`): posts, categorías y reseñas. | `npm run deploy` desde `studio/`. |

Cada app es independiente: tiene su propio `package.json`, `node_modules` y `package-lock.json`.

## Desarrollo local

```bash
# Portfolio (puerto 4200)
cd web && npm install
cp .env.example .env   # y rellena los valores
npm start              # + en otra terminal: npm run functions

# Sanity Studio (puerto 3333)
cd studio && npm install
npm run dev
```

## Origen

Unifica los repositorios `dgcarneiroGH/portfolio` (→ `web/`) y
`dgcarneiroGH/studio-nomacoda-blog` (rama `main` → `studio/`).
