import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import Contacto from './Contacto';

describe('Contacto', () => {
  it('muestra errores de validación cuando los campos son inválidos', async () => {
    const user = userEvent.setup();
    render(<Contacto />);

    const boton = screen.getByRole('button', { name: /enviar mensaje/i });

    // Nombre corto
    await user.type(screen.getByLabelText(/nombre/i), 'Ab');
    await user.click(boton);
    expect(screen.getByText(/al menos 3 caracteres/i)).toBeInTheDocument();

    // Correo inválido
    await user.clear(screen.getByLabelText(/nombre/i));
    await user.type(screen.getByLabelText(/nombre/i), 'Ana Pérez');
    await user.type(screen.getByLabelText(/correo electrónico/i), 'correo-invalido');
    await user.click(boton);
    expect(screen.getByText(/correo electrónico válido/i)).toBeInTheDocument();

    // Mensaje corto
    await user.clear(screen.getByLabelText(/correo electrónico/i));
    await user.type(screen.getByLabelText(/correo electrónico/i), 'ana@lecturas.cl');
    await user.type(screen.getByLabelText(/mensaje/i), 'Hola');
    await user.click(boton);
    expect(screen.getByText(/al menos 10 caracteres/i)).toBeInTheDocument();
  });

  it('envía el formulario correctamente y limpia los campos', async () => {
    const user = userEvent.setup();
    render(<Contacto />);

    const inputNombre = screen.getByLabelText(/nombre/i);
    const inputCorreo = screen.getByLabelText(/correo electrónico/i);
    const inputMensaje = screen.getByLabelText(/mensaje/i);

    await user.type(inputNombre, 'Ana Pérez');
    await user.type(inputCorreo, 'ana@lecturas.cl');
    await user.type(inputMensaje, 'Quisiera consultar por el horario de la biblioteca.');
    await user.click(screen.getByRole('button', { name: /enviar mensaje/i }));

    expect(screen.getByText(/mensaje enviado con éxito/i)).toBeInTheDocument();
    expect(inputNombre).toHaveValue('');
    expect(inputCorreo).toHaveValue('');
    expect(inputMensaje).toHaveValue('');
  });
});
