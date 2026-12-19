import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('App', () => {
  it('renderiza la página de inicio sin requerir login', () => {
    window.history.pushState({}, '', '/');
    render(<App />);
    expect(screen.getByText('Bienvenidos a Lecturas para Todos')).toBeInTheDocument();
    expect(screen.getByText('Catálogo de Libros')).toBeInTheDocument();
    expect(screen.getByText('Usuarios y Préstamos')).toBeInTheDocument();
  });

  it('muestra la página 404 para rutas desconocidas', () => {
    window.history.pushState({}, '', '/ruta-inexistente');
    render(<App />);
    expect(screen.getByText('404')).toBeInTheDocument();
    expect(screen.getByText('Volver al Inicio')).toBeInTheDocument();
  });
});
