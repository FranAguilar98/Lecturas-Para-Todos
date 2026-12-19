function Footer() {
  return (
    <footer className="tw:bg-rosa-profundo tw:text-rosa-pastel tw:py-6 tw:mt-12">
      <div className="tw:max-w-6xl tw:mx-auto tw:px-4 tw:flex tw:flex-col sm:tw:flex-row tw:items-center tw:justify-between tw:gap-2 tw:text-sm">
        <p className="tw:m-0 tw:font-medium">
          Biblioteca Lecturas para Todos &copy; {new Date().getFullYear()}
        </p>
        <p className="tw:m-0 tw:text-xs tw:text-rosa-claro">
          Plataforma de consulta de catálogo y préstamos
        </p>
      </div>
    </footer>
  );
}

export default Footer;
