/// <reference types="cypress" />

describe('SauceDemo - Adicionar produto ao carrinho', () => {
    beforeEach(() => {
        cy.fixture('usuario').then((u) => {
            cy.login(u.username, u.password)
        })
    })

    it('adiciona a Backpack ao carrinho e abre o carrinho', () => {
        cy.addBackpackToCart()
        cy.get('[data-test="shopping-cart-badge"]').should('have.text', '1')
        cy.goToCart()
    })
    it('valida que o produto no carrinho é o mesmo', () => {
        const product = 'Sauce Labs Backpack'

        cy.addBackpackToCart()
        cy.goToCart()

        cy.get('.cart_item .inventory_item_name')
            .should('have.length', 1)
            .first()
            .should('have.text', product)

        // valida o botão 
        cy.get('[data-test="remove-sauce-labs-backpack"]').should('exist')
    })

})
