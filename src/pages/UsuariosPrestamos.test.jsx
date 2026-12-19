import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import { http, HttpResponse } from 'msw';
import { server } from '../test/server';
import UsuariosPrestamos from './UsuariosPrestamos';

describe('UsuariosPrestamos', () => {
  it('carga los usuarios y sus préstamos vía GraphQL y permite buscar por nombre', async () => {
    const user = userEvent.setup();
    render(<UsuariosPrestamos />);

    expect(screen.getByText('Cargando usuarios y préstamos...')).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText('Sofía Martínez')).toBeInTheDocument();
      expect(screen.getByText('Mateo Rojas')).toBeInTheDocument();
    });

    const inputBuscar = screen.getByLabelText('Buscar usuario por nombre');
    await user.type(inputBuscar, 'Mateo');

    expect(screen.getByText('Mateo Rojas')).toBeInTheDocument();
    expect(screen.queryByText('Sofía Martínez')).not.toBeInTheDocument();
  });

  it('muestra un aviso de error si falla la consulta de usuarios', async () => {
    server.use(http.post('/graphql', () => new HttpResponse(null, { status: 500 })));
    render(<UsuariosPrestamos />);

    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudieron cargar los usuarios y préstamos');
  });
});