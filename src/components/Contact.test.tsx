import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, afterEach, vi } from 'vitest';
import Contact from './Contact';

describe('Contact', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it('renders the contact email as a working mailto link', () => {
    render(<Contact />);
    const link = screen.getByRole('link', { name: /leonardobarbosadecastro@gmail\.com/i });
    expect(link).toHaveAttribute('href', 'mailto:leonardobarbosadecastro@gmail.com');
  });

  it('shows an error and does not call fetch when VITE_FORMSPREE_ID is missing', async () => {
    vi.stubEnv('VITE_FORMSPREE_ID', '');
    const fetchSpy = vi.fn();
    vi.stubGlobal('fetch', fetchSpy);

    render(<Contact />);
    fireEvent.change(screen.getByPlaceholderText('Seu nome'), { target: { value: 'Teste' } });
    fireEvent.change(screen.getByPlaceholderText('seu@email.com'), {
      target: { value: 'teste@example.com' },
    });
    fireEvent.change(screen.getByPlaceholderText('Sua mensagem'), {
      target: { value: 'Mensagem de teste' },
    });
    fireEvent.click(screen.getByRole('button', { name: /enviar mensagem/i }));

    await waitFor(() => {
      expect(screen.getByText(/ocorreu um erro/i)).toBeInTheDocument();
    });
    expect(fetchSpy).not.toHaveBeenCalled();
  });
});
