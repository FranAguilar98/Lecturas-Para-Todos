import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import { http, HttpResponse } from 'msw';
import { server } from '../test/server';
import CatalogoLibros from './CatalogoLibros';

describe('CatalogoLibros', () => {
  it('carga los libros desde la API REST y permite filtrar por género', async () => {
    const user = userEvent.setup();
    render(<CatalogoLibros />);

    expect(screen.getByText('Cargando catálogo de libros...')).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText('Orgullo y prejuicio')).toBeInTheDocument();
    });

    const botonFantasía = screen.getByRole('button', { name: 'Fantasía' });
    await user.click(botonFantasía);

    await waitFor(() => {
      expect(screen.getByText('El Hobbit')).toBeInTheDocument();
      expect(screen.queryByText('Orgullo y prejuicio')).not.toBeInTheDocument();
    });
  });

  it('muestra un aviso de error si falla la carga de libros', async () => {
    server.use(http.get('/api/libros', () => new HttpResponse(null, { status: 500 })));
    render(<CatalogoLibros />);

    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudo cargar el catálogo de libros');
  });
});