
describe('Testando múltiplas páginas', () => {
  it('Deve conseguir acessar a página de cartões', () => {
    cy.login(Cypress.env());

    cy.visit('/home');
    cy.location('pathname').should('eq', '/home');

    cy.navegarParaCartoes()
    
    cy.getByData('titulo-cartoes').should('exist').and('have.text', 'Meus cartões');
    cy.location('pathname').should('eq', '/home/cartoes');
  })
})