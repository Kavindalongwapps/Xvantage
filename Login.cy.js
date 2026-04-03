describe("Login", () =>  {

    it("Login to Xvantage", () => {
        cy.viewport(1920, 1080);
        cy.visit("https://staging.xvantage.ai/auth/login");

        // Enter email and password
        cy.get(':nth-child(2)>:nth-child(1).q-field__inner>:nth-child(1)>:nth-child(1)').type("kavinda@longwapps.com"); // Enter email
        cy.get(':nth-child(4)>:nth-child(1).q-field__inner>:nth-child(1)>:nth-child(1)').type("Testing@123"); // Enter password
        cy.get('.q-pt-sm > .q-btn > .q-btn__content').click(); // Click on the "Login " button
        cy.wait(1500)
        cy.get('.text-title').should('have.text', "Dashboard"); // Verify that the dashboard is displayed
        cy.wait(2000);

        cy.get(':nth-child(13) > .q-btn > .q-btn__content').click(); // Click view all activity
        cy.wait(2000);
        cy.get('.q-card__section.row > .text-lg').should('have.text', 'All Activities'); // Verify view all activity button
        cy.get('.q-card__section.row > .q-btn > .q-btn__content').click(); // Close view all activity popup

        //Projects
        cy.get('[href="/projects"] > .q-btn__content').click(); // Click on the "Projects" link
        cy.wait(1000);

        //Search//
        cy.get(':nth-child(2)>.q-field__native').type("Cypress Testing") //Search project
        cy.wait(1500)
        cy.get('.text-lg').should('have.text', "Cypress Testing")
        cy.wait(1000)
        cy.get('.col-auto > .q-field > .q-field__inner > .q-field__control > .q-field__append > .q-icon').click() //Clear search words
        cy.wait(1000)
        cy.get(':nth-child(5) > .q-btn__content > .q-icon').click() //Pagination
        cy.wait(1000)
    
        cy.get('.col-auto > .bg-primary').click(); // Click on the "Create Project" button
        cy.get(':nth-child(3)>.q-field__inner>:nth-child(1)>.q-field__control-container').type("AAA Project"); // Enter project name
        cy.get(":nth-child(5)>.q-field__inner>:nth-child(1)>.q-field__control-container").type('Testing Project Description'); // Enter project description
        cy.get('.q-card__actions > .q-btn--standard').click(); // Click on the "Save" button
        cy.wait(1000);
        cy.get('.q-notification__message').should('have.text', 'Project created successfully'); // Verify that the project is created successfully
        cy.wait(2000);

        //Edit
        cy.get('.text-primary > .q-breadcrumbs__el').click()
        cy.get(':nth-child(1) > .q-card > .card-content > div.row > .q-btn > .q-btn__content').click(); 
        cy.get(':nth-child(1) > .q-item__section--main').click(); // Click on the project name
        cy.get(':nth-child(3)>.q-field__inner>:nth-child(1)>.q-field__control-container').clear().type("AAA Project"); // Edit project name
        cy.get(":nth-child(5)>.q-field__inner>:nth-child(1)>.q-field__control-container").clear().type('Testing Project Description'); //Edit description
        cy.get('.q-card__actions > .q-btn--standard').click(); // Click on the "Save" button
        cy.wait(1000);
        cy.get('.q-notification__message').should('have.text', 'Project updated successfully'); // Verify that the project is created successfully

        //Create project with duplicate name
        cy.wait(2000);
        cy.get('.col-auto > .bg-primary').click(); // Click on the "Create Project" button
        cy.get(':nth-child(3)>.q-field__inner>:nth-child(1)>.q-field__control-container').type("AAA Project"); // Enter project name  
        cy.get(":nth-child(5)>.q-field__inner>:nth-child(1)>.q-field__control-container").type('Testing Project Description'); // Enter project description
        cy.get('.q-card__actions > .q-btn--standard').click(); // Click on the "Save" button
        //cy.get('.q-notification__message').should('have.text', 'A project already exists with the same name'); // Verify that the error notification display successfully
        cy.get('.q-card__actions > .q-btn--flat > .q-btn__content').click(); //Cancel
        cy.wait(1500);

        //Delete project
        cy.get(':nth-child(1) > .q-card > .card-content > div.row > .q-btn > .q-btn__content').click(); // Click on the three dots
        cy.get(':nth-child(3) > .q-item__section--main').click(); // Click on the "Delete" option
        cy.wait(1000);
        cy.get(':nth-child(2)>:nth-child(2)>.q-field>.q-field__inner>.q-field__control>.q-field__control-container>.q-field__native').type("delete"); // confirm 'delete'
        cy.get('.q-card__actions > .q-btn--standard > .q-btn__content').click(); // Click on the "Ok" button
        cy.wait(1000);
        cy.get('.q-notification__message').should('have.text', 'Successfully deleted.'); // Verify that the project is deleted successfully
        cy.wait(2000);


    })

})