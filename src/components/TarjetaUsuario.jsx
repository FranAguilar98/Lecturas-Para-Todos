function TarjetaUsuario({ usuario }) {
  const { nombre, correo, prestamos = [] } = usuario;

  return (
    <article className="tw:bg-white tw:border tw:border-rosa-pastel tw:rounded-2xl tw:p-5 tw:shadow-sm hover:tw:shadow-md tw:transition-shadow">
      <div className="tw:flex tw:items-center tw:justify-between tw:gap-2 tw:border-b tw:border-rosa-claro tw:pb-3 tw:mb-4">
        <div>
          <h3 className="tw:text-lg tw:font-bold tw:text-rosa-profundo tw:m-0">
            {nombre}
          </h3>
          <p className="tw:text-xs tw:text-rosa-oscuro tw:m-0">{correo}</p>
        </div>
        <span className="tw:bg-rosa-pastel tw:text-rosa-profundo tw:text-xs tw:font-bold tw:px-3 tw:py-1 tw:rounded-full">
          {prestamos.length} {prestamos.length === 1 ? 'libro' : 'libros'}
        </span>
      </div>

      {prestamos.length > 0 ? (
        <ul className="tw:list-none tw:p-0 tw:m-0 tw:space-y-3">
          {prestamos.map((prestamo) => (
            <li
              key={prestamo.id}
              className="tw:bg-rosa-suave tw:border tw:border-rosa-claro tw:rounded-xl tw:p-3.5"
            >
              <p className="tw:font-semibold tw:text-rosa-profundo tw:m-0 tw:mb-1">
                {prestamo.titulo}
              </p>
              <p className="tw:text-xs tw:text-tinta tw:m-0 tw:mb-0.5">
                <span className="tw:font-semibold">Autor:</span> {prestamo.autor}
              </p>
              <p className="tw:text-xs tw:text-tinta tw:m-0 tw:mb-2">
                <span className="tw:font-semibold">ISBN:</span> {prestamo.isbn}
              </p>
              <div className="tw:flex tw:flex-wrap tw:gap-2 tw:text-xs">
                <span className="tw:bg-white tw:border tw:border-rosa-pastel tw:px-2.5 tw:py-1 tw:rounded-md tw:text-rosa-profundo">
                  Préstamo: <strong>{prestamo.fechaPrestamo}</strong>
                </span>
                <span className="tw:bg-rosa-pastel/70 tw:px-2.5 tw:py-1 tw:rounded-md tw:text-rosa-profundo">
                  Devolución: <strong>{prestamo.fechaDevolucion}</strong>
                </span>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="tw:text-sm tw:text-tinta/70 tw:italic tw:m-0">
          Este usuario no tiene préstamos activos.
        </p>
      )}
    </article>
  );
}

export default TarjetaUsuario;
