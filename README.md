# peqa-workflows-site

Sitio de documentación de [PEQA workflows](https://github.com/peqa-ai/peqa-workflows), publicado en https://workflows.peqa.ai.

El sitio se genera del `README.md` de la última release del plugin. Cada sección `##` es una página de `/docs/`, y la portada toma de esa release la versión, la fecha, los comandos de instalación y la tabla de skills. La documentación se cambia en [peqa-workflows](https://github.com/peqa-ai/peqa-workflows), no aquí: el sitio la recoge cuando sale la siguiente release.

## Ejecutar en local

Necesitas Node 22.23.4 o posterior y acceso a la API de GitHub.

```sh
npm ci
npx playwright install --only-shell chromium
npm run dev
```

`npm run dev` y `npm run build` descargan primero la última release (`scripts/sync-release.mjs`). `npm test` prueba esa sincronización con una copia del README de v0.17.0. El build valida los enlaces internos.

Variables opcionales:

- `GITHUB_TOKEN` evita el límite de 60 peticiones por hora de la API sin autenticar.
- `CHROME_PATH` dibuja los diagramas Mermaid con un Chrome instalado en lugar del Chromium de Playwright. En macOS es `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`.
- `PUBLIC_FONT_BASE_URL` es el origen de la fuente Neue Machina, `https://peqa.ai` por defecto. La licencia de la fuente no permite incluir sus archivos en este repositorio. peqa.ai la sirve con CORS para workflows.peqa.ai; para probar en local, sirve los `.otf` desde un servidor propio que envíe CORS y apunta esta variable a él.

Si la release no se puede leer, o el README pierde la sección `## Instalar` con los bloques `sh` de Claude Code y Codex, la sincronización falla y el build se detiene. El sitio nunca publica comandos antiguos ni inventados.

## Despliegue

`.github/workflows/deploy.yml` compila y publica en GitHub Pages con cada push a `master`, y a mano desde Actions. Cada hora compara la última versión estable del plugin con el catálogo público. Si coinciden, omite la compilación y el despliegue. Si la publicación falla, la siguiente ejecución vuelve a intentarlo. `ci.yml` prueba y compila cada pull request.

La portada y [el catálogo de peqa.ai](https://workflows.peqa.ai/catalog.json) salen de la misma versión. El JSON incluye solo el esquema 1, el tag y los nombres de los skills en el orden del README. Si la tabla y los directorios del paquete difieren, la publicación se detiene.

Para validar el último commit de un checkout del plugin sin desplegar, instala las dependencias indicadas arriba y ejecuta estas órdenes desde el sitio.

```sh
node scripts/sync-release.mjs --candidate ../peqa-workflows
npm exec -- astro build
```

El comando habitual `npm run build` vuelve a descargar la versión publicada. Solo para el tag público v0.33.0, el generador aporta el texto accesible que faltaba en el diagrama de auditoría. Los candidatos siempre se validan sin esa adaptación.

## Qué se edita aquí

- Las portadas: `src/content/docs/index.mdx` en español y `src/content/docs/en/index.mdx` en inglés.
- Los textos bilingües en `src/data/skills.ts` y las ilustraciones en `src/data/skill-figures.mjs`. Un skill nuevo usa una presentación predeterminada y deja un aviso hasta que tenga los suyos. Si se retira, desaparece de la portada.
- Los tokens de diseño, copiados de peqa.ai, en `src/styles/tokens.css`, y su aplicación a Starlight en `src/styles/theme.css`.
- La sincronización, en `scripts/`.

`src/content/docs/docs/` y `src/generated/` se generan en cada build y Git los ignora.

## Licencia

[MIT](LICENSE).
