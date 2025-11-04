import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { CameraProviderProps } from './types';

export const CameraWrapper: React.FC<
  CameraProviderProps & { provider?: any }
> = ({ provider, facing = 'back', style }) => {
  // Si se inyecta un provider nativo, delegamos el render
  if (provider && typeof provider.render === 'function') {
    return provider.render({ facing, style });
  }

  return (
    <View style={[styles.container, style]}>
      <Text>Camera placeholder (provider not injected)</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
