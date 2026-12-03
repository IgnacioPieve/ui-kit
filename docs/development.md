# Desarrollo

Cómo compilar el kit, publicar una versión y adoptarlo en un proyecto nuevo.

## Requisitos

- Docker.

No hace falta tener Node instalado en el host: **todo se construye dentro de
contenedores**, igual que en las apps.

Para no repetir el comando largo, conviene definirlo una vez por sesión:

```bash
D="docker run --rm --memory=1g -v $PWD:/app -w /app -e HOME=/tmp --user $(id -u):$(id -g) node:26-alpine"
```

## Puesta en marcha

```bash
$D npm install
```

## Comandos útiles

```bash
$D npm run typecheck    # tsc --noEmit — el gate del repo
$D npm run build        # tsup -> dist/ (ESM + CJS + .d.ts + styles.css)
$D npm run dev          # tsup --watch
```

## Estructura

| Ruta | Qué hay |
|---|---|
| `src/styles.css` | Tokens y estilos base. CSS plano, sin `@apply`. |
| `src/preset.ts` | Preset de Tailwind + `defineAppConfig`. |
| `src/components/ui/` | Primitivas estilo shadcn, una por archivo. |
| `src/components/*.tsx` | Compuestos. |
| `src/hooks/`, `src/lib/` | Hooks y helpers. |
| `src/labels.ts` | Textos por defecto del kit (en español). |
| `dist/` | Build commiteado. **No se edita a mano.** |

## Verificación

`npm run typecheck` y `npm test` en verde son el gate del repo. `npm test`
compila y corre `tests/*.test.mjs` (autoguardado y cliente HTTP) contra `dist/`.

Pero el build verde **no** garantiza que los estilos lleguen: si agregás un
componente que usa una clase que ninguna app escribe por su cuenta, verificá que
aparezca en el CSS compilado de la app. Con el kit empaquetado como tarball:

```bash
# 1. En el repo del kit
$D npm pack --pack-destination /tmp/pkg

# 2. En la app, contra ese tarball en vez del tag de git
npm pkg set dependencies.@pieve/ui=file:/tmp/pkg/pieve-ui-0.1.0.tgz
npm install && npm run build
grep -c "bg-popover" dist/assets/*.css
```

Ojo con el escapado al buscar variantes: Tailwind escribe
`data-[state=checked]:` como `data-\[state\=checked\]\:` en el CSS. Conviene
usar `grep -F` con la forma literal.

### Medir las apps en un teléfono

Un estilo no aplica porque el archivo lo diga. `scripts/measure-ui.mjs` abre
cada pantalla de lista de las seis apps —y la primera de detalle a la que
enlaza— a 390px, en tema claro y oscuro, y falla si la página **desborda en
horizontal** (nombrando los elementos más profundos que se salen) o si hay un
**campo de menos de 16px**, que iOS agranda y no vuelve a achicar. Deja una
captura de página completa de cada una en `shots/`.

No tiene dependencias: Node 26 trae `fetch` y `WebSocket`, y Chrome corre en
otro contenedor. Con las apps levantadas:

```bash
docker run -d --name cdp --network host --shm-size=1g \
  --entrypoint /headless-shell/headless-shell chromedp/headless-shell \
  --no-sandbox --disable-gpu --hide-scrollbars \
  --remote-debugging-address=0.0.0.0 --remote-debugging-port=9222
docker run --rm --network host -v "$PWD":/w -w /w --user "$(id -u):$(id -g)" \
  node:26-alpine node scripts/measure-ui.mjs            # o: ... groceries health
docker rm -f cdp
```

Sale con 1 si alguna pantalla falla. En una captura de página completa, un pie
`sticky` (`FormActions`) aparece pintado a mitad de página: es cómo
`captureBeyondViewport` dibuja lo fijo, no un bug de la app.

## Publicar una versión

1. Cambiar el código en `src/`.
2. `$D npm run typecheck` y `$D npm run build`.
3. Commitear **incluyendo `dist/`** — el build tiene que viajar en el mismo
   commit que el fuente, si no las apps instalan código desactualizado.
