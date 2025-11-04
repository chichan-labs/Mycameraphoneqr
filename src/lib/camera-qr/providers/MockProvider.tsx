import React, { useEffect } from 'react';
import { View, Text } from 'react-native';
import { QrScannerProvider, QrResult } from '../types';

export const MockProvider = (): QrScannerProvider => {
  let subscribers: Array<(r: QrResult) => void> = [];
  let timer: any = null;

  const start = async () => {
    // simulate periodic QR detections
    timer = setInterval(() => {
      const result: QrResult = { data: `mock-${Date.now()}` };
      subscribers.forEach(s => s(result));
    }, 3000);
  };

  const stop = async () => {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  };

  const subscribe = (cb: (r: QrResult) => void) => {
    subscribers.push(cb);
    return () => {
      subscribers = subscribers.filter(s => s !== cb);
    };
  };

  const render = ({ style }: { style?: any }) => (
    <View style={style}>
      <Text>Mock camera provider (no camera, mock events)</Text>
    </View>
  );

  return { start, stop, subscribe, render };
};
