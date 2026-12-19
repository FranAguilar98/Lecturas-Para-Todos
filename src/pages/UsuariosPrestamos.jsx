import { useEffect, useState } from 'react';
import { obtenerUsuariosConPrestamos } from '../util/api';
import TarjetaUsuario from '../components/TarjetaUsuario';
import Cargando from '../components/Cargando';
import Aviso from '../components/Aviso';

function UsuariosPrestamos() {
  const [usuarios, setUsuarios] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let activo = true;
    setCargando(true);
    setError('');

    obtenerUsuariosConPrestamos()
      .then((datos) => {
        if (activo) {
          setUsuarios(datos);
          setCargando(false);
        }
      })
      .catch((err) => {
        if (activo) {
          setError(err.message || 'Error al cargar los usuarios');
          setCargando(false);
        }
      });

    return () => {
      activo = false;
    };
  }, []);

  const usuariosFiltrados = usuarios.filter((u) =>
    u.nombre.toLowerCase().includes(busqueda.trim().toLowerCase())
  );

  return (
    <section className="tw:max-w-6xl tw:mx-auto tw:px-4 tw:py-8">
      <div className="tw:flex tw:flex-col sm:tw:flex-row sm:tw:items-end tw:justify-between tw:gap-4 tw:mb-6">
        <div>
          <h1 className="tw:text-2xl sm:tw:text-3xl tw:font-bold tw:text-rosa-profundo tw:m-0 tw:mb-2">
            Usuarios y Préstamos
          </h1>
          <p className="tw:text-sm tw:text-tinta tw:m-0">
            Detalle de usuarios y los libros que han solicitado en préstamo con sus fechas.
          </p>
        </div>

        <div className="tw:w-full sm:tw:w-72">
          <label
            htmlFor="buscar-usuario"
            className="tw:block tw:text-xs tw:font-semibold tw:text-rosa-profundo tw:mb-1"
          >
            Buscar usuario por nombre
          </label>
          <input
            id="buscar-usuario"
            type="search"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Ej: Sofía, Mateo..."
            className="tw:w-full tw:px-3.5 tw:py-2 tw:rounded-xl tw:border tw:border-rosa-medio tw:bg-white tw:text-sm tw:text-tinta focus:tw:outline-none focus:tw:border-rosa-oscuro"
          />
        </div>
      </div>

      {cargando && <Cargando mensaje="Cargando usuarios y préstamos..." />}
      {error && <Aviso tipo="error" mensaje={error} />}

      {!cargando && !error && usuariosFiltrados.length === 0 && (
        <Aviso tipo="info" mensaje="No se encontraron usuarios con ese criterio de búsqueda." />
      )}

      {!cargando && !error && usuariosFiltrados.length > 0 && (
        <div className="tw:grid tw:grid-cols-1 md:tw:grid-cols-2 tw:gap-6">
          {usuariosFiltrados.map((usuario) => (
            <TarjetaUsuario key={usuario.id} usuario={usuario} />
          ))}
        </div>
      )}
    </section>
  );
}

export default UsuariosPrestamos;
