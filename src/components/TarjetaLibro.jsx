function TarjetaLibro({ libro }) {
  const {
    titulo,
    autor,
    isbn,
    genero,
    img,
    copiasPrestadas,
    copiasDisponibles,
    usuariosPrestamo = []
  } = libro;

  return (
    <article className="tw:bg-white tw:border tw:border-rosa-pastel tw:rounded-lg tw:shadow-md tw:p-4 tw:flex tw:flex-col tw:gap-3">
      <div className="tw:flex tw:items-center tw:gap-4">
        {img && (
          <img
            src={`${import.meta.env.BASE_URL}${img.replace(/^\//, '')}`}
            alt={titulo}
            className="tw:w-20 tw:h-28 tw:object-cover tw:rounded tw:shrink-0"
          />
        )}

        <div className="tw:flex-1 tw:min-w-0">
          <div className="tw:flex tw:items-start tw:justify-between tw:gap-2 tw:mb-1">
            <h3 className="tw:text-lg tw:font-semibold tw:text-rosa-profundo tw:m-0">
              {titulo}
            </h3>
            <span className="tw:bg-rosa-claro tw:text-rosa-oscuro tw:text-xs tw:font-semibold tw:px-2.5 tw:py-0.5 tw:rounded-full tw:whitespace-nowrap">
              {genero}
            </span>
          </div>
          <p className="tw:text-sm tw:text-tinta tw:m-0 tw:mb-1">{autor}</p>
          <p className="tw:text-xs tw:text-rosa-oscuro tw:m-0 tw:mb-2">ISBN: {isbn}</p>

          <div className="tw:flex tw:gap-3 tw:text-xs">
            <span className="tw:bg-rosa-suave tw:text-rosa-profundo tw:px-2.5 tw:py-1 tw:rounded">
              Disponibles: <strong>{copiasDisponibles}</strong>
            </span>
            <span className="tw:bg-rosa-pastel/60 tw:text-rosa-profundo tw:px-2.5 tw:py-1 tw:rounded">
              Prestadas: <strong>{copiasPrestadas}</strong>
            </span>
          </div>
        </div>
      </div>

      <div className="tw:border-t tw:border-rosa-claro tw:pt-2.5">
        <p className="tw:text-xs tw:font-semibold tw:text-rosa-profundo tw:m-0 tw:mb-1">
          Usuarios con préstamo activo:
        </p>
        {usuariosPrestamo.length > 0 ? (
          <ul className="tw:list-none tw:p-0 tw:m-0 tw:space-y-1">
            {usuariosPrestamo.map((u) => (
              <li
                key={`${u.id}-${u.fechaPrestamo}`}
                className="tw:text-xs tw:bg-rosa-claro/70 tw:text-tinta tw:px-2.5 tw:py-1 tw:rounded tw:flex tw:justify-between tw:gap-2"
              >
                <span className="tw:font-medium">{u.nombre}</span>
                <span className="tw:text-rosa-oscuro">Dev: {u.fechaDevolucion}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="tw:text-xs tw:text-tinta/70 tw:italic tw:m-0">
            Sin copias prestadas actualmente.
          </p>
        )}
      </div>
    </article>
  );
}

export default TarjetaLibro;
