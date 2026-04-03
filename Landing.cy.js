describe('Home', () => {
    it('Menu bar', () => {
      cy.viewport(1475, 750)

      cy.visit("https://xvantage.ai/")

      cy.wait(5000)

      //products section
      cy.get('.nav-btn > :nth-child(1) > .q-btn').click()

      cy.get('.q-card__section > .q-list > :nth-child(1)').click()

      cy.url().should('equal', 'https://xvantage.ai/features')

      cy.get('.nav-btn > :nth-child(1) > .q-btn').click()

      cy.get('.q-card__section > .q-list > :nth-child(2)').click()

      cy.url().should('equal', 'https://xvantage.ai/integration')

      cy.get('.nav-btn > :nth-child(1) > .q-btn').click()

      cy.get('.q-card__section > .q-list > :nth-child(3)').click()

      cy.url().should('equal', 'https://xvantage.ai/security-compliance')

      cy.get('.nav-btn > :nth-child(1) > .q-btn').click()

      cy.get('.q-card__section > .q-list > :nth-child(4)').click()

      cy.url().should('equal', 'https://xvantage.ai/roadmap')

      cy.get('.nav-btn > :nth-child(1) > .q-btn').click()

      cy.get('.q-card__section > .q-list > :nth-child(5)').click()

      cy.url().should('equal', 'https://xvantage.ai/changelog')

      cy.get('.nav-btn > :nth-child(1) > .q-btn').click()

      cy.get('.q-card__section > .q-list > :nth-child(6)').click()

      cy.url().should('equal', 'https://xvantage.ai/requestdemo')

      cy.wait(3000)

      //docs section

      cy.get('.nav-btn > :nth-child(2) > .q-btn').click()

      cy.get(':nth-child(1) > .q-item__section').click()

      cy.url().should('equal', 'https://xvantage.ai/gettingstarted')

      cy.get('.nav-btn > :nth-child(2) > .q-btn').click()

      cy.get(':nth-child(2) > .q-item__section ').click()

      cy.url().should('equal', 'https://xvantage.ai/apireference')

      cy.get('.nav-btn > :nth-child(2) > .q-btn').click()

      cy.get(':nth-child(3) > .q-item__section ').click()

      cy.url().should('equal', 'https://xvantage.ai/developerguides')

      cy.get('.nav-btn > :nth-child(2) > .q-btn').click()

      cy.get(':nth-child(4) > .q-item__section ').click()

      cy.url().should('equal', 'https://xvantage.ai/sdk-libraries')

      cy.wait(1000)

      cy.get('.nav-btn > :nth-child(2) > .q-btn').click()

      cy.get(':nth-child(5) > .q-item__section ').click()

      cy.url().should('equal', 'https://xvantage.ai/bestpractices')

      cy.wait(1000)

      cy.get('.nav-btn > :nth-child(2) > .q-btn').click()

      cy.get(':nth-child(6) > .q-item__section ').click()

      cy.url().should('equal', 'https://xvantage.ai/troubleshooting')

      cy.wait(3000)


    })

   it('body', () => {
    cy.viewport(1475, 750)

    cy.visit("https://xvantage.ai/")

    cy.wait(5000)
    
    cy.get('.nav-btn > :nth-child(1) > .q-btn > .q-btn__content > .block')
    .should('have.css', 'font-weight', '600')
    .should('have.css', 'font-size', '14px')
    .should('have.css', 'color', 'rgb(255, 255, 255)')

    cy.get('.hero-content > .sub-title')
    .should('have.css', 'font-family', 'Poppins')
    .should('have.css', 'font-size', '35px')
    .should('have.css', 'color', 'rgb(151, 71, 255)')

    cy.get('.title')
    .should('have.css', 'font-weight', '800')
    .should('have.css', 'font-size', '80px')
    .should('have.css', 'color', 'rgb(255, 255, 255)')

    cy.get('.grid-layout-1 > .grid-item-txt > .q-card > .q-card__section > .text-secondary')
    .should('have.css', 'font-weight', '600')
    .should('have.css', 'font-size', '26px')
    .should('have.css', 'color', 'rgb(0, 223, 147)')

    cy.get('.grid-layout-1 > .grid-item-txt > .q-card > .q-card__actions > .q-btn > .q-btn__content > .block')
    .should('have.css', 'font-weight', '500')
    .should('have.css', 'font-size', '16px')
    .should('have.css', 'color', 'rgb(255, 255, 255)')

    cy.get('.grid-layout-2 > .grid-item-txt > .q-card > .q-card__section > .text-secondary')
    .should('have.css', 'font-weight', '600')
    .should('have.css', 'font-size', '26px')
    .should('have.css', 'color', 'rgb(0, 223, 147)')

    cy.get('.grid-layout-2 > .grid-item-txt > .q-card > .q-card__actions > .q-btn > .q-btn__content > .block')
    .should('have.css', 'font-weight', '500')
    .should('have.css', 'font-size', '16px')
    .should('have.css', 'color', 'rgb(255, 255, 255)')

    cy.get('.page-container > .det-container > :nth-child(1) > .q-card > :nth-child(1) > .text-lg-600')
    .should('have.css', 'font-weight', '600')
    .should('have.css', 'font-size', '22px')
    .should('have.css', 'color', 'rgb(0, 223, 147)')

    cy.get('.page-container > .det-container > :nth-child(2) > .q-card > :nth-child(1) > .text-lg-600')
    .should('have.css', 'font-weight', '600')
    .should('have.css', 'font-size', '22px')
    .should('have.css', 'color', 'rgb(0, 223, 147)')

    //Create Instant workflow
    cy.get('.grid-layout-1 > .grid-item-txt > .q-card > .q-card__actions > .q-btn > .q-btn__content > .block').click()

    cy.wait(2000)

    cy.get(':nth-child(1)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container>.q-field__native').type('Test')

    cy.get(':nth-child(1)>:nth-child(4)>.q-field__inner>.q-field__control>.q-field__control-container>.q-field__native').type('Name')

    cy.get(':nth-child(1)>:nth-child(6)>.q-field__inner>.q-field__control>.q-field__control-container>.q-field__native').type('Test@yopmail.com')

    cy.get(':nth-child(1)>:nth-child(8)>.q-field__inner>.q-field__control>.q-field__control-container>.q-field__native').type('1234567890')

    cy.get(':nth-child(2)>:nth-child(2)>.q-field__inner>.q-field__control>.q-field__control-container>.q-field__native').type('QA Engineer')

    cy.get(':first-child>.q-radio>.q-radio__inner>.q-radio__bg').click()

    cy.get(':nth-child(2)>:nth-child(6)>.q-field__inner>.q-field__control>.q-field__control-container>.q-field__native').type('Test Description')

    cy.wait(3000)

    //Request Demo
    //cy.get('.q-card__actions>:nth-child(2)>.q-btn__content').click()

    //Cancel
    cy.get('.q-dialog__inner>.q-card>.q-card__actions>:nth-child(1)>.q-btn__content').click()

    //features
    cy.get('.q-py-lg > .learn-more > .text-grey-5').click()

    cy.url({ timeout: 60000 }).should('equal', 'https://xvantage.ai/features')

    cy.go('back')

    cy.get('.container-title-t > .learn-more > .text-grey-5').click()

    cy.url({ timeout: 60000 }).should('equal', 'https://xvantage.ai/customerstories')

    cy.go('back')
  })
  
  
  })