import { NativeModules } from 'react-native';

// Native modules are looked up once, at import time, inside `native.ts`
// (`const { QRCodeModule } = NativeModules as any;`), so the mock has to be
// installed on the already-mocked `NativeModules` object before that module
// is required.
(NativeModules as any).QRCodeModule = {
  pickAndDecode: jest.fn(),
  generateQr: jest.fn(),
};

const {
  pickAndDecodeNative,
  generateQrNative,
}: typeof import('../src/lib/camera-qr/native') = require('../src/lib/camera-qr/native');

const mockModule = (NativeModules as any).QRCodeModule as {
  pickAndDecode: jest.Mock;
  generateQr: jest.Mock;
};

afterEach(() => {
  jest.clearAllMocks();
});

test('pickAndDecodeNative resolves with the native module result', async () => {
  mockModule.pickAndDecode.mockResolvedValueOnce({ data: 'https://example.com' });

  const result = await pickAndDecodeNative();

  expect(result).toEqual({ data: 'https://example.com' });
  expect(mockModule.pickAndDecode).toHaveBeenCalledTimes(1);
});

test('pickAndDecodeNative resolves null when no QR is found in the image', async () => {
  mockModule.pickAndDecode.mockResolvedValueOnce(null);

  await expect(pickAndDecodeNative()).resolves.toBeNull();
});

test('generateQrNative resolves with the generated data URI', async () => {
  mockModule.generateQr.mockResolvedValueOnce('data:image/png;base64,xxx');

  const uri = await generateQrNative('https://example.com');

  expect(uri).toBe('data:image/png;base64,xxx');
  expect(mockModule.generateQr).toHaveBeenCalledWith('https://example.com');
});

test('generateQrNative propagates errors thrown by the native module', async () => {
  mockModule.generateQr.mockRejectedValueOnce(new Error('native failure'));

  await expect(generateQrNative('x')).rejects.toThrow('native failure');
});
