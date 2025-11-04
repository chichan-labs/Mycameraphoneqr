import React from 'react';
import renderer from 'react-test-renderer';
import { CameraWrapper } from '../src/lib/camera-qr/CameraWrapper';
import { QrReader } from '../src/lib/camera-qr/QrReader';

test('CameraWrapper placeholder renders without provider', () => {
  const tree = renderer.create(<CameraWrapper />).toJSON();
  expect(tree).toBeTruthy();
});

test('QrReader placeholder renders without provider', () => {
  const tree = renderer.create(<QrReader onRead={() => {}} />).toJSON();
  expect(tree).toBeTruthy();
});
