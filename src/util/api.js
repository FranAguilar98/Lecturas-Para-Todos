export async function obtenerGeneros() {
  const respuesta = await fetch('/api/generos');
  if (!respuesta.ok) {
    throw new Error('No se pudieron cargar los géneros literarios');
  }
  return respuesta.json();
}

export async function obtenerLibrosPorGenero(genero = 'Todos') {
  const params = new URLSearchParams();
  if (genero && genero !== 'Todos') {
    params.set('genero', genero);
  }
  const query = params.toString();
  const url = query ? `/api/libros?${query}` : '/api/libros';
  const respuesta = await fetch(url);
  if (!respuesta.ok) {
    throw new Error('No se pudo cargar el catálogo de libros');
  }
  return respuesta.json();
}

export async function obtenerUsuariosConPrestamos() {
  const query = `
    query GetUsuariosConPrestamos {
      usuarios {
        id
        nombre
        correo
        prestamos {
          id
          libroId
          titulo
          autor
          isbn
          fechaPrestamo
          fechaDevolucion
        }
      }
    }
  `;

  const respuesta = await fetch('/graphql', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query })
  });

  if (!respuesta.ok) {
    throw new Error('No se pudieron cargar los usuarios y préstamos');
  }

  const resultado = await respuesta.json();
  if (resultado.errors) {
    throw new Error(resultado.errors[0]?.message || 'Error en consulta GraphQL');
  }

  return resultado.data.usuarios;
}
