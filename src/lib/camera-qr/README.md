# Librería camera-qr (esqueleto)

Esta carpeta contiene un esqueleto inicial para una librería interna de cámara y lector de QR. Está diseñada para ser extraída más tarde como paquete independiente.

Principios:
- Separar la lógica de proveedor (native) de la interfaz React.
- Permitir inyección de providers (p. ej. VisionCamera, ML Kit, mocked provider para tests)
- Mantener contratos (types) pequeños y estables.

Archivos principales:
- `types.ts` — tipos y contratos.
- `CameraWrapper.tsx` — componente wrapper que delega en un provider inyectado.
- `QrReader.tsx` — componente que suscribe a un provider de escaneo y emite `onRead`.

Siguientes pasos recomendados:
- Implementar providers concretos para `react-native-vision-camera` o `react-native-camera`.
- Añadir instrucciones de instalación nativa y permisos (Android/iOS).
- Añadir tests más robustos y ejemplos en `App.tsx`.
