describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://www.automationexercise.com')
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
      cy.get('[data-qa="password"]').type('nino1234') //password
      cy.get('[data-qa="days"]').select("2") //Date of birth
      cy.get('[data-qa="months"]').select("June") // Date of birth
      cy.get('[data-qa="years"]').select("1988") //Date of birth
      cy.contains('Sign up for our newsletter!').click() // Select checkbox 'Sign up for our newsletter!'
      cy.contains('Receive special offers from our partners!').click()  //Select checkbox 'Receive special offers from our partners!'
      cy.get('[data-qa="first_name"]').type('Nino')// First name
      cy.get('[data-qa="last_name"]').type('Mumladze')//Last name
      cy.get('[data-qa="company"]').type('Twins')//Company
      cy.get('[data-qa="address"]').type('Tbilisi varketili')//Address
      cy.get('[data-qa="country"]').select('United States')//Country
      cy.get('[data-qa="address2"]').type('66 Perry Street')//Address2
      cy.get('[data-qa="state"]').type('New York')// State
      cy.get('[data-qa="city"]').type('New York')//City
      cy.get('[data-qa="zipcode"]').type('10014')//Zipcode
      cy.get('[data-qa="mobile_number"]').type('591620011')//Mobile Number
      cy.get('[data-qa="create-account"]').click()//Click 'Create Account button'
      cy.contains('Account Created!').should('be.visible') // Verify that 'ACCOUNT CREATED!' is visible
      cy.get('[data-qa="continue-button"]').click()//Click 'Continue' button
      cy.contains(' Logged in as Nino').should('be.visible')//Verify that 'Logged in as username' is visible
      cy.contains('Delete Account').click()//Click 'Delete Account' button
      cy.contains('Account Deleted!').should('be.visible')//Verify that 'ACCOUNT DELETED!' is visible 
      cy.get('[data-qa="continue-button"]').click()//click 'Continue' button


       cy.get('[data-qa="login-email"]').type('wrong@gmail.com')//Enter incorrect email address and password
       cy.get('[data-qa="login-password"]').type('wrongpassword')//password
       cy.contains('Signup / Login').click() //Click on 'Signup / Login' button
       cy.get('[data-qa="login-button"]').click()//Click 'login' button
       cy.contains('Login to your account').should('be.visible')//verify 'Login to your account' is visible
       cy.contains('Your email or password is incorrect!').should('be.visible')//verify error 'Your email or password is incorrect!' is visiblePassword Management Software

// Launch browser- ვერ მივხვდი
// Navigate to url 'http://automationexercise.com'- ვერ მივხვდი
// Verify that home page is visible successfully - ვერ მივხვდი



  })

}) 