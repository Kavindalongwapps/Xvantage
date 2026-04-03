describe('Product', () => {
    it('Menu bar', () => {
      cy.viewport(1475, 750)

      cy.visit("https://xvantage.ai/features")

      cy.wait(2000)

      //products section

      cy.get('h1')
      .should('have.text', 'Advanced Features & Limitless Potential.')
      .should('have.css', 'font-weight', '800')
      .should('have.css', 'font-size', '55px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      cy.get('.page-header > p')
      .should('have.css', 'font-weight', '400')
      .should('have.css', 'font-size', '16px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      cy.get(':nth-child(1) > :nth-child(1) > .text-lg-500')
      .should('have.text', 'Streamlined Workflow Integration')
      .should('have.css', 'font-weight', '500')
      .should('have.css', 'font-size', '22px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      cy.get(':nth-child(2) > :nth-child(1) > .text-lg-500')
      .should('have.text', 'AI-Powered Automation')
      .should('have.css', 'font-weight', '500')
      .should('have.css', 'font-size', '22px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      cy.get(':nth-child(3) > :nth-child(1) > .text-lg-500')
      .should('have.text', 'Unified Platform')
      .should('have.css', 'font-weight', '500')
      .should('have.css', 'font-size', '22px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      cy.get(':nth-child(4) > :nth-child(2) > .text-sm-300')
      .should('have.css', 'font-weight', '300')
      .should('have.css', 'font-size', '16px')
      .should('have.css', 'color', 'rgb(189, 189, 189)')

      cy.get('.banner-content > .sub-title')
      .should('have.css', 'font-weight', '600')
      .should('have.css', 'font-size', '40px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      cy.get('.page-header > .q-btn').click()
      cy.wait(2000)
      //Cancel
     cy.get('.q-dialog__inner>.q-card>.q-card__actions>:nth-child(1)>.q-btn__content').click()

     //integration
     cy.get('.secondary-nav > :nth-child(2) > .q-btn__content > .block').click()

     cy.get('h1')
      .should('have.text', 'Latest Technology Integration.')
      .should('have.css', 'font-weight', '800')
      .should('have.css', 'font-size', '55px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      cy.get('.page-header > p')
      .should('have.css', 'font-weight', '400')
      .should('have.css', 'font-size', '16px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      cy.get(':nth-child(1) > :nth-child(1) > .text-lg-500')
      .should('have.text', 'Next-Generation System Integration')
      .should('have.css', 'font-weight', '500')
      .should('have.css', 'font-size', '22px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')
      
      cy.get(':nth-child(2) > :nth-child(1) > .text-lg-500')
      .should('have.text', 'AI-Powered System Optimization')
      .should('have.css', 'font-weight', '500')
      .should('have.css', 'font-size', '22px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      cy.get(':nth-child(3) > :nth-child(1) > .text-lg-500')
      .should('have.text', ' Unified Technology Ecosystem for Seamless Operations ')
      .should('have.css', 'font-weight', '500')
      .should('have.css', 'font-size', '22px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      cy.get('.banner-content > .sub-title')
      .should('have.css', 'font-weight', '600')
      .should('have.css', 'font-size', '40px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')


      //security
      cy.get('.secondary-nav > :nth-child(3) > .q-btn__content > .block').click()

      cy.get('h1')
      .should('have.text', 'Security & Compliance.')
      .should('have.css', 'font-weight', '800')
      .should('have.css', 'font-size', '55px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      cy.get('.page-header > p')
      .should('have.css', 'font-weight', '400')
      .should('have.css', 'font-size', '16px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      cy.get(':nth-child(3) > :nth-child(1) > .text-lg-500')
      .should('have.text', 'Advanced Threat Protection')
      .should('have.css', 'font-weight', '500')
      .should('have.css', 'font-size', '22px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')
      
      cy.get(':nth-child(4) > :nth-child(1) > .text-lg-500')
      .should('have.text', 'Data Privacy & Encryption')
      .should('have.css', 'font-weight', '500')
      .should('have.css', 'font-size', '22px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      cy.get(':nth-child(5) > :nth-child(1) > .text-lg-500')
      .should('have.text', 'Regulatory Compliance')
      .should('have.css', 'font-weight', '500')
      .should('have.css', 'font-size', '22px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      cy.get('.banner-content > .sub-title')
      .should('have.css', 'font-weight', '600')
      .should('have.css', 'font-size', '40px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      //roadmap
      cy.get(':nth-child(4) > .q-btn__content > .block').click()

      cy.get('h1')
      .should('have.text', 'Roadmap: Our Future is Your Future.')
      .should('have.css', 'font-weight', '800')
      .should('have.css', 'font-size', '55px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      cy.get('.page-header > p')
      .should('have.css', 'font-weight', '400')
      .should('have.css', 'font-size', '16px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      cy.get(':nth-child(1) > .q-card__section--horiz > .q-card__section > .text-lg-500')
      .should('have.text', 'Unified Dashboard Experience')
      .should('have.css', 'font-weight', '500')
      .should('have.css', 'font-size', '22px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')
      
      cy.get(':nth-child(2) > .q-card__section--horiz > .q-card__section > .text-lg-500')
      .should('have.text', 'AI-Powered Insights')
      .should('have.css', 'font-weight', '500')
      .should('have.css', 'font-size', '22px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      cy.get('.banner-content > .sub-title')
      .should('have.css', 'font-weight', '600')
      .should('have.css', 'font-size', '40px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      //changelog

      cy.get(':nth-child(5) > .q-btn__content > .block').click()

      cy.get('h1')
      .should('have.text', 'Changelog: Latest Updates.')
      .should('have.css', 'font-weight', '800')
      .should('have.css', 'font-size', '55px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      cy.get('.page-header > p')
      .should('have.css', 'font-weight', '400')
      .should('have.css', 'font-size', '16px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      cy.get(':nth-child(1) > .q-card__section--horiz > .q-card__section > .text-lg-500')
      .should('have.text', ' Performance Boosts Across the Platform ')
      .should('have.css', 'font-weight', '500')
      .should('have.css', 'font-size', '22px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')
      
      cy.get(':nth-child(2) > .q-card__section--horiz > .q-card__section > .text-lg-500')
      .should('have.text', ' UI Polishing & Accessibility Enhancements ')
      .should('have.css', 'font-weight', '500')
      .should('have.css', 'font-size', '22px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      cy.get('.banner-content > .sub-title')
      .should('have.css', 'font-weight', '600')
      .should('have.css', 'font-size', '40px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')


      //request demo
      cy.get(':nth-child(6) > .q-btn__content > .block').click()

      cy.get('h1')
      .should('have.text', 'Request a Free Demo.')
      .should('have.css', 'font-weight', '800')
      .should('have.css', 'font-size', '55px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      cy.get('.page-header > p')
      .should('have.css', 'font-weight', '400')
      .should('have.css', 'font-size', '16px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      cy.get(':nth-child(3) > .q-card__section--horiz > .q-card__section > .text-lg-500')
      .should('have.text', ' Live Walkthrough of Core Features ')
      .should('have.css', 'font-weight', '500')
      .should('have.css', 'font-size', '22px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')
      
      cy.get(':nth-child(4) > .q-card__section--horiz > .q-card__section > .text-lg-500')
      .should('have.text', 'Tailored Use Case Scenarios')
      .should('have.css', 'font-weight', '500')
      .should('have.css', 'font-size', '22px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

    })
  
  })