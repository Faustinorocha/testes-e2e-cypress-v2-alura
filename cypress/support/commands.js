import { isMobile } from './utils';
Cypress.Commands.add('getByData', (seletor) => {
  return cy.get(`[data-test=${seletor}]`);
});

Cypress.Commands.add('login', (dados) => {
  cy.session([dados], () => {
    cy.visit('/');
    cy.getByData('botao-login').click();
    cy.getByData('email-input').type(dados.email);
    cy.getByData('senha-input').type(dados.senha);
    cy.getByData('botao-enviar').click();

    cy.url().should('contain', '/home');
  });
});
Cypress.Commands.add('navegarParaCartoes', () => {
  if (isMobile()) {
    cy.getByData('menu-burguer').should('be.visible').click();
    cy.getByData('menu-lateral').find('a').eq(2).click()
  } else {
    cy.getByData('app-home').find('a').eq(2).click()
  }
})
