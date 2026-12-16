describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://www.automationexercise.com/test_cases')
      cy.contains(' Signup / Login').click()
      cy.contains('New User Signup!'). should('be.visible')
       cy.get('[data-qa="signup-name"]').type('Nino Test')
      cy.get('[data-qa="signup-email"]').type('testuser+67@gmail.com')
      cy.get('[data-qa="signup-button"]').click()
      cy.get('#id_gender2').click()
      cy.contains('Enter Account Information').should ('be.visible')
      cy.get('[data-qa="days"]').select("1")
      cy.get('[data-qa="months"]').select("11")
      cy.get('[data-qa="years"]').select("1989")

//8. Verify that 'ENTER ACCOUNT INFORMATION' is visible
//9. Fill details: Title, Name, Email, Password, Date of birth
//10. Select checkbox 'Sign up for our newsletter!'
//11. Select checkbox 'Receive special offers from our partners!'
//12. Fill details: First name, Last name, Company, Address, Address2, Country, State, City, Zipcode, Mobile Number
//13. Click 'Create Account button'
//14. Verify that 'ACCOUNT CREATED!' is visible
//15. Click 'Continue' button
//16. Verify that 'Logged in as username' is visible
//17. Click 'Delete Account' button
//18. Verify that 'ACCOUNT DELETED!' is visible and click 'Continue' button

    
  })
})