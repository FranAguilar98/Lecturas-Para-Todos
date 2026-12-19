import { Link } from 'react-router-dom';
import { CATEGORIAS } from '../mocks/handlers';

function Inicio() {
  return (
    <section className="tw:max-w-6xl tw:mx-auto tw:px-4 tw:py-10">
      {/* Banner de bienvenida */}
      <div className="tw:bg-gradient-to-br tw:from-rosa-medio tw:to-rosa-oscuro tw:text-white tw:text-center tw:rounded-2xl tw:border-b-8 tw:border-rosa-pastel tw:px-6 tw:py-14 tw:mb-12">
        <h1 className="tw:text-4xl tw:font-bold tw:m-0 tw:mb-3">
          Bienvenidos a Lecturas para Todos
        </h1>
        <p className="tw:text-xl tw:m-0 tw:mb-6">
          Explora nuestras categorías, disponibilidad de copias y préstamos activos.
        </p>
        <div className="tw:flex tw:flex-wrap tw:justify-center tw:gap-3">
          <Link
            to="/libros"
            className="tw:bg-rosa-pastel tw:text-rosa-profundo tw:font-semibold tw:px-6 tw:py-3 tw:rounded-full tw:no-underline hover:tw:bg-white tw:transition-colors"
          >
            Explorar catálogo
          </Link>
          <Link
            to="/usuarios"
            className="tw:bg-white/20 tw:text-white tw:border tw:border-white/50 tw:font-semibold tw:px-6 tw:py-3 tw:rounded-full tw:no-underline hover:tw:bg-white/30 tw:transition-colors"
          >
            Ver usuarios y préstamos
          </Link>
        </div>
      </div>

      {/* Listado de categorías */}
      <h2 className="tw:text-2xl tw:font-semibold tw:text-rosa-profundo tw:m-0 tw:mb-4">
        Nuestras categorías
      </h2>
      <div className="tw:grid tw:gap-6 tw:sm:grid-cols-2 tw:lg:grid-cols-3">
        {CATEGORIAS.map((categoria) => (
          <article
            key={categoria.id}
            className="tw:bg-white tw:border tw:border-rosa-pastel tw:rounded-xl tw:p-6 tw:shadow-sm tw:flex tw:flex-col tw:justify-between tw:gap-4"
          >
            <div>
              <h3 className="tw:text-xl tw:font-bold tw:text-rosa-profundo tw:m-0 tw:mb-2">
                {categoria.nombre}
              </h3>
              <p className="tw:text-sm tw:text-tinta tw:m-0">
                {categoria.descripcion}
              </p>
            </div>
            <Link
              to="/libros"
              className="tw:inline-block tw:text-center tw:bg-rosa-claro tw:text-rosa-profundo tw:font-semibold tw:text-sm tw:px-4 tw:py-2 tw:rounded-lg tw:no-underline hover:tw:bg-rosa-pastel tw:transition-colors"
            >
              Ver libros
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Inicio;
