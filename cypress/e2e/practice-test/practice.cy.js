/// <reference types="cypress"/>
describe('login to HR', () => {
    it('login to orangeHrm', () => {
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
        cy.get('input[name=\'username\']').clear().type('Admin');
        cy.get('input[name=\'password\']').clear().type('admin123');
        cy.get('button[type=\'submit\']').click();
    });
}); 