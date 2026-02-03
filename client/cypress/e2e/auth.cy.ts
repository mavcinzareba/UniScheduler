describe('Authentication Flow', () => {
    beforeEach(() => {
        cy.visit('/login');
    });

    it('should allow a student to login', () => {
        cy.get('input[type="email"]').type('student@test.com');
        cy.get('input[type="password"]').type('123456');
        cy.get('button[type="submit"]').click();

        
        cy.url().should('include', '/dashboard');
        cy.contains('Witaj, Student Test').should('be.visible');
    });

    it('should allow logout', () => {
        
        cy.get('input[type="email"]').type('student@test.com');
        cy.get('input[type="password"]').type('123456');
        cy.get('button[type="submit"]').click();
        cy.url().should('include', '/dashboard');

        
        cy.contains('Wyloguj').click();

        
        cy.url().should('include', '/login');
    });
});