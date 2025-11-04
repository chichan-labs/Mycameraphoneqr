Android: cómo añadir ZXing core (paso a paso)

Para que el módulo Java `QRCodeModule` funcione, necesita las clases de ZXing en el proyecto Android.
Aquí tienes pasos claros para añadir ZXing core manualmente sin usar dependencias externas (cumpliendo la restricción "sin librerías npm").

1) Obtener ZXing core
- Descarga el repo ZXing: https://github.com/zxing/zxing
- Copia la carpeta `core/src/main/java/com/google/zxing` en `android/app/src/main/java/com/google/zxing` de tu proyecto.

2) Registrar el paquete en React Native
- Abre `android/app/src/main/java/[...]/MainApplication.java` y en el método `getPackages()` añade:

  new com.mycameraphoneqr.qr.QRCodePackage(),

  Ejemplo (dentro del arreglo de paquetes):

  @Override
  protected List<ReactPackage> getPackages() {
    @SuppressWarnings("UnnecessaryLocalVariable")
    List<ReactPackage> packages = new PackageList(this).getPackages();
    // Packages that cannot be autolinked yet can be added manually here, for example:
    packages.add(new com.mycameraphoneqr.qr.QRCodePackage());
    return packages;
  }

3) Permisos
- Ya añadimos en `AndroidManifest.xml`:
  <uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />

4) Compilar
- Desde la raíz del repo:

```powershell
cd android
./gradlew assembleDebug
```

5) Notas de licencia
- ZXing core está licenciado bajo Apache 2.0. Si copias el código en tu repositorio, conserva la cabecera de licencia y cumple sus condiciones.

Si quieres, puedo intentar añadir automáticamente la carpeta `com/google/zxing` con el código fuente de ZXing core al repo, pero ten en cuenta que eso añade mucho código de terceros; necesitaría tu confirmación explícita para proceder.
