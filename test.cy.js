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
        .type("xvantage015@yopmail.com"); // Enter email
        cy.get(':nth-child(4)>:nth-child(1).q-field__inner>:nth-child(1)>:nth-child(1)')
        .type("Testing#123"); // Enter password
        cy.get('.q-pt-sm > .q-btn > .q-btn__content').click(); // Click on the "Login" button

        // Verify that the dashboard is displayed
        cy.get('.text-title').should('have.text', "Dashboard");

        // Click on the "Projects" link
        cy.get('[href="/projects"]').click();
        cy.wait(1000);

        // Click "Open Project"
        cy.get(':nth-child(3) > .q-card > .card-actions > .q-btn > .q-btn__content').click();
        cy.wait(1000);

        // Click on the "Workflow" tab
        cy.get('tbody > :nth-child(2) > :nth-child(3)').click();
        cy.wait(2000);

        // Optional: Uncomment these if you need edit actions
        cy.get('.q-mr-sm > .q-btn__content').click(); // Edit
        cy.wait(2000)
        cy.get(":nth-child(2)>:first-child>.w-card>.q-card >.q-card__section>.col>.row>.hover-icons>.q-icon").click({ force: true })
        //cy.get(':nth-child(2)>:nth-child(1)>.w-card>.q-card>.q-card__section>.col>.row>.hover-icons').click();
        cy.wait(1000);

        cy.get(".q-pa-md>:nth-child(1)>.q-field>.q-field__inner>.q-field__control>.q-field__control-container").clear().type("Test Trigger") // Enter trigger name
        cy.wait(1000);
        cy.get('[step="1"] > .q-field > .q-field__inner > .q-field__control > .q-field__control-container > .q-field__native').click()
        cy.get(":nth-child(1)>:nth-child(2)>.q-item__label").click() //Select schedule
        cy.wait(1000);

        cy.get(':nth-child(3) > .q-select > .q-field__inner > .q-field__control > .q-field__control-container > .q-field__native').click()
        cy.get(':nth-child(1)>:nth-child(2)>.q-item__label').click()
        cy.wait(1000);

        cy.get(':nth-child(4)>.q-field__inner>.q-field__control>.q-field__control-container').type("20")
        cy.get(':nth-child(4) > .q-btn__content').click() // Click Save


  });

});
