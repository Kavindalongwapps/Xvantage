describe("Login", () =>  {

    it("Login to Xvantage", () => {
        cy.viewport(1920, 1080);
        cy.visit("https://staging.xvantage.ai/auth/login");

        // Enter email and password
        cy.get(':nth-child(2)>:nth-child(1).q-field__inner>:nth-child(1)>:nth-child(1)').type("xvantage060@yopmail.com"); // Enter email
        cy.get(':nth-child(4)>:nth-child(1).q-field__inner>:nth-child(1)>:nth-child(1)').type("Testing@123"); // Enter password
        cy.get('.q-pt-sm > .q-btn > .q-btn__content').click(); // Click on the "Login " button
        cy.wait(1500)

        cy.get('[href="/projects"]').click(); // Click on the "Projects" link
        cy.wait(1500)
        cy.get(':nth-child(4) > .q-card > .card-content > div.row > .q-btn > .q-btn__content').click(); // Click on the "Project Details" button
        cy.wait(1500)
        cy.get(':nth-child(2) > .q-item__section--main').click();
        cy.wait(1500)
        cy.get('.q-mb-lg > .q-field > .q-field__inner > .q-field__control > .q-field__control-container > .q-field__native').click();
        cy.wait(1500)
        cy.get('.q-menu>:nth-child(2)>:nth-child(1)>:nth-child(2)').click()
        cy.wait(1500)
        cy.get('.q-card__actions > .q-btn--standard').click(); // Click continue

        //Workflows
        cy.get(':nth-child(1) > .q-tree > .q-tree__node > .q-tree__node-header > .q-checkbox > .q-checkbox__inner > .q-checkbox__bg').click(); // Click on the first workflow

        //Connections
        cy.get(':nth-child(2) > .q-tree > .q-tree__node > .q-tree__node-header > .q-checkbox > .q-checkbox__inner > .q-checkbox__bg').click(); // Click on the first connection

        //Triggers
        cy.get(':nth-child(3) > .q-tree > .q-tree__node > .q-tree__node-header > .q-checkbox > .q-checkbox__inner > .q-checkbox__bg').click(); // Click on the first trigger

        cy.wait(1500)
        cy.get('.q-card__actions > .bg-primary').click(); // Click on the "Deploy Project" button
        cy.wait(1000)
        //cy.get('.q-notification__message').should('contain', 'Successfully Deployed'); // Verify success message



        //Duplicate Connection, Triggers or DB connections validation

        cy.wait(1500)
        cy.get(':nth-child(4) > .q-card > .card-content > div.row > .q-btn > .q-btn__content').click(); // Click on the "Project Details" button
        cy.wait(1500)
        cy.get(':nth-child(2) > .q-item__section--main').click();
        cy.wait(1500)
        cy.get('.q-mb-lg > .q-field > .q-field__inner > .q-field__control > .q-field__control-container > .q-field__native').click();
        cy.wait(1500)
        cy.get('.q-menu>:nth-child(2)>:nth-child(1)>:nth-child(2)').click()
        cy.wait(1500)
        cy.get('.q-card__actions > .q-btn--standard').click(); // Click continue

        //Workflows
        cy.get(':nth-child(1) > .q-tree > .q-tree__node > .q-tree__node-header > .q-checkbox > .q-checkbox__inner > .q-checkbox__bg').click(); // Click on the first workflow

        //Connections
        cy.get(':nth-child(2) > .q-tree > .q-tree__node > .q-tree__node-header > .q-checkbox > .q-checkbox__inner > .q-checkbox__bg').click(); // Click on the first connection

        //Triggers
        cy.get(':nth-child(3) > .q-tree > .q-tree__node > .q-tree__node-header > .q-checkbox > .q-checkbox__inner > .q-checkbox__bg').click(); // Click on the first trigger

        cy.wait(1500)
        cy.get('.q-card__actions > .bg-primary').click(); // Click on the "Deploy Project" button
        cy.wait(1500)

        cy.get('.q-notification__message').should('contain', 'Deployment failed: Some items already exist and are causing duplication. Please remove or ignore all duplicates before proceeding with the deployment.'); // Verify success message

        cy.get('.q-form > :nth-child(1) > .q-icon').click(); // Close the popup


        cy.get(':nth-child(1) > .q-field > .q-field__inner > .q-field__control > .q-field__control-container > .q-field__native').click();
        cy.wait(1500)
        cy.get('.q-menu>:nth-child(2)>:nth-child(2)>:nth-child(2)>:nth-child(1)').click() //Click staging environment
        cy.wait(3000)

        cy.get('[href="/projects"]').click(); // Click on the "Projects" link
        cy.get(':nth-child(3) > .q-card > .card-content > div.row > .q-btn > .q-btn__content').click(); // Click on the "Project Details" button
        cy.wait(1500)
        cy.get('.q-list > :nth-child(3)').click(); //Click delete
        cy.get(':nth-child(2)>:nth-child(2)>.q-field>.q-field__inner>.q-field__control>.q-field__control-container>.q-field__native').type('delete') //Type DELETE
        cy.get('.q-card__actions > .q-btn--standard').click() //Click confirm delete
        cy.get('.q-notification__message').should("have.text", 'Workflow deleted successfully') //Workflow delete verification
        cy.wait(2000);

    })
});