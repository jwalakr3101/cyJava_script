

describe('OrangeHRM Login Test', () => {
    beforeEach(() => {
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    });
    
    it('should login with valid credentials', () => {
        cy.get('input[name=username]').type('Admin');
        cy.get('input[name=password]').type('admin123');
        cy.get('button[type=submit]').click();
        
        // Verify successful login
        cy.url().should('include', '/dashboard');
        cy.contains('Dashboard').should('be.visible');
    });
    
    it('should display error for invalid login', () => {
        cy.get('input[name=username]').type('wrongUser');
        cy.get('input[name=password]').type('wrongPass');
        cy.get('button[type=submit]').click();
        
        // Verify error message appears
        cy.get('.oxd-alert-content-text')
          .should('be.visible')
          .and('contain', 'Invalid credentials');
    });
});
