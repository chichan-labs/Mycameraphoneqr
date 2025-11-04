/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, { useCallback, useMemo } from 'react';
import { StatusBar, StyleSheet, View, Text, Alert, Button } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  CameraWrapper,
  QrReader,
  MockProvider,
  OnQrRead,
} from './src/lib/camera-qr';
import { requestCameraPermission } from './src/lib/camera-qr/permissions';
import { pickAndDecodeNative, QrGeneratorDemo } from './src/lib/camera-qr';

function App() {
  const provider = useMemo(() => MockProvider(), []);

  const [hasCameraPermission, setHasCameraPermission] = React.useState<
    boolean | null
  >(null);

  const onRead = useCallback<OnQrRead>(r => {
    console.log('QR read:', r.data);
  }, []);

  React.useEffect(() => {
    (async () => {
      const granted = await requestCameraPermission();
      setHasCameraPermission(granted);
      if (!granted) {
        Alert.alert(
          'Permiso denegado',
          'No se puede usar la cámara sin permiso.',
        );
      }
    })();
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={'dark-content'} />
      <View style={styles.container}>
        <Text style={{ padding: 8 }}>Demo cámara / QR (mock)</Text>
        {hasCameraPermission === null ? (
          <Text style={{ padding: 8 }}>Comprobando permisos...</Text>
        ) : hasCameraPermission === false ? (
          <Text style={{ padding: 8, color: 'red' }}>
            Permiso de cámara denegado.
          </Text>
        ) : (
          <>
            <CameraWrapper
              provider={provider}
              style={{ height: 200, backgroundColor: '#eee' }}
            />
            <QrReader provider={provider} onRead={onRead} />
            <Button
              title="Seleccionar imagen y leer QR"
              onPress={async () => {
                try {
                  const res = await pickAndDecodeNative();
                  if (res && res.data) {
                    Alert.alert('QR leído', res.data);
                  } else {
                    Alert.alert('No se encontró QR');
                  }
                } catch (e) {
                  console.warn(e);
                  Alert.alert('Error', 'No fue posible leer la imagen');
                }
              }}
            />
            <QrGeneratorDemo />
          </>
        )}
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 32,
  },
});

export default App;
