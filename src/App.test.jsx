import React from 'react';
import { render, screen } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import App from './App';

// jsdom has no Geolocation API; this fake never answers, like a user who has
// not yet replied to the browser's location prompt.
const pendingGeolocation = { getCurrentPosition: () => {} };

afterEach(() => vi.unstubAllGlobals());

test('asks for the location while the browser has not answered', () => {
  vi.stubGlobal('navigator', { geolocation: pendingGeolocation });
  render(<App />);
  expect(screen.getByText('Please, accept allow location')).toBeTruthy();
});
