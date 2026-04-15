/// <reference types="cypress" />
import HomePage from '../../support/pageObjects/homepage';

describe("login to orangeHR", () => {
    let page = new HomePage();

    it("login test", () => {
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
        page.inputNameText().clear().type('Admin');
        page.inputPassword().clear().type('admin123');
        page.buttonSubimt().click();
    });
});