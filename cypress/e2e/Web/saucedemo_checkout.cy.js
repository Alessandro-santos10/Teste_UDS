/// <reference types="cypress" />

describe('SauceDemo - Checkout', () => {
  beforeEach(() => {
    cy.fixture('usuario').then(u => {
      cy.login(u.username, u.password)     
    })
    //adiciona o protudo e abre o carrinho
    cy.addBackpackToCart()                
    cy.goToCart()                         
  })

  it('avança o checkout até o fim e valida sucesso', () => {
    cy.checkout('QA', 'Tester', '80000-000')  
    cy.assertOrderSuccess()
  })
})
