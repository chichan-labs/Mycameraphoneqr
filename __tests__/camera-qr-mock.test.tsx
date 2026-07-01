import React from 'react';
import renderer, { act } from 'react-test-renderer';
import { QrReader } from '../src/lib/camera-qr';
import { MockProvider } from '../src/lib/camera-qr/providers/MockProvider';

beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  jest.useRealTimers();
});

test('QrReader calls onRead when provider emits', () => {
  const provider = MockProvider();
  const onRead = jest.fn();

  let tree: renderer.ReactTestRenderer;
  act(() => {
    tree = renderer.create(<QrReader provider={provider} onRead={onRead} />);
  });

  // simulate timer tick
  act(() => {
    jest.advanceTimersByTime(3100);
  });

  expect(onRead).toHaveBeenCalled();

  // Unmount so the provider's interval is cleared via QrReader's cleanup.
  act(() => {
    tree.unmount();
  });
});

test('QrReader stops the provider and clears the interval on unmount', () => {
  const provider = MockProvider();
  const onRead = jest.fn();

  let tree: renderer.ReactTestRenderer;
  act(() => {
    tree = renderer.create(<QrReader provider={provider} onRead={onRead} />);
  });

  act(() => {
    tree.unmount();
  });

  onRead.mockClear();
  act(() => {
    jest.advanceTimersByTime(10000);
  });

  expect(onRead).not.toHaveBeenCalled();
});
