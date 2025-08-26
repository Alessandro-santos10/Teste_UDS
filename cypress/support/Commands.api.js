// GET
Cypress.Commands.add('apiGet', (path, options = {}) => {
  const url = `${Cypress.env('API_BASE')}${path}`
  return cy.request({ method: 'GET', url, ...options })
})

// POST
Cypress.Commands.add('apiPost', (path, body = {}, options = {}) => {
  const url = `${Cypress.env('API_BASE')}${path}`
  return cy.request({ method: 'POST', url, body, ...options })
})