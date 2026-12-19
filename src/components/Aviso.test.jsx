import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Aviso from './Aviso';

describe('Aviso', () => {
  it('no renderiza nada si no hay mensaje', () => {
    const { container } = render(<Aviso mensaje="" />);
    expect(container.firstChild).toBeNull();
  });

  it('renderiza aviso informativo y de error', () => {
    const { rerender } = render(<Aviso tipo="info" mensaje="Mensaje informativo" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Mensaje informativo');

    rerender(<Aviso tipo="error" mensaje="Ocurrió un error" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Ocurrió un error');
  });
});
