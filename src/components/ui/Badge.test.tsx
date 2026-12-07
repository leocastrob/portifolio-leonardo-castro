import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Badge from './Badge';

describe('Badge', () => {
  it('renders its label', () => {
    render(<Badge>TypeScript</Badge>);
    expect(screen.getByText('TypeScript')).toBeInTheDocument();
  });

  it('applies the port variant styling', () => {
    render(<Badge variant="port">Node.js</Badge>);
    expect(screen.getByText('Node.js')).toHaveClass('text-port-strong');
  });
});
