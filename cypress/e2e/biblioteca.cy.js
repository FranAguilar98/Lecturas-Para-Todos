describe('Biblioteca Lecturas para Todos - E2E', () => {
  it('Carga la página de inicio directamente sin login', () => {
    cy.visit('/');
    cy.contains('Bienvenidos a Lecturas para Todos').should('be.visible');
    cy.contains('Explorar catálogo').should('be.visible');
    cy.contains('Ver usuarios y préstamos').should('be.visible');
  });

  it('Permite navegar al Catálogo de Libros y filtrar por género', () => {
    cy.visit('/');
    cy.contains('Catálogo de Libros').click();
    cy.url().should('include', '/libros');
    cy.contains('Orgullo y prejuicio').should('be.visible');

    cy.contains('button', 'Fantasía').click();
    cy.contains('El Hobbit').should('be.visible');
    cy.contains('Orgullo y prejuicio').should('not.exist');
  });

  it('Permite navegar a Usuarios y Préstamos y buscar un usuario', () => {
    cy.visit('/');
    cy.contains('Usuarios y Préstamos').click();
    cy.url().should('include', '/usuarios');
    cy.contains('Sofía Martínez').should('be.visible');
    cy.contains('Mateo Rojas').should('be.visible');

    cy.get('#buscar-usuario').type('Mateo');
    cy.contains('Mateo Rojas').should('be.visible');
    cy.contains('Sofía Martínez').should('not.exist');
  });

  it('Valida y envía el formulario de contacto', () => {
    cy.visit('/');
    cy.contains('a', 'Contacto').click();
    cy.url().should('include', '/contacto');

    // Validación: nombre muy corto
    cy.get('#nombre').type('Ab');
    cy.contains('button', 'Enviar mensaje').click();
    cy.get('[role="alert"]').should('contain', 'al menos 3 caracteres');

    // Envío correcto
    cy.get('#nombre').clear().type('Ana Pérez');
    cy.get('#correo').type('ana@lecturas.cl');
    cy.get('#mensaje').type('Quisiera consultar por el horario de la biblioteca.');
    cy.contains('button', 'Enviar mensaje').click();

    cy.get('[role="alert"]').should('contain', 'Mensaje enviado con éxito');
    cy.get('#nombre').should('have.value', '');
    cy.get('#correo').should('have.value', '');
    cy.get('#mensaje').should('have.value', '');
  });
});