import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Todo App title', () => {
  render(<App />);
  const titleElement = screen.getByText(/Todo App/i);
  expect(titleElement).toBeInTheDocument();
});
