import { pickAndDecodeNative, generateQrNative } from '../src/lib/camera-qr/native';

test('pickAndDecodeNative rejects when the native module is not available', async () => {
  await expect(pickAndDecodeNative()).rejects.toThrow(
    'Native QRCodeModule.pickAndDecode not available on this platform',
  );
});

test('generateQrNative rejects when the native module is not available', async () => {
  await expect(generateQrNative('https://example.com')).rejects.toThrow(
    'Native QRCodeModule.generateQr not available on this platform',
  );
});
