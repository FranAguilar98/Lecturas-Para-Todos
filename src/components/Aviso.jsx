function Aviso({ tipo = 'info', mensaje }) {
  if (!mensaje) return null;

  const estilos =
    tipo === 'error'
      ? 'tw:bg-rosa-pastel tw:border-rosa-oscuro tw:text-rosa-profundo'
      : 'tw:bg-rosa-claro tw:border-rosa-medio tw:text-tinta';

  return (
    <div
      role="alert"
      className={`tw:border-l-4 tw:p-4 tw:rounded-r-lg tw:my-4 tw:text-sm tw:font-medium ${estilos}`}
    >
      {mensaje}
    </div>
  );
}

export default Aviso;
