Cypress.Commands.add('testcommand12',(user)=>{
    cy.get('[data-qa="signup-name"]').type(user.name);
    cy.get('[data-qa="signup-email"]').type(user.email);
    cy.get('[data-qa="signup-button"]').click();
    cy.get('#newsletter').check();
    cy.get('#optin').check();
    cy.get('#id_gender1').click();
    cy.get('[data-qa="password"]').type(user.password);
    cy.get('#days').select(user.day);
    cy.get('#months').select(user.month);
    cy.get('#years').select(user.year);
    cy.get('[data-qa="first_name"]').type(user.FirstName);
    cy.get('[data-qa="last_name"]').type(user.LastName);
    cy.get('[data-qa="address"]').type(user.Address);
    cy.get('[data-qa="country"]').select(user.Country);
    cy.get('[data-qa="state"]').type(user.state);
    cy.get('[data-qa="city"]').type(user.City);
    cy.get('[data-qa="zipcode"]').type(user.Zipcode);
    cy.get('[data-qa="mobile_number"]').type(user.MobileNumber);
    cy.get('[data-qa="address2"]').type(user.Address2);
    cy.get('[data-qa="company"]').type(user.Company);
    cy.get('[data-qa="create-account"]').click();
    
})

