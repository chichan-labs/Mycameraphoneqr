import React from 'react';
import renderer, { act } from 'react-test-renderer';
import { CameraWrapper, QrReader } from '../src/lib/camera-qr';
import { MockProvider } from '../src/lib/camera-qr/providers/MockProvider';

jest.useFakeTimers();

test('QrReader calls onRead when provider emits', () => {
  const provider = MockProvider();
  const onRead = jest.fn();

  act(() => {
    renderer.create(<QrReader provider={provider} onRead={onRead} />);
  });

  // simulate timer tick
  act(() => {
    jest.advanceTimersByTime(3100);
  });

  expect(onRead).toHaveBeenCalled();
});
