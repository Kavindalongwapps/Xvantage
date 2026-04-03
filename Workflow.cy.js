Cypress.on('uncaught:exception', (err) => {
  // Ignore ResizeObserver loop errors
  if (err.message.includes('ResizeObserver loop completed with undelivered notifications')) {
    return false; // prevent Cypress from failing the test
  }
});


describe("Workflow", () => {

  it("Functions", () => {

        cy.viewport(1920, 1080);
        cy.visit("https://staging.xvantage.ai/auth/login");

        // Enter email and password
        cy.get(':nth-child(2)>:nth-child(1).q-field__inner>:nth-child(1)>:nth-child(1)')
        .type("xvantage081@yopmail.com"); // Enter email
        cy.get(':nth-child(4)>:nth-child(1).q-field__inner>:nth-child(1)>:nth-child(1)')
        .type("Testing@123"); // Enter password
        cy.get('.q-pt-sm > .q-btn > .q-btn__content').click(); // Click on the "Login" button

        // Verify that the dashboard is displayed
        cy.get('.text-title').should('have.text', "Dashboard");

        // Click on the "Projects" link
        cy.get('[href="/projects"]').click();
        cy.wait(1000);

        // Click "Open Project"
        cy.get(':nth-child(1) > .q-card > .card-actions > .q-btn').click();
        cy.wait(1000);

      

        cy.get('tbody > :nth-child(1) > :nth-child(3)').click();
        cy.wait(2000);
    
        cy.get('.q-mr-sm > .q-btn__content').click(); // Edit
        cy.wait(2000)
        

        //Trigger//
        cy.get(":nth-child(2)>:first-child>.w-card>.q-card >.q-card__section>.col>.row>.hover-icons>.q-icon").click({ force: true })
        //cy.get(':nth-child(2)>:nth-child(1)>.w-card>.q-card>.q-card__section>.col>.row>.hover-icons').click({ force: true })
        cy.wait(1000);

        cy.get(".q-pa-md>:nth-child(1)>.q-field>.q-field__inner>.q-field__control>.q-field__control-container").clear().type("Test Trigger") // Enter trigger name
        cy.wait(1000);
        cy.get('[step="1"] > .q-field > .q-field__inner > .q-field__control > .q-field__control-container > .q-field__native').click()
        cy.get(":nth-child(2)>:nth-child(2)>.q-item__label").click() //Select schedule
        cy.wait(1000);

        cy.get(':nth-child(3) > .q-select > .q-field__inner > .q-field__control > .q-field__control-container > .q-field__native').click()
        cy.get(':nth-child(2)>:nth-child(2)>.q-item__label').click() //Select Frequency
        cy.wait(1000);
        //cy.get('.q-table--col-auto-width > .row > :nth-child(3)').click() //Delete previouse time

        cy.get('.q-mb-sm > .q-btn > .q-btn__content').click() // Click Schedules
        cy.wait(1000);
        cy.get('.q-mb-md > .q-field > .q-field__inner > .q-field__control > .q-field__append > .q-icon').click()
        cy.wait(1000);

        
        cy.get('.q-card>:nth-child(1)>:nth-child(2)>.q-field>.q-field__inner>.q-field__control>:nth-child(1)>.q-field__native').clear().type("13:29") //Select time
        cy.get(':nth-child(2) > :nth-child(2) > .q-field > .q-field__inner > .q-field__control').click()
        cy.get('.q-field__input').type("local") //Type Time Zone
        cy.wait(1000);
        cy.get('.q-item__label').click() //Select Local Time Zone
        cy.get('.bg-primary > .q-btn__content').click() // Click Save

        cy.get(':nth-child(4) > .q-btn__content').click() // Click Save Trigger


        /*  //API Call//
        cy.get(":nth-child(2)>:nth-child(1)>:nth-child(2)>.q-btn>.q-btn__content>.q-icon").click({ force: true }); 
        cy.wait(1000);
        cy.get(':nth-child(3) > .q-item__section').click(); //Click API Call
        cy.wait(1000); 
  
        //cy.get(':nth-child(1) > :nth-child(1) > .q-field > .q-field__inner > .q-field__control').clear().type("Register User")
        
        //cy.get('.q-pa-md>:nth-child(2)>.q-field>.q-field__inner>.q-field__control>.q-field__control-container').click({ force: true })
        cy.wait(1000);
        //cy.get('.q-virtual-scroll__content>:nth-child(2)>:nth-child(2)').click() //Select API method 
        cy.get(':nth-child(4)>:nth-child(1)>.q-field__inner>.q-field__control>:nth-child(2)').type("https://jsonplaceholder.typicode.com/posts") // Enter API URL

       //Headers
        cy.get(':nth-child(6) > .q-btn > .q-btn__content > .block').click()
        cy.get(':nth-child(6)>:nth-child(1)>.q-field>.q-field__inner>.q-field__control>.q-field__control-container').type("Content-Type") // Enter header key
        cy.get(':nth-child(2)>:nth-child(1)>.q-field__inner>.q-field__control>:nth-child(2)').type("application/json") // Enter header key
        cy.wait(2000);
        cy.get(':nth-child(9) > .ace_editor > .ace_scroller > .ace_content').type(`{
                "name": "John Doe",
                "email": "john@example.com",
                "role": "user"
              `) // Enter request body


        cy.get(':nth-child(11) > .text-primary').click() // Request body schema
        cy.get('.q-py-none > .b-a-1 > .ace_editor > .ace_scroller > .ace_content').type(`{
                "name": "John Doe",
                "email": "john@example.com",
                "role": "user"
              `); 

         cy.wait(2000);
         cy.get('.q-card__actions > .q-btn > .q-btn__content').click()
         cy.get('.q-mb-md > :nth-child(4)')// Click Save 


         //Check Execution//
         cy.wait(50000);
         cy.reload();
         cy.get(':nth-child(3) > .q-tab__content').click() // Click on Execution tab
         cy.wait(1000);
         cy.get('tbody > :nth-child(1) > :nth-child(4)').should('contain.text', '2025-08-22 02:14') // Verify Execution run properly */

        cy.get(":nth-child(2)>:nth-child(1)>:nth-child(2)>.q-btn>.q-btn__content>.q-icon").click({ force: true }); 
        cy.wait(1000);
        cy.get(':nth-child(1) > .q-item__section').click(); //Click App Function
        cy.wait(1000);
        cy.get(':nth-child(2) > .q-btn > .q-btn__content > .block').click() //Click
        cy.wait(3000);
        cy.get('.text-grey-8 > .q-btn__content > .block').click() //Available Templates 
        cy.get(':nth-child(2)>.q-field__native').type('Trello') //Search app
        cy.wait(3000);
        cy.get('.shadow-2 > .q-img > .q-img__container > .q-img__image').click() //Select app
        cy.wait(2000);
        cy.get(':nth-child(2) > .q-field > .q-field__inner > .q-field__control > .q-field__control-container > .q-field__native').click()
        cy.wait(1500);
        cy.get('.q-item__label').click() //Select Trello Connection
        cy.wait(1000);
        cy.get(':nth-child(3) > .q-field > .q-field__inner > .q-field__control > .q-field__control-container > .q-field__native').click() //Select Action
        cy.wait(3000);
        cy.get(':nth-child(10)>:nth-child(2)>.q-item__label').click() //Select Create a label on a board action
        cy.wait(1000);
        cy.get(':nth-child(1)>:nth-child(2)>:nth-child(1)>.q-field__inner >.q-field__control>:nth-child(2)').type("0aUdSr4M") // ID
        cy.get(':nth-child(2)>:nth-child(2)>:nth-child(1)>.q-field__inner >.q-field__control>:nth-child(2)').type("Test Label") // Name
        cy.get(':nth-child(3)>:nth-child(2)>:nth-child(1)>.q-field__inner >.q-field__control>:nth-child(2)').type("lime") // Color

        cy.get(':nth-child(4) > .q-btn__content').click() // Click Save

        cy.get(":nth-child(2)>:nth-child(1)>:nth-child(2)>.q-btn>.q-btn__content>.q-icon").click({ force: true }); 
        cy.wait(1000);
        cy.get(':nth-child(2) > .q-item__section').click(); //Select TriggerWorkflow
        cy.wait(2000);
        cy.get(':nth-child(3)>:nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>:nth-child(1)>.q-field__native').click() //Click
        cy.wait(1000);
        cy.get(':nth-child(2)>:nth-child(2)>.q-item__label').click() //Click

        cy.get('.q-mb-md > :nth-child(4)').click() // Click Save
        cy.wait(1000);
        cy.get('.q-mb-md > .q-mr-xs').click() // Click Exit
        cy.wait(1000);
        cy.get('.q-mb-md > .q-mr-md').click() //Click Run
        cy.wait(5000);
        cy.get('.q-notification__message').should("have.text", 'Successfully executed the workflow') //Workflow execution verification
        cy.wait(3000);
        cy.get(':nth-child(3) > .q-tab__content').click() //Click Executions
        cy.wait(2000);
        cy.get('tbody > :nth-child(1) > :nth-child(5)').should('contain.text', 'Completed') // Verify Execution run properly
        cy.wait(1000);

        cy.get(':nth-child(3) > .q-breadcrumbs__el').click() // Click on the workflow name to go back
        cy.wait(2000);
        cy.get('tbody > :nth-child(2) > :nth-child(1)').click() // Click on the second workflow
        cy.wait(2000);
        cy.get(':nth-child(3) > .q-tab__content').click() //Click Executions
        cy.wait(2000);
        cy.get('tbody > :nth-child(1) > :nth-child(5)').should('contain.text', 'Completed') // Verify Execution run properly & TriggerWorkflow node working properly
        cy.wait(1000);

    });

});