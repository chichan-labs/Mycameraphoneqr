import { Platform, PermissionsAndroid } from 'react-native';
import { requestCameraPermission } from '../src/lib/camera-qr/permissions';

const originalOS = Platform.OS;

afterEach(() => {
  (Platform as any).OS = originalOS;
  jest.restoreAllMocks();
});

describe('requestCameraPermission on iOS', () => {
  beforeEach(() => {
    (Platform as any).OS = 'ios';
  });

  test('resolves true without requesting a runtime permission', async () => {
    const spy = jest.spyOn(PermissionsAndroid, 'request');

    await expect(requestCameraPermission()).resolves.toBe(true);
    expect(spy).not.toHaveBeenCalled();
  });
});

describe('requestCameraPermission on Android', () => {
  beforeEach(() => {
    (Platform as any).OS = 'android';
  });

  test('resolves true when the user grants the permission', async () => {
    jest
      .spyOn(PermissionsAndroid, 'request')
      .mockResolvedValueOnce(PermissionsAndroid.RESULTS.GRANTED);

    await expect(requestCameraPermission()).resolves.toBe(true);
  });

  test('resolves false when the user denies the permission', async () => {
    jest
      .spyOn(PermissionsAndroid, 'request')
      .mockResolvedValueOnce(PermissionsAndroid.RESULTS.DENIED);

    await expect(requestCameraPermission()).resolves.toBe(false);
  });

  test('resolves false when the permission request throws', async () => {
    jest
      .spyOn(PermissionsAndroid, 'request')
      .mockRejectedValueOnce(new Error('boom'));
    jest.spyOn(console, 'warn').mockImplementation(() => {});

    await expect(requestCameraPermission()).resolves.toBe(false);
  });
});
