import React, { useEffect, useRef } from 'react';
import { View, Text } from 'react-native';
import { OnQrRead, QrScannerProvider } from './types';

export const QrReader: React.FC<{
  provider?: QrScannerProvider;
  onRead: OnQrRead;
}> = ({ provider, onRead }) => {
  const subRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (!provider) return;
    provider.start?.();
    subRef.current = provider.subscribe ? provider.subscribe(onRead) : null;
    return () => {
      subRef.current?.();
      provider.stop?.();
    };
  }, [provider, onRead]);

  if (!provider) {
    return (
      <View style={{ padding: 16 }}>
        <Text>QR scanner placeholder (provider not injected)</Text>
      </View>
    );
  }

  // If provider renders its own UI, we don't render anything here.
  return <View />;
};
