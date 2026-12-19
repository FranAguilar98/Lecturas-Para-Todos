import { Link } from 'react-router-dom';

function NoEncontrado() {
  return (
    <section className="tw:max-w-3xl tw:mx-auto tw:px-4 tw:py-16 tw:text-center">
      <h1 className="tw:text-4xl tw:font-extrabold tw:text-rosa-profundo tw:m-0 tw:mb-3">
        404
      </h1>
      <p className="tw:text-base tw:text-tinta tw:m-0 tw:mb-6">
        La página que buscas no existe en Biblioteca Lecturas para Todos.
      </p>
      <Link
        to="/"
        className="tw:inline-block tw:bg-rosa-profundo tw:text-white tw:font-semibold tw:px-6 tw:py-2.5 tw:rounded-full tw:no-underline hover:tw:bg-rosa-oscuro"
      >
        Volver al Inicio
      </Link>
    </section>
  );
}

export default NoEncontrado;
