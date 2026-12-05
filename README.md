# Web de Onai Oviedo

Web personal de modelo: book, digitales, medidas, comp card y contacto. Next.js en Vercel.

## Diseño con Impeccable

Este repo trae la skill de diseño [Impeccable](https://github.com/pbakaus/impeccable) en `.claude/skills/impeccable`, así que Claude Code la carga en cualquier ordenador o sesión en la nube que abra este repo.

- `PRODUCT.md`: para quién es la web y qué tiene que conseguir. Impeccable lo lee antes de cada cambio.
- `DESIGN.md`: se creará cuando se elija el estilo visual.

Comandos útiles dentro de Claude Code:

```
/impeccable shape portada        planear una sección antes de programarla
/impeccable critique book        revisión de diseño con puntuación
/impeccable typeset              tipografía
/impeccable polish               repaso final antes de publicar
```

Detector sin IA:

```bash
npx impeccable detect src/
```

## Cómo actualizar la web

Todo lo que cambia a menudo está en `lib/site.ts`:

- **Book:** el orden de la lista es el orden en la web (las mejores primero). Las fotos van en `public/img/book/` en dos tamaños (`-800.webp` y `-1600.webp`).
- **Digitales:** `public/img/digitals/`.
- **Medidas:** `stats` y `measuredOn`.
- **Contacto:** `contact`.

La comp card está en `public/onai-oviedo-compcard.pdf`.

```bash
npm install
npm run dev     # http://localhost:3000
```
