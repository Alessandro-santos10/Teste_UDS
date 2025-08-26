/// <reference types="cypress" />

describe('SauceDemo - Login', () => {
  it('realiza login com credenciais válidas', () => {
    cy.fixture('usuario').then((u) => {
      cy.login(u.username, u.password)
    })
  })
})
