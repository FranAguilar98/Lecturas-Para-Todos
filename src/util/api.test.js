import { describe, it, expect } from 'vitest';
import { http, HttpResponse } from 'msw';
import { server } from '../test/server';
import {
  obtenerGeneros,
  obtenerLibrosPorGenero,
  obtenerUsuariosConPrestamos
} from './api';

describe('api.js', () => {
  it('obtenerGeneros retorna la lista de géneros vía REST', async () => {
    const generos = await obtenerGeneros();
    expect(Array.isArray(generos)).toBe(true);
    expect(generos).toContain('Romance');
  });

  it('obtenerLibrosPorGenero retorna máximo 10 libros y filtra por género', async () => {
    const todos = await obtenerLibrosPorGenero('Todos');
    expect(todos.length).toBeLessThanOrEqual(10);

    const romance = await obtenerLibrosPorGenero('Romance');
    expect(romance.every((l) => l.genero === 'Romance')).toBe(true);
  });

  it('obtenerUsuariosConPrestamos retorna usuarios con sus préstamos vía GraphQL', async () => {
    const usuarios = await obtenerUsuariosConPrestamos();
    expect(Array.isArray(usuarios)).toBe(true);
    expect(usuarios.length).toBeGreaterThan(0);
    expect(usuarios[0]).toHaveProperty('prestamos');
  });

  it('lanza errores cuando las respuestas REST o GraphQL fallan', async () => {
    server.use(
      http.get('/api/generos', () => new HttpResponse(null, { status: 500 })),
      http.get('/api/libros', () => new HttpResponse(null, { status: 500 })),
      http.post('/graphql', () => new HttpResponse(null, { status: 500 }))
    );

    await expect(obtenerGeneros()).rejects.toThrow('No se pudieron cargar los géneros literarios');
    await expect(obtenerLibrosPorGenero('Ficción')).rejects.toThrow('No se pudo cargar el catálogo de libros');
    await expect(obtenerUsuariosConPrestamos()).rejects.toThrow('No se pudieron cargar los usuarios y préstamos');

    server.use(
      http.post('/graphql', () => HttpResponse.json({ errors: [{ message: 'Error GraphQL' }] }))
    );
    await expect(obtenerUsuariosConPrestamos()).rejects.toThrow('Error GraphQL');
  });

  it('usa "Todos" por defecto y un mensaje de respaldo en errores GraphQL sin mensaje', async () => {
    const libros = await obtenerLibrosPorGenero();
    expect(libros.length).toBeGreaterThan(0);

    server.use(http.post('/graphql', () => HttpResponse.json({ errors: [] })));
    await expect(obtenerUsuariosConPrestamos()).rejects.toThrow('Error en consulta GraphQL');
  });
});