import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the CiviLink sign-in page', () => {
  render(<App />);
  expect(
    screen.getByRole('heading', { name: /sign in to civilink/i })
  ).toBeInTheDocument();
});
