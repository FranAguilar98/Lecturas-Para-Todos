# Lecturas Para Todos

Aplicación web para la gestión de una biblioteca desarrollada con **React + Vite**, **React Router** y **Tailwind CSS**. Permite explorar el catálogo de libros, consultar detalles y disponibilidad, y administrar los usuarios junto con sus préstamos. Los datos provienen de una **API REST mock** y una **API GraphQL mock** implementadas con MSW.

## Funcionalidades

- **Inicio** (`/`): página de bienvenida y acceso rápido a las secciones principales de la biblioteca.
- **Catálogo de Libros** (`/libros`): listado de libros obtenido desde la API mock, con información de portada, autor, disponibilidad y gestión de préstamos.
- **Usuarios y Préstamos** (`/usuarios`): listado de usuarios registrados y los préstamos asociados a cada uno.
- **Contacto** (`/contacto`): información de la biblioteca y formulario de contacto con validaciones.
- **Página de error** (`*`): cualquier ruta inexistente muestra la vista de página no encontrada (`NoEncontrado`).

## Tecnologías

- React 19 y Vite
- React Router (`BrowserRouter`)
- Tailwind CSS 4 (`@tailwindcss/vite`, prefijo `tw`)
- MSW (API REST y GraphQL mock)
- Vitest y React Testing Library (pruebas unitarias y de integración)
- Cypress (pruebas de extremo a extremo)

## Estructura

```text
cypress/
├── e2e/              biblioteca.cy.js (pruebas de extremo a extremo)
├── fixtures/         datos de apoyo para las pruebas
└── support/          comandos y configuración de Cypress
public/
├── img/              portadas de libros
└── mockServiceWorker.js
src/
├── components/       Aviso, Cargando, Footer, Navegacion, TarjetaLibro, TarjetaUsuario
├── mocks/            browser.js y handlers.js (datos de biblioteca, endpoints REST y GraphQL)
├── pages/            Inicio, CatalogoLibros, UsuariosPrestamos, Contacto, NoEncontrado
├── test/             setup.js y server.js (configuración de pruebas con MSW)
├── util/             api.js (comunicación con las APIs)
├── App.jsx           Layout base y rutas del sitio
├── index.css         Estilos generales
├── tailwind.css      Tailwind CSS, prefijo y colores del tema
└── main.jsx          Activa MSW en desarrollo y monta la aplicación
cypress.config.js     Configuración de Cypress
vite.config.js        Configuración de Vite y Vitest
```

## Rutas

| Ruta | Página |
|---|---|
| `/` | Inicio |
| `/libros` | Catálogo de libros |
| `/usuarios` | Usuarios y préstamos |
| `/contacto` | Contáctanos |
| `*` | Página no encontrada |

## APIs mock y Pruebas

- **MSW (`src/mocks/`)**: intercepta las peticiones `fetch` en desarrollo mediante `browser.js` usando los datos y endpoints definidos en `handlers.js`.
- **Vitest + Testing Library (`src/test/`)**: `server.js` levanta un servidor MSW para Node reutilizando los mismos `handlers.js`, y `setup.js` inicializa, resetea y cierra el servidor en cada ciclo de pruebas.
- **Cypress (`cypress/e2e/biblioteca.cy.js`)**: valida los flujos completos de navegación y uso en el navegador.

## Comandos principales

```bash
npm install            # Instalar dependencias
npm run dev            # Iniciar servidor de desarrollo
npm run build          # Compilar para producción
npm test               # Pruebas unitarias y de integración (Vitest)
npm run test:coverage  # Pruebas con reporte de cobertura (umbral mínimo: 90%)
npm run test:e2e       # Pruebas E2E (Cypress)
```

> Para ejecutar las pruebas E2E, mantén `npm run dev` corriendo en otra terminal.

## Despliegue

El sitio se publica en GitHub Pages con:

```bash
npm run deploy
```

Sitio publicado: https://FranAguilar98.github.io/Lecturas-Para-Todos/

> En el sitio publicado MSW no se activa (solo corre en desarrollo), por lo que las secciones que consumen la API mock pueden no mostrar datos.
