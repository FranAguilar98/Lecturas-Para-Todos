import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import TarjetaLibro from './TarjetaLibro';

describe('TarjetaLibro', () => {
  it('muestra detalles del libro, copias y usuarios con préstamo', () => {
    const libro = {
      id: 1,
      titulo: 'Orgullo y prejuicio',
      autor: 'Jane Austen',
      isbn: '978-0141439518',
      genero: 'Romance',
      img: '/img/orgullo-prejuicio.jpg',
      copiasDisponibles: 3,
      copiasPrestadas: 2,
      usuariosPrestamo: [
        { id: 1, nombre: 'Sofía Martínez', fechaPrestamo: '2026-12-01', fechaDevolucion: '2026-12-15' }
      ]
    };

    render(<TarjetaLibro libro={libro} />);

    expect(screen.getByText('Orgullo y prejuicio')).toBeInTheDocument();
    expect(screen.getByText(/Jane Austen/)).toBeInTheDocument();
    expect(screen.getByText(/978-0141439518/)).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByText('Sofía Martínez')).toBeInTheDocument();
  });

  it('muestra mensaje cuando no hay copias prestadas', () => {
    const libro = {
      id: 12,
      titulo: 'Las crónicas de Narnia',
      autor: 'C. S. Lewis',
      isbn: '978-0066238500',
      genero: 'Fantasía',
      copiasDisponibles: 3,
      copiasPrestadas: 0,
      usuariosPrestamo: []
    };

    render(<TarjetaLibro libro={libro} />);
    expect(screen.getByText('Sin copias prestadas actualmente.')).toBeInTheDocument();
  });
});
