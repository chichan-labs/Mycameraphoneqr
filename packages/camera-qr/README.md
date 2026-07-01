# @mycameraphoneqr/camera-qr

Paquete SDK mínimo para cámara y lector QR dentro de este repo. Este paquete está pensado para:

- Permitir desarrollo local y empaquetado para uso en otros proyectos.
- Exponer una API estable basada en `src/lib/camera-qr`.

Cómo construir (desde la raíz del repo):

1. Instala dependencias en la raíz si no lo has hecho:

```powershell
yarn install
```

2. Construye la librería (esto genera `packages/camera-qr/dist/camera-qr`, que es lo que este `package.json` publica vía `main`/`types`/`files`):

```powershell
yarn build:lib
```

3. En otro proyecto, puedes añadir el paquete localmente usando (desde el otro proyecto):

```powershell
yarn add file:/ruta/a/Mycameraphoneqr/packages/camera-qr
# o usar npm:
# npm install /ruta/a/Mycameraphoneqr/packages/camera-qr
```

Alternativas de desarrollo local:
- `yarn link` / `yarn unlink` para enlazar el paquete durante el desarrollo.
- Publicar en un registry privado y gestionarlo por versiones.

Notas:
- El build genera código CommonJS en `dist/` y declaraciones TypeScript `.d.ts`.
- Asegúrate de reconstruir (`yarn build:lib`) cada vez que cambies la API pública.
