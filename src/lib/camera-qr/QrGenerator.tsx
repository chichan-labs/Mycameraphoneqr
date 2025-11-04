import React from 'react';
import { View, Image, Button, TextInput, StyleSheet } from 'react-native';
import { generateQrNative } from './native';

export const QrGeneratorDemo: React.FC = () => {
  const [text, setText] = React.useState('https://example.com');
  const [uri, setUri] = React.useState<string | null>(null);

  const onGenerate = async () => {
    try {
      const dataUri = await generateQrNative(text);
      setUri(dataUri);
    } catch (e) {
      console.warn('generateQr error', e);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput value={text} onChangeText={setText} style={styles.input} />
      <Button title="Generar QR" onPress={onGenerate} />
      {uri ? <Image source={{ uri }} style={styles.qr} /> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 8 },
  input: { borderWidth: 1, borderColor: '#ccc', marginBottom: 8, padding: 8 },
  qr: { width: 200, height: 200, marginTop: 8 },
});
