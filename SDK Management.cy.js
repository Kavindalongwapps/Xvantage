describe("SDK Management", () =>  {

   /* it("Your Custom Connectors", () => {
        cy.viewport(1920, 1080);
        cy.visit("https://staging.xvantage.ai/auth/login");

        // Enter email and password
        cy.get(':nth-child(2)>:nth-child(1).q-field__inner>:nth-child(1)>:nth-child(1)').type("kavinda@longwapps.com"); // Enter email
        cy.get(':nth-child(4)>:nth-child(1).q-field__inner>:nth-child(1)>:nth-child(1)').type("Testing@123"); // Enter password
        cy.get('.q-pt-sm > .q-btn > .q-btn__content').click(); // Click on the "Login " button
        cy.get('.text-title').should('have.text', "Dashboard"); // Verify that the dashboard is displayed
        cy.wait(2000);

        //SDK Management//
        cy.get('[href="/sdk-management"]').click(); // Click on the "SDK Management" link
        cy.wait(1000);
        cy.get('.text-title').should('have.text', 'SDK Connectors'); // Verify that the SDK Connectors page is displayed
        cy.get('.bg-primary').click(); //Create New
        cy.get(':nth-child(1) > .q-item__section--main').click(); //Custom Connector
        cy.get('.col>:nth-child(2)>.q-field__inner>:nth-child(1)>:nth-child(1)>.q-field__native').type('Zero Connector 001'); // Enter connector name
        cy.get('.col>:nth-child(4)>.q-field__inner>:nth-child(1)>:nth-child(1)>.q-field__native').type('This is a test connector'); // Enter connector description
        cy.wait(1000);

        //Upload Image
        cy.get('.q-avatar--square > .q-avatar__content').click(); // Click on the upload icon
        cy.wait(2000);
        const yourFixturePath = 'testimage.jpg';
        cy.wait(2000);
        cy.get("input[type='file']").attachFile(yourFixturePath)
        cy.wait(2000);

        cy.get('div.row > :nth-child(1) > :nth-child(1) > .q-mr-sm > .q-btn__content > .q-icon').click(); //Zoom in photo
        cy.wait(1000);
        //cy.get(':nth-child(2) > div.row > :nth-child(1) > :nth-child(1) > :nth-child(2)').click({ force: true }); //Zoom out photo
        cy.wait(1000);

        cy.get('.q-card > .q-card__actions > .q-btn--standard').click(); //Click Select

        cy.get(':nth-child(3) > .q-btn-group > .text-grey-8').click(); //Raw Definition
        cy.get('.q-card__actions > .q-btn--standard').click(); //Click Connector

        cy.wait(8000);
        cy.get('.q-notification__message').should('have.text', 'Connector created successfully'); // Verify that the connector is created successfully

        cy.wait(2000);
        cy.get(':nth-child(5) > .q-btn__content').click(); //Pagination next button 
        cy.get(':nth-child(9) > .q-card > .q-card__section > .no-wrap > div.row > .q-btn > .q-btn__content').click(); // Click on the three dots

        cy.wait(1000);
        cy.get('.q-list > :nth-child(1)').click(); // Click on the "Edit" option
        cy.get('.col>:nth-child(2)>.q-field__inner>:nth-child(1)>:nth-child(1)>.q-field__native').clear().type('Test Connector 001');
        cy.wait(1000);
        cy.get('.q-card__actions > .q-btn--standard').click(); //Click Update
        cy.wait(2000);
        cy.get('.q-notification__message').should('have.text', 'A connector already exists with the same name'); // Verify that the connector rename with already existing name error
        cy.wait(1000);
        cy.get('.col>:nth-child(2)>.q-field__inner>:nth-child(1)>:nth-child(1)>.q-field__native').clear().type('Zero Connector 001');
        cy.get('.q-card__actions > .q-btn--standard').click(); //Click Update

        cy.wait(2000); 
        cy.get(':nth-child(9) > .q-card > .q-card__section > .no-wrap > div.row > .q-btn > .q-btn__content').click(); // Click on the three dots
        cy.wait(1000);
        cy.get('.q-list > :nth-child(2)').click(); // Click on the "Delete" option
        cy.wait(1000);
        cy.get(':nth-child(2)>:nth-child(2)>.q-field>.q-field__inner>.q-field__control >.q-field__control-container>.q-field__native ').type('delete'); // confirm 'delete'
        cy.get('.q-card__actions > .q-btn--standard > .q-btn__content').click(); // Click on the "Delete" button
        cy.wait(2000);


    }) */

    it("Available Templates", () => {
        cy.viewport(1920, 1080);
        cy.visit("https://staging.xvantage.ai/auth/login");

        // Enter email and password
        cy.get(':nth-child(2)>:nth-child(1).q-field__inner>:nth-child(1)>:nth-child(1)').type("kavinda@longwapps.com"); // Enter email
        cy.get(':nth-child(4)>:nth-child(1).q-field__inner>:nth-child(1)>:nth-child(1)').type("Testing@123"); // Enter password
        cy.get('.q-pt-sm > .q-btn > .q-btn__content').click(); // Click on the "Login " button
        cy.get('.text-title').should('have.text', "Dashboard"); // Verify that the dashboard is displayed
        cy.wait(2000);

        //SDK Management//
        cy.get('[href="/sdk-management"]').click(); // Click on the "SDK Management" link
        cy.wait(1000);
        cy.get('.text-title').should('have.text', 'SDK Connectors'); // Verify that the SDK Connectors page is displayed
        cy.get('.text-grey-8 > .q-btn__content > .block').click(); //Available Templates tab
        cy.wait(1500);
        cy.get('div.items-start > .bg-primary').click(); //Create New
        cy.get(':nth-child(1) > .q-item__section--main').click(); //Template
        cy.get('.col>:nth-child(2)>.q-field__inner>:nth-child(1)>:nth-child(1)>.q-field__native').type('Zero Connector 002'); // Enter connector name
        cy.get('.col>:nth-child(4)>.q-field__inner>:nth-child(1)>:nth-child(1)>.q-field__native').type('This is a test connector'); // Enter connector description
        cy.wait(1000);

        //Upload Image
        cy.get('.q-avatar--square > .q-avatar__content').click(); // Click on the upload icon
        cy.wait(2000);
        const yourFixturePath = 'testimage.jpg';
        cy.wait(2000);
        cy.get("input[type='file']").attachFile(yourFixturePath)
        cy.wait(2000);

        cy.get('div.row > :nth-child(1) > :nth-child(1) > .q-mr-sm > .q-btn__content > .q-icon').click(); //Zoom in photo
        cy.wait(1000);
        //cy.get(':nth-child(2) > div.row > :nth-child(1) > :nth-child(1) > :nth-child(2)').click({ force: true }); //Zoom out photo
        cy.wait(1000);

        cy.get('.q-card > .q-card__actions > .q-btn--standard').click(); //Click Select

        cy.wait(2000);
        cy.get(':nth-child(8)>:nth-child(1)>:nth-child(1)>:nth-child(1)>.q-field__native').click()
        cy.wait(1000);
        cy.get(':nth-child(5)>:nth-child(2)>.q-item__label').click(); 

        cy.get(':nth-child(3) > .q-btn-group > .text-grey-8').click(); //Raw Definition
        cy.get('.q-card__actions > .q-btn--standard').click(); //Click Connector

        cy.wait(8000);
        cy.get('.q-notification__message').should('have.text', 'Connector created successfully'); // Verify that the connector is created successfully

        cy.wait(2000);
        cy.get('.text-grey-8 > .q-btn__content > .block').click();
        cy.get(':nth-child(5) > .q-btn__content').click(); //Pagination next button
        cy.wait(3000);
        cy.get(':nth-child(13) > .q-card > .q-card__section > .no-wrap > div.row > .q-btn > .q-btn__content').click(); // Click on the three dots

        cy.wait(1000);
        cy.get('.q-list > :nth-child(1)').click(); // Click on the "Edit" option
        cy.get('.col>:nth-child(2)>.q-field__inner>:nth-child(1)>:nth-child(1)>.q-field__native').clear().type('New SDK');
        cy.wait(1000);
        cy.get('.q-card__actions > .q-btn--standard').click(); //Click Update
        cy.wait(3000);
        cy.get('.q-notification__message').should('have.text', 'A connector already exists with the same name'); // Verify that the connector rename with already existing name error
        cy.get('.col>:nth-child(2)>.q-field__inner>:nth-child(1)>:nth-child(1)>.q-field__native').clear().type('Zero Connector 002');
        cy.get('.q-card__actions > .q-btn--standard').click(); //Click Update

    


    }) 

})