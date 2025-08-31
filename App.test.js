import { render, screen } from '@testing-library/react';
import App from './App';

test('renders MoodMapper title', () => {
  render(<App />);
  const titleElement = screen.getByText(/MoodMapper/i);
  expect(titleElement).toBeInTheDocument();
});
