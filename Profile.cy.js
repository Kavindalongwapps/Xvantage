describe("Login", () =>  {

    it("Login to Xvantage", () => {
        cy.viewport(1920, 1080);
        cy.visit("https://staging.xvantage.ai/auth/login");

        // Enter email and password
        cy.get(':nth-child(2)>:nth-child(1).q-field__inner>:nth-child(1)>:nth-child(1)').type("kavinda@longwapps.com"); // Enter email
        cy.get(':nth-child(4)>:nth-child(1).q-field__inner>:nth-child(1)>:nth-child(1)').type("Testing@123"); // Enter password
        cy.get('.q-pt-sm > .q-btn > .q-btn__content').click(); // Click on the "Login " button
        cy.get('.text-title').should('have.text', "Dashboard"); // Verify that the dashboard is displayed
        cy.wait(2000);

        //My Profile
        cy.get('.q-avatar__content > .q-img > .q-img__container > .q-img__image').click({force: true})
        cy.get('div.row > :nth-child(2) > .q-btn > .q-btn__content').click()
        cy.wait(1000)

        cy.get('.col-12 > .q-btn').click(); //Edit
        cy.get(':nth-child(2)>:nth-child(2)>:nth-child(1)>:nth-child(1)>:nth-child(1).q-field__control-container>.q-field__native').clear().type('Kavinda') //First name
        cy.get(':nth-child(3)>:nth-child(2)>:nth-child(1)>:nth-child(1)>:nth-child(1).q-field__control-container>.q-field__native').clear().type('Sandalanka') //Last name
        cy.wait(1000)

        cy.get('.q-btn__content > .cursor-pointer').click()
         const yourFixturePath = 'testimage.jpg';
        cy.get("input[type='file']").attachFile(yourFixturePath) //Profile picture upload  
        cy.wait(1500)

        cy.get('.q-select > .q-field__inner > .q-field__control').click()
        cy.wait(1000)
        cy.get(':nth-child(13)>:nth-child(3)').scrollIntoView()
        cy.wait(1000)

        cy.get(':nth-child(13)>:nth-child(3)').click()
        cy.wait(1000)
        cy.get(':nth-child(4)>:nth-child(2)>.q-field__inner>:nth-child(1)>.q-field__control-container>.q-field__native').type("0712345678")

        cy.get('.q-btn--standard').click() //Save
        cy.wait(1500);
        cy.get('.q-notification__message').should("have.text", 'Profile updated successfully!')

        ///Privacy & Security///
        cy.get('.q-tab--inactive > .q-tab__content').click()
        cy.wait(1000);
        cy.get('.q-pt-none > .q-btn').click() //Change password

        //Current password is incorrect
        cy.wait(1500)
        cy.get(':nth-child(3)>:nth-child(1)>:nth-child(1)>:nth-child(1)>:nth-child(1).q-field__native').type("Testing*123");
        cy.wait(1000);
        cy.get(':nth-child(5)>:nth-child(1)>:nth-child(1)>:nth-child(1)>:nth-child(1).q-field__native').type("Testing@123");
        cy.wait(1000);
        cy.get(':nth-child(8)>:nth-child(1)>:nth-child(1)>:nth-child(1)>:nth-child(1).q-field__native').type("Testing@123");
        cy.wait(1000);
        cy.get('.q-card__actions > .q-btn > .q-btn__content').click()
        cy.wait(1000);
        cy.get('.q-notification__message').should('have.text', "Current password is incorrect")
        cy.wait(5000)

        //New password is same as the current password
        cy.get(':nth-child(3)>:nth-child(1)>:nth-child(1)>:nth-child(1)>:nth-child(1).q-field__native').clear().type("Testing@123");
        cy.get('.q-card__actions > .q-btn > .q-btn__content').click()
        cy.wait(1000);
        cy.get('.q-notification__message').should('have.text', "New password cannot be the same as the current password.")

        //Successfully change password
        cy.wait(1500)
        cy.get(':nth-child(5)>:nth-child(1)>:nth-child(1)>:nth-child(1)>:nth-child(1).q-field__native').clear().type("Testing#123");
        cy.wait(1000);
        cy.get(':nth-child(8)>:nth-child(1)>:nth-child(1)>:nth-child(1)>:nth-child(1).q-field__native').clear().type("Testing#123");
        cy.get('.q-card__actions > .q-btn > .q-btn__content').click()
        cy.wait(2000);
        cy.url().should('eq', 'https://staging.xvantage.ai/auth/login')


    })

})