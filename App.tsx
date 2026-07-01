/**
 * Demo de la librería camera-qr: pide permiso de cámara, escanea con un
 * provider inyectado, lee un QR desde una imagen y genera un QR.
 *
 * @format
 */

import React, { useCallback, useMemo } from 'react';
import {
  StatusBar,
  StyleSheet,
  ScrollView,
  View,
  Text,
  Alert,
  Button,
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  CameraWrapper,
  QrReader,
  MockProvider,
  OnQrRead,
  QrGeneratorDemo,
  pickAndDecodeNative,
} from './src/lib/camera-qr';
import { requestCameraPermission } from './src/lib/camera-qr/permissions';

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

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

  const onPickImage = useCallback(async () => {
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
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={'dark-content'} />
      <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 32 }}>
        <Text style={styles.title}>Demo: camera-qr</Text>

        {hasCameraPermission === null ? (
          <Text style={styles.info}>Comprobando permiso de cámara...</Text>
        ) : hasCameraPermission === false ? (
          <Text style={styles.error}>
            Permiso de cámara denegado. El escaneo en vivo no estará
            disponible, pero puedes leer una imagen o generar un QR.
          </Text>
        ) : null}

        <Section title="1. Escanear con la cámara (provider mock)">
          <CameraWrapper
            provider={provider}
            style={{ height: 200, backgroundColor: '#eee' }}
          />
          <QrReader provider={provider} onRead={onRead} />
        </Section>

        <Section title="2. Leer un QR desde una imagen">
          <Button
            title="Seleccionar imagen y leer QR"
            onPress={onPickImage}
          />
        </Section>

        <Section title="3. Generar un QR">
          <QrGeneratorDemo />
        </Section>
      </ScrollView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 32,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 12,
  },
  info: {
    padding: 8,
  },
  error: {
    padding: 8,
    color: 'red',
  },
  section: {
    marginTop: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
});

export default App;
