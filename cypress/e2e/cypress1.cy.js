describe('cypress1',() => {
    beforeEach (() => {

    cy.login('nino206','Nika!');
    cy.contains('Edit account details').click();

    });

// შეცვალე First Name nika-თი , შეინახე , გადაამოწმე შეტყობინება(Success: Your account has been successfully updated.),გადაამოწმე Welcome back nika
it('My Account Information',()=>{
cy.get('#AccountFrm_firstname').clear().type('nika');
cy.get('[title="Continue"]').click()
cy.get('.alert.alert-success').should ('be.visible')
cy.contains('Welcome back nika').should ('be.visible')
});
// შეცვალე First Name რიცხვებით ,შეინახე  შეინახე , გადაამოწმე შეტყობინება(Success: Your account has been successfully updated.)გადაამოწმე Welcome back 1234
it('My Account Information',()=>{
cy.get('#AccountFrm_firstname').clear().type('1234');
cy.get('[title="Continue"]').click()
cy.get('.alert.alert-success').should ('be.visible')
cy.contains('Welcome back 1234').should ('be.visible')
});
// შეცვალე Last Name , შეინახე, გადაამოწმე შეტყობინება და ინფორმაცია.
it('My Account Information',()=>{
cy.get('#AccountFrm_lastname').clear().type('chachanidze')
cy.get('[title="Continue"]').click()
cy.get ('.alert.alert-success').should('be.visible')
cy.contains('Edit account details').click()
cy.get('#AccountFrm_lastname').should('have.value','chachanidze');
});
// შეცვალე Last Name  რიცხვებით 5432 და შეინახე.
it('My Account Information',()=>{
cy.get('#AccountFrm_lastname').clear().type('5432')
cy.get('[title="Continue"]').click()
cy.get ('.alert.alert-success').should('be.visible')
cy.contains('Edit account details').click()
cy.get('#AccountFrm_lastname').should('have.value','5432');
});
// შეცვალე მეილი gmail.com-ით და შეინახე.
it('My Account Information',()=>{
cy.get('#AccountFrm_email').clear().type('gmail.com')
cy.get('[title="Continue"]').click()
cy.contains('E-Mail Address does not appear to be valid!').should('be.visible')
cy.get('.alert.alert-error.alert-danger').should('be.visible')
});
// ამოშალე First Name და სცადე შენახვა .( * აუცილებელია ველია)
it('My Account Information',()=>{
cy.get('#AccountFrm_firstname').clear().click()
cy.get('[title="Continue"]').click()
cy.contains('First Name must be between 1 and 32 characters!').should('be.visible')
cy.get('.alert.alert-error.alert-danger').should('be.visible')
});
//ამოშალე Last Name და სცადე შენახვა. ( აუცილებელია ველია)
it('My Account Information',()=>{
cy.get('#AccountFrm_lastname').clear().click()
cy.get('[title="Continue"]').click()
cy.contains ('Last Name must be between 1 and 32 characters!').should('be.visible')
cy.get('.alert.alert-error.alert-danger').should('be.visible')

});

// ამოშალე მეილი და სცადე შენახვა.( აუცილებელია ველია)
it('აMy Account Information',()=> {
    cy.get('#AccountFrm_email').clear().click()
    cy.get('[title="Continue"]').click()
    cy.contains('E-Mail Address does not appear to be valid!').should('be.visible')
    cy.get('.alert.alert-error.alert-danger').should('be.visible')
})

//2. მისამართის შეცვლა 
it('Manage Address Book',()=>{
    cy.contains('Manage Address Book').click()
    cy.get('[title="Edit"]').click()
    cy.get('#AddressFrm_address_1').clear().type('vazisubani')
    cy.get('[title="Continue"]').click()
    cy.get('.alert.alert-success').should('be.visible')
});

//მისამართის აუცილებელი ველის  ამოშლა
it('Manage Address Book',()=> {
    cy.contains('Manage Address Book').click()
     
     
     cy.get('[title="Edit"]').click()
     cy.get('#AddressFrm_address_1').clear().click()
     cy.get('[title="Continue"]').click()
     cy.get('.alert.alert-error.alert-danger').should('be.visible')
     cy.contains('Address must be between 3 and 128 characters!').should('be.visible')
})

//ამოშალე Address 2- არა აუცილებელი
it('Manage Address Book',()=> {
    cy.contains('Manage Address Book').click()

     cy.get('[title="Edit"]').click()
     cy.get('#AddressFrm_address_2').clear().click()
     cy.get('[title="Continue"]').click()
    cy.get('.alert.alert-success').should('be.visible')
})
// ახალი მისამართის დამატება სავალდებულო ველებით
it('Manage Address Book',()=> {
    cy.contains('Manage Address Book').click()
    cy.get('[title="New Address"]').click()
    cy.get('#AddressFrm_firstname').type("nick")
    cy.get('#AddressFrm_lastname').type("chachanidze")
    cy.get('#AddressFrm_address_1').type("vazisubani")
    cy.get('#AddressFrm_city').type("tbilisi")
    cy.get('#AddressFrm_country_id').select("Georgia")//ამის არჩევამდე თბილისის ჩამოშლას ვერ ვაკეთებდი.
    cy.get('#AddressFrm_zone_id').select("Tbilisi")
    cy.get('#AddressFrm_postcode').type("1234") 
    cy.get('[title="Continue"]').click()
    cy.get('.alert.alert-success').should('be.visible')
    cy.contains('Your address has been successfully inserted').should('be.visible')
});
    //ახალი მისამართის დამატება სავალდებული ველებით,ზუსტად იგივე მონაცემებით რაც დამატებული მაქვს.
    it('Manage Address Book',()=> {
    cy.contains('Manage Address Book').click()
    cy.get('[title="New Address"]').click()
    cy.get('#AddressFrm_firstname').type("nick")
    cy.get('#AddressFrm_lastname').type("chachanidze")
    cy.get('#AddressFrm_address_1').type("vazisubani")
    cy.get('#AddressFrm_city').type("tbilisi")
    cy.get('#AddressFrm_country_id').select("Georgia")//ამის არჩევამდე თბილისის ჩამოშლას ვერ ვაკეთებდი.
    cy.get('#AddressFrm_zone_id').select("Tbilisi")
    cy.get('#AddressFrm_postcode').type("1234") 
    cy.get('[title="Continue"]').click()
    cy.get('.alert.alert-success').should('be.visible')
    cy.contains('Your address has been successfully inserted').should('be.visible')
    })
//პაროლის შეცვლა
it('Change password',()=> {
    cy.contains('Change password').click()
    cy.get('#PasswordFrm_current_password').type('Nika!')
    cy.get('#PasswordFrm_password').type('Nick1234')
    cy.get('#PasswordFrm_confirm').type('Nick1234')
    cy.get('[title="Continue"]').click()
    cy.get('.alert.alert-success').should('be.visible')
    cy.contains('Success: Your password has been successfully updated.').should('be.visible')
})
//პაროლის შეცვლა მიმდინარე იდენტური პაროლით
it('Change password',()=> {
    cy.contains('Change password').click()
    cy.get('#PasswordFrm_current_password').type('Nick1234')
    cy.get('#PasswordFrm_password').type('Nick1234')
    cy.get('#PasswordFrm_confirm').type('Nick1234')
    cy.get('[title="Continue"]').click()
     cy.get('.alert.alert-success').should('be.visible') // აქ სხვა შედეგს ველოდი რაკი იდენტური პაროლი გამოვიყენე სამჯერ.
    cy.contains('Success: Your password has been successfully updated.').should('be.visible')
})

//მიმდინარე პაროლის შეცვლა და განმეორებით პაროლში განსხვავებული მონაცემის შეყვანა.
it('Change password',()=> {
    cy.contains('Change password').click()
    cy.get('#PasswordFrm_current_password').type('Nick1234')
    cy.get('#PasswordFrm_password').type('Nika!')
    cy.get('#PasswordFrm_confirm').type('Nika')
    cy.get('[title="Continue"]').click()
    cy.get('.alert.alert-error.alert-danger').should('be.visible')
    cy.contains('Oops, there is an error with information provided!').should('be.visible')
});




});