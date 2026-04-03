describe("Tenant Portal", () =>{

    it("Functions", ()=> {

        cy.viewport(1920, 1080);
        cy.visit("https://staging.xvantage.ai/auth/login");

        cy.get(':nth-child(2)>:nth-child(1).q-field__inner>:nth-child(1)>:nth-child(1)').type("kavinda@longwapps.com"); // Enter email
        cy.get(':nth-child(4)>:nth-child(1).q-field__inner>:nth-child(1)>:nth-child(1)').type("Testing@123"); // Enter password
        cy.get('.q-pt-sm > .q-btn > .q-btn__content').click(); // Click on the "Login " button
        cy.get('.text-title').should('have.text', "Dashboard"); // Verify that the dashboard is displayed
        cy.wait(1000);

        cy.get('[href="/tenant"]').click(); // Click on the "Tenant Portal" link
        cy.get('div.col > .text-title').should('have.text', "Tenant Portal"); // Verify that the tenant portal is displayed
        cy.wait(1000); 
        cy.get('.bg-primary > .q-btn__content').click(); // Click on the "New Organization" button
        cy.wait(1000);

        //Create New Organization//
        //Basic Info
        cy.get(":nth-child(3)>:nth-child(1)>:nth-child(1)>:nth-child(2)>.q-field__inner>:nth-child(1)>:nth-child(1)>.q-field__native").type("Testing Organization"); // Enter organization name
        
        //Contact Details
        cy.get(':nth-child(2) > .q-tab__content > .q-tab__label').click(); // Click on the "Contact Details" tab 
        cy.wait(1000);
        cy.get(":nth-child(2)>:nth-child(1)>:nth-child(1)>:nth-child(2)>.q-field__inner>:nth-child(1)>:nth-child(1)>.q-field__native").type("xvantage057@yopmail.com"); // Email Address
        //cy.get('[data-v-5a61647a=""][data-v-c878d080=""] > .q-select > .q-field__inner > .q-field__control > .q-field__control-container > .q-field__native').click({force: true});
        //cy.wait(1000);
        //cy.get(":nth-child(5)>:nth-child(1)>:nth-child(2)>:nth-child(6)>:nth-child(2)").click({force: true}); 
        cy.get(':nth-child(4)>:nth-child(2)>.q-field__inner>:nth-child(1)>:nth-child(1)>:nth-child(1)').type("0712345678")
        cy.get(":nth-child(5)>:nth-child(2)>.q-field__inner>:nth-child(1)>:nth-child(1)>:nth-child(1)").type("https://testing.com/"); // Website
        cy.get(":nth-child(6)>:nth-child(2)>.q-field__inner>:nth-child(1)>:nth-child(1)>:nth-child(1)").type("123 Testing Street"); // Address Line 1
        cy.get(":nth-child(7)>:nth-child(2)>.q-field__inner>:nth-child(1)>:nth-child(1)>:nth-child(1)").type("Suite 100"); // Address Line 2
        cy.get(":nth-child(8)>:nth-child(1)>:nth-child(2)>.q-field__inner>:nth-child(1)>:nth-child(1)>:nth-child(1)").type("New York"); // City
        cy.get(":nth-child(8)>:nth-child(2)>:nth-child(2)>.q-field__inner>:nth-child(1)>:nth-child(1)>:nth-child(1)").type("New York"); // State/Province
        cy.get(":nth-child(9)>:nth-child(1)>:nth-child(2)>.q-field__inner>:nth-child(1)>:nth-child(1)>:nth-child(1)").type("10001"); // Postal Code
        //cy.get(":nth-child(6)>:nth-child(2)>.q-field>.q-field__inner>.q-field__control>.q-field__control-container").click() // Country
        //cy.wait(1000);
        //cy.get('.q-virtual-scroll__content>:nth-child(9)>:nth-child(2)').click(); // Select the Sri Lanka from the dropdown


        //Admin User
        cy.get(':nth-child(3) > .q-tab__content > .q-tab__label').click(); // Click on the "Admin User" tab
        cy.wait(1000)
        cy.get(":nth-child(1)>:nth-child(1)>:nth-child(1)>:nth-child(2)>.q-field__inner>:nth-child(1)>:nth-child(1)>:nth-child(1)").type("First"); // First Name
        cy.get(".q-card__section>:nth-child(1)>:nth-child(2)>.q-field>.q-field__inner >.q-field__control >.q-field__control-container").type("Last"); // Last Name
        cy.get(".q-card__section>:nth-child(2)>.q-field>.q-field__inner >.q-field__control >.q-field__control-container").type("xvantage009@yopmail.com"); //Email

        //Subscription
        cy.get(':nth-child(4) > .q-tab__content > .q-tab__label').click(); // Click on the "Subscription" tab
        cy.get('.q-gutter-md > .q-field > .q-field__inner > .q-field__control > .q-field__control-container > .q-field__native').click(); // Click on the subscription dropdown
        cy.get('.q-virtual-scroll__content>:nth-child(2)>:nth-child(2)').click(); // Select the Professional
        cy.wait(1000)
        cy.get('.q-card__actions > .bg-primary > .q-btn__content > .block').click(); // Click on the "Create Organization" button
        cy.get('.q-notification__message').should('have.text',"Admin Email already exists") //Verify exist admin email
        cy.wait(1500)

        cy.get(':nth-child(3) > .q-tab__content > .q-tab__label').click(); // Click on the "Admin User" tab
        cy.wait(1000)
        cy.get(".q-card__section>:nth-child(2)>.q-field>.q-field__inner >.q-field__control >.q-field__control-container").clear().type("xvantage057@yopmail.com"); // Enter New Email Address
        cy.get('.q-card__actions > .bg-primary > .q-btn__content > .block').click(); // Click on the "Create Organization" button

        cy.get('.q-notification__message').should('have.text', 'Successfully created.'); // Verify that the organization is created successfully
        cy.wait(2000);
        cy.get('tbody > :nth-child(1) > :nth-child(2)').should('have.text', 'xvantage057@yopmail.com'); // Verify that the organization name is displayed in the list



        

    }) 
 

})