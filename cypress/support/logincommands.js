Cypress.Commands.add ('login',(LoginName,password) => {

cy.visit('https://automationteststore.com');
cy.get('#loginFrm_loginname').type (LoginName);
cy.get('#loginFrm_password').type(password);
cy.get('[title="Login"]').click();


});