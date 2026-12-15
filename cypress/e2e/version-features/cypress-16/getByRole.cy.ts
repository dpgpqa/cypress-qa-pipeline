/// <reference types="cypress" />

/**
 * Cypress 16.2.0 — cy.getByRole()
 *
 * Nueva query nativa que encuentra elementos por su rol ARIA y nombre accesible,
 * de la misma manera que un lector de pantalla los anuncia.
 *
 * Reemplaza la necesidad de plugins de terceros (como Cypress Testing Library)
 * para consultas basadas en rol.
 *
 * Fuente: https://docs.cypress.io/api/commands/getbyrole
 */

function loginWithRoles(username: string, password: string): void {
  cy.getByRole('textbox', { name: 'Username' }).type(username);
  // HTML <input type="password"> does not have an implicit ARIA textbox role
  cy.get('[data-test="password"]').type(password);
  cy.getByRole('button', { name: 'Login' }).click();
  cy.url().should('include', '/inventory.html');
}

describe('Cypress 16.2.0 — cy.getByRole()', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('login button by ARIA role and accessible name', () => {
    // Antes (Cypress <16): cy.get('[data-test="login-button"]')
    // Cypress 16.2.0+: consulta semántica por rol y nombre accesible
    cy.getByRole('button', { name: 'Login' }).should('be.visible').and('be.enabled');
  });

  it('username textbox and login button by role', () => {
    loginWithRoles('standard_user', 'secret_sauce');
    cy.getByRole('button', { name: 'Open Menu' }).should('be.visible');
  });

  it('error alert by role after failed login', () => {
    cy.getByRole('button', { name: 'Login' }).click();
    // El error aparece como alerta accesible (role="alert")
    cy.getByRole('alert').should('be.visible').and('contain.text', 'Epic sadface');
  });

  it('cart button by role with regex name match', () => {
    loginWithRoles('standard_user', 'secret_sauce');
    cy.getByRole('button', { name: /cart/i }).should('be.visible');
  });

  it('getByRole yields every match, chain .first() or .eq() to narrow', () => {
    loginWithRoles('standard_user', 'secret_sauce');
    // getByRole devuelve todos los matches en orden del documento
    cy.getByRole('button').should('have.length.greaterThan', 0);
    cy.getByRole('button').first().should('be.visible');
  });

  it('native HTML element only by default (native: true is implicit)', () => {
    // En SauceDemo el botón Login es un <input type="submit"> nativo con rol implícito button
    cy.getByRole('button', { name: 'Login' }).should('match', 'input[type="submit"]');
  });
});