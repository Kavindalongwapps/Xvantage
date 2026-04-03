describe("User Management", () =>{

    it("Functions", ()=> {

        cy.viewport(1920, 1080);
        cy.visit("https://staging.xvantage.ai/auth/login");
        cy.wait(2000)

        cy.get(':nth-child(2)>:nth-child(1).q-field__inner>:nth-child(1)>:nth-child(1)').type("xvantage081@yopmail.com"); // Enter email
        cy.get(':nth-child(4)>:nth-child(1).q-field__inner>:nth-child(1)>:nth-child(1)').type("Testing@123"); // Enter password
        cy.get('.q-pt-sm > .q-btn > .q-btn__content').click(); // Click on the "Login " button
        cy.wait(1000);

        cy.get('[href="/users"]').click(); // Click on the "User Management" link
        cy.get('.text-title').should('have.text', "User Management"); // Verify that
        cy.wait(1500)
        cy.get('.q-page > :nth-child(1) > .q-btn').click(); // Click on the "Invite User" button
        cy.wait(1000)
        cy.get(':nth-child(1)>:nth-child(2)>.q-field__inner>:nth-child(1)>.q-field__control-container>.q-field__native').type("Xvantage")
        cy.get(':nth-child(1)>:nth-child(2)>:nth-child(2)>:nth-child(1)>:nth-child(1)>:nth-child(1)>.q-field__native').type("01")
        cy.get('.q-form>:nth-child(2)>:nth-child(2)>:nth-child(2)>:nth-child(1)>:nth-child(1)>:nth-child(1)>.q-field__native').type('xvantage01@yopmail.com')
        cy.wait(1000)

        cy.get('tr > :nth-child(1) > .q-field > .q-field__inner > .q-field__control > .q-field__control-container > .q-field__native').click()
        cy.get(':nth-child(5)>:nth-child(1)>:nth-child(2)>:nth-child(2)>:nth-child(2)').click()
        cy.wait(1000)
        cy.get('tr > :nth-child(2) > .q-field > .q-field__inner > .q-field__control > .q-field__control-container > .q-field__native').click()
        cy.get(':nth-child(5)>:nth-child(1)>:nth-child(2)>:nth-child(2)>:nth-child(2)').click()
        cy.wait(1000)
        cy.get(':nth-child(3) > .q-field > .q-field__inner > .q-field__control > .q-field__control-container > .q-field__native').click()
        cy.get(':nth-child(5)>:nth-child(1)>:nth-child(2)>:nth-child(2)>:nth-child(2)').click()
        cy.wait(1000)

        cy.get('.q-card__actions > .q-btn--standard > .q-btn__content > .block').click()




    })

})