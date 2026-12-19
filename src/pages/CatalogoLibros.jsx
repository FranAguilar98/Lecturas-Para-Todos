import { useEffect, useState } from 'react';
import { obtenerGeneros, obtenerLibrosPorGenero } from '../util/api';
import TarjetaLibro from '../components/TarjetaLibro';
import Cargando from '../components/Cargando';
import Aviso from '../components/Aviso';

function CatalogoLibros() {
  const [generos, setGeneros] = useState(['Todos']);
  const [generoActivo, setGeneroActivo] = useState('Todos');
  const [libros, setLibros] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let activo = true;
    obtenerGeneros()
      .then((lista) => {
        if (activo && Array.isArray(lista) && lista.length > 0) {
          setGeneros(lista);
        }
      })
      .catch(() => {
        // Si falla la carga de géneros, se mantiene ['Todos']
      });
    return () => {
      activo = false;
    };
  }, []);

  useEffect(() => {
    let activo = true;
    setCargando(true);
    setError('');

    obtenerLibrosPorGenero(generoActivo)
      .then((datos) => {
        if (activo) {
          setLibros(datos);
          setCargando(false);
        }
      })
      .catch((err) => {
        if (activo) {
          setError(err.message || 'Error al cargar los libros');
          setCargando(false);
        }
      });

    return () => {
      activo = false;
    };
  }, [generoActivo]);

  return (
    <section className="tw:max-w-6xl tw:mx-auto tw:px-4 tw:py-8">
      <div className="tw:mb-6">
        <h1 className="tw:text-2xl sm:tw:text-3xl tw:font-bold tw:text-rosa-profundo tw:m-0 tw:mb-2">
          Catálogo de Libros
        </h1>
        <p className="tw:text-sm tw:text-tinta tw:m-0">
          Filtra por género literario (máximo 10 libros por género) para ver copias
          disponibles, prestadas y usuarios con préstamo activo.
        </p>
      </div>

      <div
        role="group"
        aria-label="Filtrar por género literario"
        className="tw:flex tw:flex-wrap tw:gap-2 tw:mb-6"
      >
        {generos.map((genero) => {
          const seleccionado = genero === generoActivo;
          return (
            <button
              key={genero}
              type="button"
              onClick={() => setGeneroActivo(genero)}
              aria-pressed={seleccionado}
              className={`tw:px-4 tw:py-2 tw:rounded-full tw:text-sm tw:font-medium tw:border tw:cursor-pointer tw:transition-colors ${
                seleccionado
                  ? 'tw:bg-rosa-profundo tw:text-white tw:border-rosa-profundo'
                  : 'tw:bg-white tw:text-rosa-profundo tw:border-rosa-pastel hover:tw:bg-rosa-claro'
              }`}
            >
              {genero}
            </button>
          );
        })}
      </div>

      {cargando && <Cargando mensaje="Cargando catálogo de libros..." />}
      {error && <Aviso tipo="error" mensaje={error} />}

      {!cargando && !error && libros.length === 0 && (
        <Aviso tipo="info" mensaje="No se encontraron libros para el género seleccionado." />
      )}

      {!cargando && !error && libros.length > 0 && (
        <div className="tw:grid tw:grid-cols-1 md:tw:grid-cols-2 lg:tw:grid-cols-3 tw:gap-6">
          {libros.map((libro) => (
            <TarjetaLibro key={libro.id} libro={libro} />
          ))}
        </div>
      )}
    </section>
  );
}

export default CatalogoLibros;
