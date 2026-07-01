import React from 'react';
import renderer, { act } from 'react-test-renderer';
import { CameraWrapper } from '../src/lib/camera-qr/CameraWrapper';
import { QrReader } from '../src/lib/camera-qr/QrReader';

test('CameraWrapper placeholder renders without provider', () => {
  let tree: renderer.ReactTestRenderer;
  act(() => {
    tree = renderer.create(<CameraWrapper />);
  });
  expect(tree!.toJSON()).toBeTruthy();

  act(() => {
    tree.unmount();
  });
});

test('QrReader placeholder renders without provider', () => {
  let tree: renderer.ReactTestRenderer;
  act(() => {
    tree = renderer.create(<QrReader onRead={() => {}} />);
  });
  expect(tree!.toJSON()).toBeTruthy();

  act(() => {
    tree.unmount();
  });
});
