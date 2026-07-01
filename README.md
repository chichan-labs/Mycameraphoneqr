# camera-qr

Librería de React Native para **escanear y generar códigos QR con la cámara del teléfono**, con puente nativo propio (sin dependencias JS de terceros para la lectura/generación) en Android (ZXing) e iOS (Vision + CoreImage).

Este repositorio contiene:

- `src/lib/camera-qr` — el código fuente de la librería (componentes React + puente nativo).
- `packages/camera-qr` — el paquete distribuible que empaqueta el build de la librería (`main`/`types` apuntan a `dist/camera-qr`, generado con `yarn build:lib`).
- `App.tsx` + `android/` + `ios/` — una app React Native de demostración que consume la librería en local.

## Propuesta de valor

- **Sin dependencias de cámara/QR de terceros en JS**: la decodificación y generación de QR corren en módulos nativos (ZXing en Android, Vision/CoreImage en iOS), expuestos a JS mediante una API mínima.
- **API basada en providers**: `CameraWrapper` y `QrReader` no saben nada de una cámara concreta — reciben un `QrScannerProvider` inyectado (por ejemplo el `MockProvider` incluido para tests/demos, o un provider real que uses en tu app).
- **Contratos pequeños y estables** (`types.ts`), pensados para poder cambiar de proveedor de cámara sin romper la API pública.

## Casos de uso

- Escanear un QR en vivo con la cámara (vía un provider de cámara que implementes o integres).
- Leer un QR desde una imagen ya existente en el dispositivo (`pickAndDecodeNative`).
- Generar un QR a partir de texto y mostrarlo como imagen (`generateQrNative`).

## Instalación rápida (demo local del repo)

```powershell
yarn install
yarn build:lib
```

Luego, para correr la app de demo:

```powershell
yarn android
# o
yarn ios
```

Ver detalle de la app de ejemplo más abajo en [Demo incluida](#demo-incluida).

### Consumir el paquete desde otro proyecto

El paquete publicable vive en `packages/camera-qr` y hoy está pensado para consumo local (`private: true`, aún no publicado a un registry):

```powershell
yarn add file:/ruta/a/mycameraphoneqr/packages/camera-qr
```

Requiere `react` y `react-native` como peer dependencies del proyecto consumidor. Ver [`packages/camera-qr/README.md`](packages/camera-qr/README.md) para más detalle de build y distribución.

## Ejemplo rápido

```tsx
import {
  CameraWrapper,
  QrReader,
  MockProvider,
  pickAndDecodeNative,
  generateQrNative,
} from '@mycameraphoneqr/camera-qr';

const provider = MockProvider(); // sustituye por tu provider real de cámara

<CameraWrapper provider={provider} style={{ height: 200 }} />
<QrReader provider={provider} onRead={(result) => console.log(result.data)} />

// Leer un QR desde una imagen del dispositivo
const fromImage = await pickAndDecodeNative();

// Generar un QR como data URI
const qrImageUri = await generateQrNative('https://example.com');
```

## Compatibilidad por plataforma

| Capacidad | Android | iOS |
|---|---|---|
| Leer QR desde imagen (`pickAndDecodeNative`) | ✅ vía `QRCodeModule` + ZXing core | ✅ vía `QRCodeModule` + `Vision` |
| Generar QR (`generateQrNative`) | ✅ vía ZXing core | ✅ vía `CoreImage` |
| Escaneo en vivo (`CameraWrapper` / `QrReader`) | Requiere inyectar un provider de cámara propio; el repo solo trae `MockProvider` para pruebas/demo | Igual que Android |
| Permiso de cámara | Se solicita en runtime (`PermissionsAndroid.CAMERA`) | Se resuelve vía `NSCameraUsageDescription` en `Info.plist`; muchas librerías nativas de cámara lo piden automáticamente |

Notas nativas:
- Android necesita el código de ZXing core copiado en el proyecto (ver [`src/lib/camera-qr/README-android-zxing-setup.md`](src/lib/camera-qr/README-android-zxing-setup.md)) y el paquete registrado en `MainApplication`.
- El permiso de lectura de almacenamiento en Android (`READ_EXTERNAL_STORAGE`) es necesario para `pickAndDecodeNative`.

## Limitaciones conocidas

- No incluye un provider de cámara en vivo real (VisionCamera, CameraX, etc.); `MockProvider` solo simula detecciones cada 3s para pruebas y demo.
- El paquete de `packages/camera-qr` es `private` y no está publicado a ningún registry — el consumo desde otro proyecto es vía `file:` o `yarn link`.
- No hay versión semántica con historial de cambios todavía (`0.0.1` para todo el repo).
- Tests actuales cubren render básico y el flujo mock; faltan pruebas de errores del puente nativo, edge cases de permisos y generación de QR (ver `__tests__`).

## Demo incluida

`App.tsx` muestra el flujo completo de la librería:

1. **Pedir permiso de cámara** al iniciar.
2. **Escanear** con `CameraWrapper` + `QrReader` (usando `MockProvider` como ejemplo de provider inyectado).
3. **Leer un QR desde una imagen** existente en el dispositivo, vía el puente nativo.
4. **Generar un QR** a partir de un texto y mostrarlo en pantalla.

## Estado del proyecto

Ver [`ESTADO-PROYECTO.md`](ESTADO-PROYECTO.md) para el diagnóstico completo (empaquetado, documentación, tests, roadmap de prioridades) y [`CHANGELOG.md`](CHANGELOG.md) para el historial de versiones.

## Licencia

[MIT](LICENSE)

## Scripts disponibles

```powershell
yarn start        # Metro dev server
yarn android       # correr la app de demo en Android
yarn ios           # correr la app de demo en iOS
yarn test          # tests con Jest
yarn build:lib     # compilar src/lib/camera-qr a packages/camera-qr/dist
yarn lint          # eslint
```
