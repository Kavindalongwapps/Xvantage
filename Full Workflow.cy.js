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

         //Projects
        cy.get('[href="/projects"] > .q-btn__content').click(); // Click on the "Projects" link
        cy.wait(1000);

        cy.get('.col-auto > .bg-primary').click(); // Click on the "Create Project" button
        cy.get(':nth-child(3)>.q-field__inner>:nth-child(1)>.q-field__control-container').type("AAA Project"); // Enter project name
        cy.get(":nth-child(5)>.q-field__inner>:nth-child(1)>.q-field__control-container").type('Testing Project Description'); // Enter project description
        cy.get('.q-card__actions > .q-btn--standard').click(); // Click on the "Save" button
        cy.wait(1000);
        cy.get('.q-notification__message').should('have.text', 'Project created successfully'); // Verify that the project is created successfully
        cy.wait(2000);

        cy.get('.q-btn-group > :nth-child(2)').click(); //click Connections tab
        cy.get('.justify-between.items-center > .q-btn').click(); //Create new
        cy.get(':nth-child(3) > .q-item__section--main').click() //New Connection

        cy.get('.q-btn-group > .text-grey-8').click() //Available templates
        cy.wait(1500);
        cy.get(':nth-child(2)>.q-field__native').type('Test new')
        cy.wait(2000);
        cy.get('.shadow-2 > .q-img > .q-img__container > .q-img__image').click() //Select app

        cy.get(':nth-child(4)>:nth-child(1)>:nth-child(1)>:nth-child(1).q-field__control-container>.q-field__native').type('Test Connection') //Name
        cy.get(':nth-child(1)>:nth-child(2)>:nth-child(1)>:nth-child(1)>:nth-child(1).q-field__control-container>.q-field__native').type('Username') //Username
        cy.get(':nth-child(1)>:nth-child(2)>:nth-child(2)>:nth-child(1)>:nth-child(1)>:nth-child(1).q-field__control-container>.q-field__native').type('Password') //Password
        cy.get('.q-card__actions > .q-btn--standard').click() //Submit
        cy.get('.q-notification__message').should("have.text", 'Connection added successfully.') //Connection create verificaton
        cy.wait(4000)
  
        /*
        //Create Trigger//
        cy.get(':nth-child(3) > .q-btn__content > .block').click() //click Triggers tab
        cy.get('.justify-between.items-center > .q-btn').click() //Create New
        cy.get(':nth-child(4) > .q-item__section--main').click() //New Trigger
        cy.wait(2000)
        cy.get('.q-btn-group > .text-grey-8').click()
        cy.wait(2000)
        cy.get(':nth-child(2)>.q-field__native').type('Test new')
        cy.wait(2500);
        cy.get('.shadow-2 > .q-img > .q-img__container > .q-img__image').click() //Select template
        cy.wait(2000)
        cy.get(':nth-child(2)>.q-field__inner>.q-field__control>:nth-child(2)>.q-icon').clear().type("Test Trigger") // Enter trigger name
        cy.get('.q-select.q-mb-md > .q-field__inner > .q-field__control > .q-field__control-container > .q-field__native').click() //Connection
        cy.get('.q-item__section').click() //Select connection 
        cy.get(':nth-child(8)>.q-field__inner>:nth-child(1)>:nth-child(1)>:nth-child(1)').click() //Event
        cy.wait(1000);
        cy.get(':nth-child(2)>:nth-child(2)>.q-item__label').click() //Select When a subscriber is added to the list
        cy.get(':nth-child(1)>.q-field__inner>:nth-child(1)>:nth-child(2)>.q-field__native').type('test') // Type List_id
        cy.get('.q-card__actions > .q-btn--standard').click() //Save
        cy.get('.q-notification__message').should("have.text", 'Successfully created.') //Trigger create verification
        cy.wait(2000) */

        //Workflow//
        cy.get('.q-btn-group > :nth-child(1)').click(); //click Workflow tab
        cy.get('.justify-between.items-center > .q-btn').click() //Crete New
        cy.get(':nth-child(2) > .q-item__section--main').click() //New Workflow
        cy.wait(2000);  
        //cy.get(':nth-child(1)>:nth-child(2)>:nth-child(2)>:nth-child(1)>:nth-child(1)>:nth-child(1)>:nth-child(1).q-field__native').type('Type Workflow Prompt') //AI
        cy.get(':nth-child(3)>.q-field__inner>:nth-child(1)>:nth-child(1)>.q-field__native').type('Testing Workflow') //Title
        cy.get(':nth-child(5)>.q-field__inner>:nth-child(1)>:nth-child(1)>.q-field__native').type('Testing Workflow Description') //Description
        cy.get('.q-card__actions > .q-btn--standard').click() //Save Workflow
        cy.get('.q-notification__message').should("have.text", 'Successfully saved') //Workflow create verification
        cy.wait(2000) 
        

        //Trigger//
        cy.get('.q-mr-sm').click() //Click Edit Workflow
        cy.wait(1000);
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

        cy.get('.q-mb-sm > .q-btn > .q-btn__content').click() //Click Schedules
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

        //App Function//
        cy.get(":nth-child(2)>:nth-child(1)>:nth-child(2)>.q-btn>.q-btn__content>.q-icon").click({ force: true }); 
        cy.wait(1000);
        cy.get(':nth-child(1) > .q-item__section').click(); //Click App function
        cy.wait(1000);
        cy.get(':nth-child(2) > .q-btn > .q-btn__content > .block').click() //Select an app
        cy.get('.q-btn-group > .text-grey-8').click() //Available Templates
        cy.wait(1500);
        cy.get(':nth-child(2)>.q-field__native').type('Test new one')
        cy.wait(2000);
        cy.get('.shadow-2 > .q-img > .q-img__container > .q-img__image').click() //Select app 
        cy.wait(1000)
        cy.get('[style=""] > .q-field > .q-field__inner > .q-field__control > .q-field__control-container > .q-field__native').click({ multiple: true }) //Connection
        cy.wait(2000);
        cy.get('.q-item__section').click() //Testing connection
        cy.get(':nth-child(3) > .q-field > .q-field__inner > .q-field__control > .q-field__control-container > .q-field__native').click() //Action
        cy.wait(1000);
        cy.get(':nth-child(3)>:nth-child(2)>:nth-child(1).q-item__label').click() //Error Response
        cy.get('.q-mb-md > :nth-child(4)').click() //Click save
        cy.wait(2000);
        cy.get('.q-mb-md > .q-mr-xs').click() //Click exit
        cy.wait(1000);

        //Execution//
        cy.get('.q-mb-md > .q-mr-md').click() //Click Run Workflow
        cy.wait(2000);
        cy.get('.q-notification__message').should("have.text", 'Successfully executed the workflow')//Successfully executed the workflow
        cy.wait(1500);
        cy.get(':nth-child(3) > .q-tab__content > .q-tab__label').click() //Click Executions tab
        cy.wait(1500);
        cy.get('tbody > tr > :nth-child(5)').should('have.text',"Error") //Error Status verification
        cy.wait(1500);
        cy.get(':nth-child(2) > .q-tab__content > .q-tab__label').click() //Click Versions tab
        cy.wait(1000);
        cy.get(':nth-child(1) > :nth-child(1) > span > strong').should('have.text',"3")
        cy.wait(1000)

        cy.get('.q-header > .q-tabs > .q-tabs__content > :nth-child(1) > .q-tab__content > .q-tab__label').click() //Click workflow tab
        cy.wait(1000);
        cy.get(':nth-child(3)>:nth-child(1)>:nth-child(1)>:nth-child(1)>:nth-child(1)>:nth-child(3)>:nth-child(1)>:nth-child(2)>.q-icon').click({ force: true }); //Click app settings
        cy.get('.q-mr-sm').click() //Click Edit
        cy.get(':nth-child(3) > .q-field > .q-field__inner > .q-field__control > .q-field__control-container > .q-field__native').click() //Action
        cy.wait(1000);
        cy.get(':nth-child(1)>:nth-child(2)>:nth-child(1).q-item__label').click() //Select Text index endpoint
        cy.get('.q-mb-md > :nth-child(4)').click() //Click save
        cy.wait(2000);
        cy.get('.q-mb-md > .q-mr-xs').click() //Click exit
        cy.wait(1000);
        cy.get('.q-mb-md > :nth-child(4)').click() //Click save
        cy.wait(2000);
        cy.get('.q-mb-md > .q-mr-xs').click() //Click exit
        cy.wait(1000);

        //Execution//
        cy.get('.q-mb-md > .q-mr-md').click() //Click Run Workflow
        cy.wait(2000);
        cy.get('.q-notification__message').should("have.text", 'Successfully executed the workflow')//Successfully executed the workflow
        cy.wait(1500);
        cy.get(':nth-child(3) > .q-tab__content > .q-tab__label').click() //Click Executions tab
        cy.wait(1500);
        cy.get('.pa-32 > .q-mb-md > .q-btn').click() //Click Refresh
        cy.wait(2000);
        cy.get('tbody > :nth-child(1) > :nth-child(5)').should('have.text',"Completed") //Completed Status verification
        cy.wait(1500);


        cy.get(':nth-child(1) > .q-card > .card-content > div.row > .q-btn > .q-btn__content').click() //Click three dots
        cy.get('.q-list > :nth-child(3)').click() //Click delete
        cy.get(':nth-child(2)>:nth-child(2)>.q-field>.q-field__inner>.q-field__control>.q-field__control-container>.q-field__native').type('delete') //Type DELETE
        cy.get('.q-card__actions > .q-btn--standard').click() //Click confirm delete
        cy.get('.q-notification__message').should("have.text", 'Workflow deleted successfully') //Workflow delete verification
        cy.wait(2000);

  })
})