# Agent Rules — Portfolio monorepo (`web/` + `studio/`)

Las reglas específicas del portfolio Angular están en `web/AGENTS.md` y se
aplican a todo el trabajo dentro de `web/`.

## 1. Control de versiones (Git)
- **Prohibido modificar el historial de Git:** nunca ejecutar `git add`,
  `git commit`, `git push`, `git tag`, ni crear PRs o ramas, aunque el usuario
  pida "guardar" o responda afirmativamente.
- **Modo de trabajo:** dejar los cambios escritos en disco, mostrar al final el
  bloque de comandos exactos para que el usuario los ejecute manualmente.

## 2. Arquitectura del monorepo
- **`/web`:** portfolio Angular con SSG y Netlify Functions
  (`web/netlify/functions`). Despliegue en Netlify con base directory `web`.
  Todos los comandos `npm` del portfolio se ejecutan desde `web/`.
- **`/studio`:** Sanity Studio del blog (proyecto `a5eryyb2`). Si se modifica un
  esquema en `studio/schemaTypes/`, avisar al usuario para desplegar
  (`cd studio && npm run deploy`).
- **Frontera estricta:** `web/` nunca importa código ni dependencias de
  `studio/`; la única interfaz entre ambos es la API pública de Sanity (GROQ).
- **Cambios de esquema coordinados:** si un cambio en `studio/schemaTypes/`
  afecta a campos que consume `web/`, actualizar en el mismo cambio las
  consultas GROQ y los tipos TypeScript de `web/`.

## 3. Puertos reservados
- `4200`: `ng serve` del usuario (`web/`).
- `3333`: Sanity Studio (`studio/`).
- `8888`: Netlify Functions locales (`npm run functions` en `web/`).