4. Tag y push:

   ```bash
   npm version patch --no-git-tag-version   # o editar package.json a mano
   git commit -am "v0.1.1"
   git tag v0.1.1 && git push --follow-tags
   ```

5. En **las seis** apps, apuntar la dependencia al tag nuevo, regenerar el
   lock y reconstruir (de a una: el host tiene 3.9 GB y ningún swap):

   ```bash
   # frontend/package.json
   "@pieve/ui": "github:IgnacioPieve/ui-kit#v0.1.1"

   cd <app>/frontend
   docker run --rm -v "$PWD:/app" -w /app -e HOME=/tmp --user "$(id -u):$(id -g)" \
     node:26-alpine npm install --package-lock-only
   cd .. && docker compose build frontend
   ```

   El lock no es opcional: el build corre `npm ci`, que instala exactamente lo
   que dice `package-lock.json` y falla si el pin y el lock no coinciden.

6. Levantar los frontends nuevos y correr `scripts/measure-ui.mjs` (ver
   [arriba](#medir-las-apps-en-un-teléfono)). Un release que cambia layout no
   está terminado hasta que pasa a 390px.

Las apps apuntan a un **tag**, nunca a `main`, para que un `npm install` no
cambie la UI sin querer.

**El mismo día, las seis.** Un release que llega a dos de seis es como no
haberlo hecho: la próxima vez que algo falle en una app sin el arreglo, la
salida barata va a ser parchearlo ahí — y así fue como cuatro arreglos que
correspondían al kit terminaron viviendo en los `index.css` de dos apps
mientras las otras tres seguían con los bugs.

## Adoptar el kit en un proyecto nuevo

1. Dependencia en `frontend/package.json`:

   ```jsonc
   "@pieve/ui": "github:IgnacioPieve/ui-kit#v0.1.0"
   ```

2. `src/main.tsx`, con el import del kit **antes** del CSS propio:

   ```ts
   import "@pieve/ui/styles.css";
   import "./index.css";
   ```

3. `tailwind.config.ts`:

   ```ts
   import { defineAppConfig } from "@pieve/ui/preset";

   export default defineAppConfig({
     content: ["./index.html", "./src/**/*.{ts,tsx}"],
   });
   ```

4. `src/index.css` solo con las directivas:

   ```css
   @tailwind base;
   @tailwind components;
   @tailwind utilities;
   ```

watchlog sirve como plantilla completa (backend, Docker, nginx, tests, docs).

## Troubleshooting

### Los componentes del kit salen sin estilos

Casi seguro el `tailwind.config.ts` de la app no usa `defineAppConfig`. Tailwind
v3 no mergea el `content` de los presets, así que armarlo a mano deja el `dist/`
del kit sin escanear y las clases nunca se generan — **con el build en verde**.
Ver [architecture.md](architecture.md#la-trampa-del-content).

### Los tokens no aplican / los colores salen raros

El orden de imports en `main.tsx` importa: `@pieve/ui/styles.css` va **antes**
que `./index.css`. Al revés, el preflight de Tailwind queda antes de los tokens.

### Una app instala una versión vieja

npm cachea los tarballs de git por ref. Si moviste un tag en vez de crear uno
nuevo, la app puede seguir con el build anterior. Siempre crear un tag nuevo;
si hay que forzar, `npm install --prefer-online` o borrar `node_modules`.

### `npm install` falla al resolver `@pieve/ui`

El repo del kit tiene que ser **público**: el build de Docker lo baja de forma
anónima y no tiene credenciales. Es seguro que lo sea — acá no hay nada
sensible, son componentes de UI.

### Pulido visual e iconos de instalación (v0.24.0)

AppShell ajusta el espacio vertical por breakpoint y reserva 44px para los
controles de navegación en dispositivos táctiles. Las tarjetas comparten radio
xl. El alto real del header sigue disponible en --app-header-height.

Un link apple-touch-icon con data-light-icon y data-dark-icon permite elegir
el PNG de instalación según prefers-color-scheme. AppShell escucha los cambios
del sistema, independientemente del tema elegido dentro de la app. Esto no
controla el icono ya instalado en iOS: su apariencia depende de SpringBoard.
Los PNG v4 de las seis apps son opacos; mantienen un mismo trazo y escala.
