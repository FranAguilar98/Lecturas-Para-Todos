import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import TarjetaUsuario from './TarjetaUsuario';

describe('TarjetaUsuario', () => {
  it('muestra el usuario y sus libros prestados con fechas', () => {
    const usuario = {
      id: 1,
      nombre: 'Sofía Martínez',
      correo: 'sofia.martinez@lecturas.cl',
      prestamos: [
        {
          id: 101,
          libroId: 1,
          titulo: 'Cien años de soledad',
          autor: 'Gabriel García Márquez',
          isbn: '978-0307474728',
          fechaPrestamo: '2026-12-01',
          fechaDevolucion: '2026-12-15'
        }
      ]
    };

    render(<TarjetaUsuario usuario={usuario} />);

    expect(screen.getByText('Sofía Martínez')).toBeInTheDocument();
    expect(screen.getByText('1 libro')).toBeInTheDocument();
    expect(screen.getByText('Cien años de soledad')).toBeInTheDocument();
    expect(screen.getByText('2026-12-01')).toBeInTheDocument();
    expect(screen.getByText('2026-12-15')).toBeInTheDocument();
  });

  it('muestra mensaje cuando el usuario no tiene préstamos', () => {
    const usuario = {
      id: 2,
      nombre: 'Mateo Rojas',
      correo: 'mateo@lecturas.cl',
      prestamos: []
    };

    render(<TarjetaUsuario usuario={usuario} />);
    expect(screen.getByText('0 libros')).toBeInTheDocument();
    expect(screen.getByText('Este usuario no tiene préstamos activos.')).toBeInTheDocument();
  });
});
