Cypress.Commands.add('login', (username, password) => {
  cy.visit('/')
  cy.get('#user-name').type(username)
  cy.get('#password').type(password)
  cy.get('#login-button').click()

  // validações pós-login
  cy.url().should('include', '/inventory.html')
  cy.get('.title').should('have.text', 'Products')
})

// Adiciona o produto "
Cypress.Commands.add('addBackpackToCart', () => {
  cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
})

// Abre o carrinho
Cypress.Commands.add('goToCart', () => {
  cy.get('.shopping_cart_link').click()
  cy.url().should('include', '/cart.html')
})

/// <reference types="cypress" />

// Checkout (Step One -> Step Two -> Finish)
Cypress.Commands.add('checkout', (first, last, zip) => {
  // botão Checkout (na página do carrinho)
  cy.get('[data-test="checkout"]').click()
  cy.url().should('include', '/checkout-step-one.html')

  
  cy.get('[data-test="firstName"]').type(first)
  cy.get('[data-test="lastName"]').type(last)
  cy.get('[data-test="postalCode"]').type(zip)

  // Continue
  cy.get('[data-test="continue"]').click()
  cy.url().should('include', '/checkout-step-two.html')

  // finalizar
  cy.get('[data-test="finish"]').click()
  cy.url().should('include', '/checkout-complete.html')
})

// Validação  sucesso 
Cypress.Commands.add('assertOrderSuccess', () => {
  cy.get('.complete-header').should('have.text', 'Thank you for your order!')
})

