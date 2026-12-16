describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://www.automationexercise.com/test_cases')
      cy.contains(' Signup / Login').click()
      cy.contains('New User Signup!'). should('be.visible')
       cy.get('[data-qa="signup-name"]').type('Nino Test')
      cy.get('[data-qa="signup-email"]').type('testuser+65@gmail.com')
      cy.get('[data-qa="signup-button"]').click()

    
  })
})