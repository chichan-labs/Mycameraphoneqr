# Changelog

Todos los cambios notables de este proyecto se documentan en este archivo.

El formato está basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/)
y este proyecto sigue [Semantic Versioning](https://semver.org/lang/es/).

## [0.1.0] - 2026-07-01

### Added

- API pública de la librería `camera-qr`: `CameraWrapper`, `QrReader`, `MockProvider`, `QrGeneratorDemo`, `pickAndDecodeNative`, `generateQrNative`.
- Puente nativo Android (ZXing) e iOS (Vision + CoreImage) para leer QR desde imagen y generar QR.
- Paquete distribuible `packages/camera-qr` con build (`yarn build:lib`) emitiendo a `packages/camera-qr/dist`.
- Demo en `App.tsx` con flujo completo: permiso de cámara → escaneo → lectura desde imagen → generación de QR.
- Suite de tests con Jest: componentes base, provider mock, puente nativo (con y sin módulo disponible), permisos (Android/iOS) y generación de QR.
- Licencia MIT.

### Fixed

- Empaquetado de `packages/camera-qr`: el build ahora genera los artefactos dentro del propio paquete (antes `main`/`types` apuntaban a una carpeta `dist` que no existía en `packages/camera-qr`).
- Tests intermitentes causados por temporizadores reales del `MockProvider` que quedaban vivos tras terminar un test y por renders no envueltos en `act()`.
