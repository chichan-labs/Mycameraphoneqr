import { Platform, PermissionsAndroid, Alert } from 'react-native';

export async function requestCameraPermission(): Promise<boolean> {
    if (Platform.OS === 'android') {
        try {
            const granted = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.CAMERA,
                {
                    title: 'Permiso de cámara',
                    message: 'La aplicación necesita acceso a la cámara para escanear códigos QR.',
                    buttonPositive: 'Permitir',
                    buttonNegative: 'No permitir',
                }
            );
            return granted === PermissionsAndroid.RESULTS.GRANTED;
        } catch (err) {
            console.warn('requestCameraPermission error', err);
            return false;
        }
    }

    // iOS: la clave NSCameraUsageDescription debe estar en Info.plist (la añadimos).
    // Muchas librerías nativas pedirán el permiso automáticamente al abrir la cámara.
    return true;
}
