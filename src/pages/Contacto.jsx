import { useState } from 'react';
import Aviso from '../components/Aviso';

function Contacto() {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');
  const [enviado, setEnviado] = useState(false);

  const manejarEnvio = (e) => {
    e.preventDefault();
    setError('');
    setEnviado(false);

    if (nombre.trim().length < 3) {
      setError('El nombre debe tener al menos 3 caracteres.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.trim())) {
      setError('Ingresa un correo electrónico válido.');
      return;
    }

    if (mensaje.trim().length < 10) {
      setError('El mensaje debe tener al menos 10 caracteres.');
      return;
    }

    setEnviado(true);
    setNombre('');
    setCorreo('');
    setMensaje('');
  };

  return (
    <section className="tw:max-w-4xl tw:mx-auto tw:px-4 tw:py-8">
      <div className="tw:mb-8">
        <h1 className="tw:text-3xl tw:font-bold tw:text-rosa-profundo tw:mb-2">
          Contáctanos
        </h1>
        <p className="tw:text-gray-700">
          ¿Tienes dudas sobre préstamos, horarios o disponibilidad de libros? Escríbenos y te responderemos a la brevedad.
        </p>
      </div>

      <div className="tw:grid tw:grid-cols-1 md:tw:grid-cols-2 tw:gap-8">
        <div className="tw:bg-white tw:rounded-xl tw:shadow-sm tw:p-6 tw:border tw:border-rosa-pastel">
          <h2 className="tw:text-xl tw:font-semibold tw:text-rosa-profundo tw:mb-4">
            Información de la Biblioteca
          </h2>
          <ul className="tw:space-y-3 tw:text-gray-700 tw:text-sm">
            <li>
              <strong className="tw:text-rosa-profundo">Dirección:</strong> Av. Lectura 123, Santiago
            </li>
            <li>
              <strong className="tw:text-rosa-profundo">Correo:</strong> contacto@lecturasparatodos.cl
            </li>
            <li>
              <strong className="tw:text-rosa-profundo">Teléfono:</strong> +56 2 2345 6789
            </li>
            <li>
              <strong className="tw:text-rosa-profundo">Horario:</strong> Lunes a Viernes de 09:00 a 19:00 hrs
            </li>
          </ul>
        </div>

        <form
          onSubmit={manejarEnvio}
          noValidate
          className="tw:bg-white tw:rounded-xl tw:shadow-sm tw:p-6 tw:border tw:border-rosa-pastel tw:space-y-4"
        >
          <h2 className="tw:text-xl tw:font-semibold tw:text-rosa-profundo">
            Envíanos un mensaje
          </h2>

          {error && <Aviso tipo="error" mensaje={error} />}
          {enviado && (
            <Aviso
              tipo="exito"
              mensaje="¡Mensaje enviado con éxito! Te responderemos pronto."
            />
          )}

          <div>
            <label htmlFor="nombre" className="tw:block tw:text-sm tw:font-medium tw:text-gray-700 tw:mb-1">
              Nombre
            </label>
            <input
              id="nombre"
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Tu nombre completo"
              className="tw:w-full tw:px-3 tw:py-2 tw:border tw:border-rosa-pastel tw:rounded-lg focus:tw:outline-none focus:tw:ring-2 focus:tw:ring-rosa-profundo"
            />
          </div>

          <div>
            <label htmlFor="correo" className="tw:block tw:text-sm tw:font-medium tw:text-gray-700 tw:mb-1">
              Correo electrónico
            </label>
            <input
              id="correo"
              type="email"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              placeholder="tu@correo.cl"
              className="tw:w-full tw:px-3 tw:py-2 tw:border tw:border-rosa-pastel tw:rounded-lg focus:tw:outline-none focus:tw:ring-2 focus:tw:ring-rosa-profundo"
            />
          </div>

          <div>
            <label htmlFor="mensaje" className="tw:block tw:text-sm tw:font-medium tw:text-gray-700 tw:mb-1">
              Mensaje
            </label>
            <textarea
              id="mensaje"
              rows={4}
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              placeholder="Escribe tu consulta aquí..."
              className="tw:w-full tw:px-3 tw:py-2 tw:border tw:border-rosa-pastel tw:rounded-lg focus:tw:outline-none focus:tw:ring-2 focus:tw:ring-rosa-profundo"
            />
          </div>

          <button
            type="submit"
            className="tw:w-full tw:bg-rosa-profundo tw:text-white tw:font-medium tw:py-2.5 tw:px-4 tw:rounded-lg hover:tw:bg-rosa-oscuro tw:transition-colors tw:cursor-pointer"
          >
            Enviar mensaje
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contacto;
