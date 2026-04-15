import CheckboxPage from '../../support/pageObjects/checkbox.pageObject';

describe("Verify checkboxes via webdriveruni", () => {
    let page = new CheckboxPage();

    beforeEach(function() {
    cy.navigateTo_WebdriverUni_Homepage();
    // page.navigateToCheckbox();
    });

    it("Check and validate checkbox", () => {
    //cy.get('#checkboxes > :nth-child(1) > input').check()
    //cy.get('#checkboxes > :nth-child(1) > input').check().should('be.checked')
    // cy.get('#checkboxes > :nth-child(1) > input').as('option-1')
    //cy.get('@option-1').check();
    // cy.get('@option-1').check().should('be.checked')
    page.emailTextField().type('jwala.kumar@iotaanalytics.com');
    page.passwordTextField().type('Login@123');
    cy.get("span[class='mdc-button__label']").contains('Login').click();
    cy.wait(5000);
    cy.get("mat-card > mat-card-title-group > div > mat-card-title").contains(' Component').click();
    cy.get("mat-card > mat-card-title-group > div > mat-card-title").contains(' Miscellaneous').click();
    cy.get("mat-card > mat-card-title-group > div > mat-card-title").contains(' Air Intake System').click();
    cy.wait(10000);



    //  // Check if a specific element exists
    //  cy.get("div[role='region']").eq(2).then(($element) => {
    //     if ($element.length > 0) {
    //       // Element exists, do something
    //       cy.get("image[preserveAspectRatio='none']").should('exist');
    //     } else {
    //       // Element does not exist, do something else
    //       cy.log('Element does not exist');
    //     }
    //   });


    // cy.get('div[class="col-6 p-0 second"]').then($ancestor => {
    //   cy.get('image[class^="highcharts-point"]').then($descendant => {
    //     const isDescendant = Cypress.dom.isDescendant($ancestor, $descendant);
    //     expect(isDescendant).to.be.true;
    //   });
    // });


// Assuming you have an ancestor element and a descendant element
cy.get('div[class="col-6 p-0 second"]').should('exist') // Ensure ancestor exists
  .find('image[class^="highcharts-point"]') // Find the descendant element
  .should('exist'); // Ensure descendant exists within the ancestor





      

    });

//     it("Uncheck and validate checkbox", () => {
//     cy.get(':nth-child(5) > input').as('option-3')
//     cy.get('@option-3').uncheck().should('not.be.checked')
//     });
    
//     it("Check mutiple checkboxes", () => {
//     cy.get("input[type='checkbox']").check(["option-1", "option-2", "option-3",
//    "option-4"]).should('be.checked')
//     });
   });