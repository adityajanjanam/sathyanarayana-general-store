import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  localStorage.clear();
  document.documentElement.dataset.theme = 'light';
});

test('renders store heading', () => {
  render(<App />);
  const headingElement = screen.getByRole('heading', { level: 1, name: /Sathyanarayana General Store/i });
  expect(headingElement).toBeInTheDocument();
});

test('toggles language when switch is clicked', () => {
  render(<App />);
  const languageToggle = screen.getByRole('button', { name: /తెలుగు|English/i });
  fireEvent.click(languageToggle);
  expect(screen.getByRole('heading', { level: 1, name: /సత్యనారాయణ జనరల్ స్టోర్/i })).toBeInTheDocument();
});

test('renders primary contact links', () => {
  render(<App />);
  expect(screen.getAllByRole('link', { name: /Call Now/i }).length).toBeGreaterThan(0);
  expect(screen.getByRole('link', { name: /Open Google Reviews/i })).toBeInTheDocument();
});

test('toggles between light and dark themes', async () => {
  render(<App />);

  const themeToggle = screen.getByRole('button', { name: /toggle theme/i });

  await waitFor(() => {
    expect(document.documentElement.dataset.theme).toBe('light');
  });

  fireEvent.click(themeToggle);

  await waitFor(() => {
    expect(document.documentElement.dataset.theme).toBe('dark');
  });

  fireEvent.click(themeToggle);

  await waitFor(() => {
    expect(document.documentElement.dataset.theme).toBe('light');
  });
});
