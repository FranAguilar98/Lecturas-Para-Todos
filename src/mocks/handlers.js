import { http, HttpResponse } from 'msw';

export const GENEROS = ['Todos', 'Romance', 'Misterio', 'Fantasía'];

export const CATEGORIAS = [
  {
    id: 1,
    nombre: 'Romance',
    descripcion: 'Historias de amor, desde los grandes clásicos hasta relatos contemporáneos.'
  },
  {
    id: 2,
    nombre: 'Misterio',
    descripcion: 'Enigmas, detectives e intrigas que te mantienen en vilo hasta la última página.'
  },
  {
    id: 3,
    nombre: 'Fantasía',
    descripcion: 'Mundos mágicos, criaturas legendarias y grandes aventuras épicas.'
  }
];

export const LIBROS = [
  // Romance
  {
    id: 1,
    titulo: 'Orgullo y prejuicio',
    autor: 'Jane Austen',
    isbn: '978-0141439518',
    genero: 'Romance',
    img: '/img/orgullo-prejuicio.jpg',
    copiasTotales: 5,
    copiasPrestadas: 2,
    copiasDisponibles: 3
  },
  {
    id: 2,
    titulo: 'El amor en los tiempos del cólera',
    autor: 'Gabriel García Márquez',
    isbn: '978-0307389732',
    genero: 'Romance',
    img: '/img/amor-colera.jpg',
    copiasTotales: 4,
    copiasPrestadas: 1,
    copiasDisponibles: 3
  },
  {
    id: 3,
    titulo: 'Heartstopper',
    autor: 'Alice Oseman',
    isbn: '978-1444951387',
    genero: 'Romance',
    img: '/img/heartstopper.webp',
    copiasTotales: 6,
    copiasPrestadas: 1,
    copiasDisponibles: 5
  },
  // Misterio
  {
    id: 4,
    titulo: 'Sherlock Holmes',
    autor: 'Arthur Conan Doyle',
    isbn: '978-0140439076',
    genero: 'Misterio',
    img: '/img/sherlock-holmes.jpg',
    copiasTotales: 3,
    copiasPrestadas: 1,
    copiasDisponibles: 2
  },
  {
    id: 5,
    titulo: 'Ciudad de cristal',
    autor: 'Paul Auster',
    isbn: '978-0140097313',
    genero: 'Misterio',
    img: '/img/ciudad-cristal.jpg',
    copiasTotales: 2,
    copiasPrestadas: 1,
    copiasDisponibles: 1
  },
  // Fantasía
  {
    id: 6,
    titulo: 'El Señor de los Anillos',
    autor: 'J. R. R. Tolkien',
    isbn: '978-0618640157',
    genero: 'Fantasía',
    img: '/img/senor-anillos.jpg',
    copiasTotales: 4,
    copiasPrestadas: 1,
    copiasDisponibles: 3
  },
  {
    id: 7,
    titulo: 'El Hobbit',
    autor: 'J. R. R. Tolkien',
    isbn: '978-0547928227',
    genero: 'Fantasía',
    img: '/img/hobbit.webp',
    copiasTotales: 5,
    copiasPrestadas: 1,
    copiasDisponibles: 4
  },
  {
    id: 8,
    titulo: 'Las crónicas de Narnia',
    autor: 'C. S. Lewis',
    isbn: '978-0066238500',
    genero: 'Fantasía',
    img: '/img/narnia.webp',
    copiasTotales: 3,
    copiasPrestadas: 0,
    copiasDisponibles: 3
  }
];

