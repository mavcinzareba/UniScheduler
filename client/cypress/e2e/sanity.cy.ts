describe('Sanity Check', () => {
    it('should load the login page', () => {
        cy.visit('/login');
        cy.contains('Zaloguj się').should('be.visible');
    });

    it('should load the dashboard (redirects to login if unauth)', () => {
        cy.visit('/dashboard');
        cy.url().should('include', '/login');
    });
});