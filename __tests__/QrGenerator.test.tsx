import React from 'react';
import renderer, { act } from 'react-test-renderer';
import { QrGeneratorDemo } from '../src/lib/camera-qr/QrGenerator';
import * as native from '../src/lib/camera-qr/native';

afterEach(() => {
  jest.restoreAllMocks();
});

function findByType(root: renderer.ReactTestInstance, type: any) {
  return root.findAllByType(type);
}

test('generates a QR and renders it as an image', async () => {
  jest
    .spyOn(native, 'generateQrNative')
    .mockResolvedValueOnce('data:image/png;base64,xxx');

  let tree: renderer.ReactTestRenderer;
  act(() => {
    tree = renderer.create(<QrGeneratorDemo />);
  });

  expect(findByType(tree!.root, 'Image')).toHaveLength(0);

  const button = tree!.root.findByProps({ title: 'Generar QR' });
  await act(async () => {
    button.props.onPress();
  });

  const images = findByType(tree!.root, 'Image');
  expect(images).toHaveLength(1);
  expect(images[0].props.source).toEqual({ uri: 'data:image/png;base64,xxx' });

  act(() => {
    tree.unmount();
  });
});

test('does not render an image and warns when native generation fails', async () => {
  jest.spyOn(native, 'generateQrNative').mockRejectedValueOnce(new Error('boom'));
  const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});

  let tree: renderer.ReactTestRenderer;
  act(() => {
    tree = renderer.create(<QrGeneratorDemo />);
  });

  const button = tree!.root.findByProps({ title: 'Generar QR' });
  await act(async () => {
    button.props.onPress();
  });

  expect(findByType(tree!.root, 'Image')).toHaveLength(0);
  expect(warnSpy).toHaveBeenCalledWith('generateQr error', expect.any(Error));

  act(() => {
    tree.unmount();
  });
});