export const USUARIOS = [
  {
    id: 1,
    nombre: 'Sofía Martínez',
    correo: 'sofia.martinez@lecturas.cl',
    prestamos: [
      {
        id: 101,
        libroId: 1,
        titulo: 'Orgullo y prejuicio',
        autor: 'Jane Austen',
        isbn: '978-0141439518',
        fechaPrestamo: '2026-12-01',
        fechaDevolucion: '2026-12-15'
      },
      {
        id: 102,
        libroId: 4,
        titulo: 'Sherlock Holmes',
        autor: 'Arthur Conan Doyle',
        isbn: '978-0140439076',
        fechaPrestamo: '2026-12-05',
        fechaDevolucion: '2026-12-19'
      }
    ]
  },
  {
    id: 2,
    nombre: 'Mateo Rojas',
    correo: 'mateo.rojas@lecturas.cl',
    prestamos: [
      {
        id: 103,
        libroId: 2,
        titulo: 'El amor en los tiempos del cólera',
        autor: 'Gabriel García Márquez',
        isbn: '978-0307389732',
        fechaPrestamo: '2026-12-03',
        fechaDevolucion: '2026-12-17'
      },
      {
        id: 104,
        libroId: 6,
        titulo: 'El Señor de los Anillos',
        autor: 'J. R. R. Tolkien',
        isbn: '978-0618640157',
        fechaPrestamo: '2026-12-08',
        fechaDevolucion: '2026-12-22'
      }
    ]
  },
  {
    id: 3,
    nombre: 'Valentina Soto',
    correo: 'valentina.soto@lecturas.cl',
    prestamos: [
      {
        id: 105,
        libroId: 1,
        titulo: 'Orgullo y prejuicio',
        autor: 'Jane Austen',
        isbn: '978-0141439518',
        fechaPrestamo: '2026-12-02',
        fechaDevolucion: '2026-12-16'
      },
      {
        id: 106,
        libroId: 5,
        titulo: 'Ciudad de cristal',
        autor: 'Paul Auster',
        isbn: '978-0140097313',
        fechaPrestamo: '2026-12-10',
        fechaDevolucion: '2026-12-24'
      }
    ]
  },
  {
    id: 4,
    nombre: 'Camila Fuentes',
    correo: 'camila.fuentes@lecturas.cl',
    prestamos: [
      {
        id: 107,
        libroId: 3,
        titulo: 'Heartstopper',
        autor: 'Alice Oseman',
        isbn: '978-1444951387',
        fechaPrestamo: '2026-12-06',
        fechaDevolucion: '2026-12-20'
      },
      {
        id: 108,
        libroId: 7,
        titulo: 'El Hobbit',
        autor: 'J. R. R. Tolkien',
        isbn: '978-0547928227',
        fechaPrestamo: '2026-12-09',
        fechaDevolucion: '2026-12-23'
      }
    ]
  }
];

export const handlers = [
  // REST: Obtener géneros disponibles
  http.get('/api/generos', () => {
    return HttpResponse.json(GENEROS);
  }),

  // REST: Obtener libros filtrados por género (máximo 10 por género)
  http.get('/api/libros', ({ request }) => {
    const url = new URL(request.url);
    const genero = url.searchParams.get('genero');

    let librosFiltrados = LIBROS;
    if (genero && genero !== 'Todos') {
      librosFiltrados = LIBROS.filter((libro) => libro.genero === genero);
    }

    // Máximo 10 libros por género según requerimiento
    const resultado = librosFiltrados.slice(0, 10).map((libro) => {
      const usuariosConPrestamo = USUARIOS.filter((u) =>
        u.prestamos.some((p) => p.libroId === libro.id)
      ).map((u) => {
        const prestamo = u.prestamos.find((p) => p.libroId === libro.id);
        return {
          id: u.id,
          nombre: u.nombre,
          fechaPrestamo: prestamo.fechaPrestamo,
          fechaDevolucion: prestamo.fechaDevolucion
        };
      });

      return {
        ...libro,
        usuariosPrestamo: usuariosConPrestamo
      };
    });

    return HttpResponse.json(resultado);
  }),

  // GraphQL: Obtener usuarios y sus libros prestados
  http.post('/graphql', () => {
    return HttpResponse.json({
      data: {
        usuarios: USUARIOS
      }
    });
  })
];
