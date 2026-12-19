import { NavLink } from 'react-router-dom';

function Navegacion() {
  const claseEnlace = ({ isActive }) =>
    `tw:px-4 tw:py-2 tw:rounded-full tw:text-sm tw:font-medium tw:transition-colors ${
      isActive
        ? 'tw:bg-rosa-pastel tw:text-rosa-profundo tw:shadow-sm'
        : 'tw:text-rosa-suave hover:tw:bg-rosa-oscuro hover:tw:text-white'
    }`;

  return (
    <header className="tw:bg-rosa-profundo tw:text-white tw:shadow-md">
      <div className="tw:max-w-6xl tw:mx-auto tw:px-4 tw:py-4 tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-4">
        <NavLink to="/" className="tw:flex tw:items-center tw:gap-2 tw:no-underline tw:text-white">
          <div>
            <span className="tw:text-xl tw:font-bold tw:tracking-tight tw:block">
              Lecturas para Todos
            </span>
            <span className="tw:text-xs tw:text-rosa-pastel tw:block">
              Sistema de Gestión Bibliotecaria
            </span>
          </div>
        </NavLink>

        <nav aria-label="Navegación principal" className="tw:flex tw:flex-wrap tw:gap-2">
          <NavLink to="/" end className={claseEnlace}>
            Inicio
          </NavLink>
          <NavLink to="/libros" className={claseEnlace}>
            Catálogo de Libros
          </NavLink>
          <NavLink to="/usuarios" className={claseEnlace}>
            Usuarios y Préstamos
          </NavLink>
          <NavLink to="/contacto" className={claseEnlace}>
            Contacto
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navegacion;
