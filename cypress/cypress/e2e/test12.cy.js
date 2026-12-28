describe('template spec',() =>{
    beforeEach (()=>{
        cy.visit('https://automationexercise.com')
        cy.fixture("test12").as("user")
        
    });


it('Register User',function(){
    cy.contains('Home').should('be.visible');
    cy.contains('Signup / Login').click();
    cy.contains('New User Signup!').should('be.visible');
   
    cy.testcommand12(this.user);
    cy.contains('ACCOUNT CREATED!').should('be.visible');
    cy.get('[data-qa="continue-button"]').click();
    cy.contains('Logged in as').should('be.visible')



   

});

// Test Case 2: Login User with correct email and password
it('login', function(){
    
    cy.contains('Home').should('be.visible') ;
    cy.contains('Signup / Login').click();
    cy.contains('Login to your account').should('be.visible');
    cy.login(this.user.email,this.user.password);
    cy.contains('Logged in as').should('be.visible');

});

////Test Case 3: Login User with incorrect email and password

it('loginwrong',function(){
     
    cy.contains('Home').should('be.visible') ;
    cy.contains('Signup / Login').click();
    cy.contains('Login to your account').should('be.visible');
    cy.login(this.user.incorrectEmail,this.user.incorrectPassword);
    cy.contains('Your email or password is incorrect!').should('be.visible');
    
});


});




/*Test Case 1: Register User
1. Launch browser-done
2. Navigate to url 'http://automationexercise.com'-done
3. Verify that home page is visible successfully-done
4. Click on 'Signup / Login' button-done
5. Verify 'New User Signup!' is visible-done
6. Enter name and email address-done
7. Click 'Signup' button-done
8. Verify that 'ENTER ACCOUNT INFORMATION' is visible-done
9. Fill details: Title, Name, Email, Password, Date of birth-done
10. Select checkbox 'Sign up for our newsletter!'-done
11. Select checkbox 'Receive special offers from our partners!'-done
12. Fill details: First name, Last name, Company, Address, Address2, Country, State, City, Zipcode, Mobile Number-done
13. Click 'Create Account button'-done
14. Verify that 'ACCOUNT CREATED!' is visible-done
15. Click 'Continue' button-done
// 16. Verify that 'Logged in as username' is visible


//Test Case 2: Login User with correct email and password

1. Launch browser
2. Navigate to url 'http://automationexercise.com'
3. Verify that home page is visible successfully
4. Click on 'Signup / Login' button
5. Verify 'Login to your account' is visible
6. Enter correct email address and password
7. Click 'login' button
//8. Verify that 'Logged in as username' is visible

//Test Case 3: Login User with incorrect email and password

1. Launch browser
2. Navigate to url 'http://automationexercise.com'
3. Verify that home page is visible successfully
4. Click on 'Signup / Login' button
5. Verify 'Login to your account' is visible
6. Enter incorrect email address and password
7. Click 'login' button
8. Verify error 'Your email or password is incorrect!' is visible */