/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';

test('renders correctly', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer;
  await ReactTestRenderer.act(async () => {
    tree = ReactTestRenderer.create(<App />);
  });

  // Unmount so the mock provider's interval (started by QrReader) is
  // cleared; otherwise it keeps firing with real timers after the test
  // file's environment is torn down and crashes unrelated test files.
  ReactTestRenderer.act(() => {
    tree.unmount();
  });
});
