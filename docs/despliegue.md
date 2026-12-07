# Despliegue en GitHub Pages

Estado (07/12/2026): **listo para publicar la presentación completa, con todos los recursos de `public/assets`** (decisión del autor). Repositorio `origin`: `https://github.com/StockAoki/project-doomsday` (público, vacío, Pages sin activar). URL final: **https://stockaoki.github.io/project-doomsday/**

## Qué se sube y qué no

| Se sube | No se sube (`.gitignore`) |
|---|---|
| Código, documentación, `public/assets` completo (196 archivos, ≈152 MB: 167 imágenes, 13 vídeos, 16 MP3) | `recursos-pendientes/` (originales sin procesar), `node_modules/`, `dist/`, `.gstack/`, `.env*`, `*.pem`, `*.key`, `.claude/settings.local.json` |

Límites de GitHub: el archivo más grande pesa 13,8 MB (aviso a partir de 50 MB, rechazo a partir de 100 MB); el sitio de Pages (≈158 MB) está muy por debajo de 1 GB. Mantener los vídeos nuevos por debajo de 50 MB.

## Cómo funciona

- **Vite:** `base: './'` genera rutas relativas (`./build/…`, `./favicon.svg`) y todas las URL de imágenes, música, vídeos y efectos pasan por `asset()` con `import.meta.env.BASE_URL`. El mismo build funciona en localhost y en la subruta `/project-doomsday/`. No hay enrutador, así que no hace falta `404.html`; `?saltar` funciona igual.
- **Nombres de archivo:** todos en minúsculas ASCII (Pages, en Linux, distingue mayúsculas; Windows no). Código y catálogo coinciden (`npm run assets:report`: 0 rutas sin catalogar, 0 alias inválidos).
- **Workflow** (`.github/workflows/deploy.yml`): en cada push a `main` (o a mano) ejecuta `npm ci`, `npm run lint` y `npm run build` (`tsc -b` + Vite, con recursos), y publica `dist/`. Acciones sobre Node 24: `checkout@v7`, `setup-node@v7`, `configure-pages@v6`, `upload-pages-artifact@v5`, `deploy-pages@v5`.
- **Progreso y logros** (`localStorage`) van por origen: el progreso de localhost no pasa a la versión publicada.
- **Fuentes:** Google Fonts (necesitan internet).
- `npm run build:public` (sin recursos) + `npm run assets:check-dist` se conservan para una eventual versión sin material audiovisual.

## Publicar

1. **Commit y push** (el repositorio local aún no tiene commits):
   ```
   git add .
   git commit -m "Project Doomsday: versión inicial con recursos"
   git push -u origin main
   ```
   La subida es de ≈160 MB: puede tardar varios minutos. Si con HTTPS se rechaza `.github/workflows/deploy.yml`, el token necesita el permiso **workflow** (o usar GitHub Desktop o `gh auth login`).
2. En GitHub: **Settings → Pages → Build and deployment → Source = «GitHub Actions»**.
3. **Actions → «Deploy to GitHub Pages»**. El push del paso 1 ya lanzó una ejecución; si falló porque Pages aún no estaba activado, pulsar **Re-run all jobs** (o **Run workflow** sobre `main`). Tarda 2–3 minutos.
4. La URL definitiva aparece en el paso `deploy` de la ejecución y en Settings → Pages: **https://stockaoki.github.io/project-doomsday/**
5. Comprobar: intro, menú, un capítulo de cada acto, ESPACIO/←/→, un vídeo, música y efectos (el audio se desbloquea con el primer clic o tecla).

A partir de ahí, cada push a `main` vuelve a publicar.

**Ten en cuenta:** el sitio y el repositorio son públicos. Cualquiera con el enlace ve la presentación, y en GitHub se leen el código, los recursos y los documentos (CLAUDE.md, PROJECT_STATUS.md, docs/), incluidos los textos personales para Fio. Lo que se sube a Git queda en el historial aunque luego se borre.
