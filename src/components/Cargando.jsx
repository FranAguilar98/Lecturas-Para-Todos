function Cargando({ mensaje = 'Cargando información...' }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="tw:flex tw:items-center tw:justify-center tw:gap-3 tw:py-10 tw:text-rosa-oscuro"
    >
      <span className="tw:inline-block tw:w-5 tw:h-5 tw:border-2 tw:border-rosa-medio tw:border-t-rosa-oscuro tw:rounded-full tw:animate-spin" />
      <span className="tw:font-medium">{mensaje}</span>
    </div>
  );
}

export default Cargando;
