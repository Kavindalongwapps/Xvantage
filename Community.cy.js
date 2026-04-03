describe('Use cases', () => {
    it('Menu bar', () => {
      cy.viewport(1475, 750)

      cy.visit("https://xvantage.ai/enterpriseautomation")

      cy.wait(2000)

      //products section

      cy.get('h1')
      .should('have.text', 'Enterprise Level Automation.')
      .should('have.css', 'font-weight', '800')
      .should('have.css', 'font-size', '55px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      cy.get('.page-header > p')
      .should('have.css', 'font-weight', '400')
      .should('have.css', 'font-size', '16px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      cy.get(':nth-child(1) > :nth-child(1) > .text-lg-500')
      .should('have.text', ' Unlock Operational Efficiency ')
      .should('have.css', 'font-weight', '500')
      .should('have.css', 'font-size', '22px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      cy.get(':nth-child(2) > :nth-child(1) > .text-lg-500')
      .should('have.text', 'Scale with Confidence')
      .should('have.css', 'font-weight', '500')
      .should('have.css', 'font-size', '22px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      cy.get(':nth-child(3) > :nth-child(1) > .text-lg-500')
      .should('have.text', ' Drive Innovation through Automation ')
      .should('have.css', 'font-weight', '500')
      .should('have.css', 'font-size', '22px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      cy.get('ul > :nth-child(4)')
      .should('have.css', 'font-weight', '300')
      .should('have.css', 'font-size', '16px')
      .should('have.css', 'color', 'rgb(189, 189, 189)')

      cy.get('.page-header > .q-btn').click()
      cy.wait(2000)
      //Cancel
     cy.get('.q-dialog__inner>.q-card>.q-card__actions>:nth-child(1)>.q-btn__content').click()

     //API reference
     cy.get('.secondary-nav > :nth-child(2) > .q-btn__content > .block').click()

     cy.get('h1')
      .should('have.text', 'Seamless Data Synchronization.')
      .should('have.css', 'font-weight', '800')
      .should('have.css', 'font-size', '55px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      cy.get('.page-header > p')
      .should('have.css', 'font-weight', '400')
      .should('have.css', 'font-size', '16px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      cy.get(':nth-child(1) > :nth-child(1) > .text-lg-500')
      .should('have.text', 'One Source of Truth')
      .should('have.css', 'font-weight', '500')
      .should('have.css', 'font-size', '22px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')
      
      cy.get(':nth-child(2) > :nth-child(1) > .text-lg-500')
      .should('have.text', 'How Data Synchronization Works')
      .should('have.css', 'font-weight', '500')
      .should('have.css', 'font-size', '22px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      cy.get(':nth-child(3) > :nth-child(1) > .text-lg-500')
      .should('have.text', 'Why Data Synchronization Matters')
      .should('have.css', 'font-weight', '500')
      .should('have.css', 'font-size', '22px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      cy.get('.banner-content > .sub-title')
      .should('have.css', 'font-weight', '600')
      .should('have.css', 'font-size', '40px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')


      //dE Commerce
      cy.get('.secondary-nav > :nth-child(3) > .q-btn__content > .block').click()

      cy.get('h1')
      .should('have.text', 'E-commerce & Retail.')
      .should('have.css', 'font-weight', '800')
      .should('have.css', 'font-size', '55px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      cy.get('.page-header > p')
      .should('have.css', 'font-weight', '400')
      .should('have.css', 'font-size', '16px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      cy.get(':nth-child(1) > :nth-child(1) > .text-lg-500')
      .should('have.text', ' Smarter Operations, Happier Customers ')
      .should('have.css', 'font-weight', '500')
      .should('have.css', 'font-size', '22px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')
      
      cy.get(':nth-child(2) > :nth-child(1) > .text-lg-500')
      .should('have.text', 'Optimize Every Step of the Journey')
      .should('have.css', 'font-weight', '500')
      .should('have.css', 'font-size', '22px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      cy.get('.banner-content > .sub-title')
      .should('have.css', 'font-weight', '600')
      .should('have.css', 'font-size', '40px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      //Finance
      cy.get(':nth-child(4) > .q-btn__content > .block').click()

      cy.get('h1')
      .should('have.text', 'Finance & Accounting, Simplified.')
      .should('have.css', 'font-weight', '800')
      .should('have.css', 'font-size', '55px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      cy.get('.page-header > p')
      .should('have.css', 'font-weight', '400')
      .should('have.css', 'font-size', '16px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      cy.get(':nth-child(1) > :nth-child(1) > .text-lg-500')
      .should('have.text', ' Streamline Every Financial Task ')
      .should('have.css', 'font-weight', '500')
      .should('have.css', 'font-size', '22px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')
      
      cy.get(':nth-child(2) > :nth-child(1) > .text-lg-500')
      .should('have.text', 'Key Benefits for Finance Teams')
      .should('have.css', 'font-weight', '500')
      .should('have.css', 'font-size', '22px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      cy.get('.banner-content > .sub-title')
      .should('have.css', 'font-weight', '600')
      .should('have.css', 'font-size', '40px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')
      cy.wait(2000)

      //marketing

      cy.get(':nth-child(5) > .q-btn__content > .block').click()

      cy.get('h1')
      .should('have.text', 'Marketing & Sales, Reimagined.')
      .should('have.css', 'font-weight', '800')
      .should('have.css', 'font-size', '55px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      cy.get('.page-header > p')
      .should('have.css', 'font-weight', '400')
      .should('have.css', 'font-size', '16px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      cy.get(':nth-child(1) > :nth-child(1) > .text-lg-500')
      .should('have.text', ' Smarter Strategies, Better Outcomes ')
      .should('have.css', 'font-weight', '500')
      .should('have.css', 'font-size', '22px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')
      
      cy.get(':nth-child(2) > :nth-child(1) > .text-lg-500')
      .should('have.text', 'Key Features That Accelerate Growth')
      .should('have.css', 'font-weight', '500')
      .should('have.css', 'font-size', '22px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      cy.get('.banner-content > .sub-title')
      .should('have.css', 'font-weight', '600')
      .should('have.css', 'font-size', '40px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')
      cy.wait(2000)


      //IT
      cy.get(':nth-child(6) > .q-btn__content > .block').click()

      cy.get('h1')
      .should('have.text', 'Empowering IT & DevOps Teams.')
      .should('have.css', 'font-weight', '800')
      .should('have.css', 'font-size', '55px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      cy.get('.page-header > p')
      .should('have.css', 'font-weight', '400')
      .should('have.css', 'font-size', '16px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

      cy.get(':nth-child(1) > :nth-child(1) > .text-lg-500')
      .should('have.text', ' Stay Agile Without Compromising Control ')
      .should('have.css', 'font-weight', '500')
      .should('have.css', 'font-size', '22px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')
      
      cy.get(':nth-child(2) > :nth-child(1) > .text-lg-500')
      .should('have.text', 'What You Can Do with Xvantage')
      .should('have.css', 'font-weight', '500')
      .should('have.css', 'font-size', '22px')
      .should('have.css', 'color', 'rgb(255, 255, 255)')

    })
  
  })