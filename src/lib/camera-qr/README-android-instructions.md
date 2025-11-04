Android (ZXing) — instrucciones para añadir decodificación sin usar paquetes npm

Para cumplir la restricción de "sin librerías externas", en Android recomendamos incluir el módulo ZXing core directamente en el proyecto nativo y exponer un método nativo que use ZXing para decodificar imágenes.

Pasos resumidos:
1. Descargar el código fuente de ZXing (core) desde https://github.com/zxing/zxing y copiar la carpeta `core/src/main/java/com/google/zxing` dentro de `android/app/src/main/java/com/google/zxing` del proyecto (o en otro paquete bajo `android/app/src/main/java/your/package/zxing`).
2. Crear un módulo nativo similar a `QRCodeModule` (Java) que:
   - Abra el selector de imágenes con ACTION_PICK.
   - Obtenga la URI de la imagen y convierta a Bitmap.
   - Pase el Bitmap al lector ZXing (com.google.zxing.BinaryBitmap + HybridBinarizer) y extraiga el texto.
   - Devuelva el resultado al JS a través de un Promise.
3. Registrar el módulo en tu paquete de React Native y reconstruir la app.

Notas:
- ZXing está bajo licencia Apache 2.0; asegúrate de revisar y cumplir con la licencia si copias código fuente.
- Si prefieres evitar copiar código, otra opción es añadir ZXing como dependencia de Gradle (pero eso técnicamente es "añadir una librería").

Si quieres, puedo añadir el esqueleto del módulo Java y un ejemplo de integración (ficheros Java) en el repo ahora, para que solo copies el código ZXing `core` en la ubicación indicada y compile.
