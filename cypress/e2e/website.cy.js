const pages = Cypress.expose('pages') || [];

describe('testing website', () => {
  it('should get pages from the sitemap', () => {
    expect(pages, 'pages from the sitemap').to.not.be.empty;
  });

  pages.forEach((page) => {
    it(`should load ${page}`, () => {
      cy.visit(page);
      cy.get('h1').should('be.visible').and('not.be.empty');
      cy.get('main').should('be.visible');
      cy.get('footer').should('exist');
    });
  });

  it('should return 404 for an unknown page', () => {
    cy.request({ url: '/this-page-does-not-exist', failOnStatusCode: false })
      .its('status')
      .should('eq', 404);
  });

  it('should filter services', () => {
    cy.visit('/services');
    cy.contains('button', 'PHP & Laravel').click().should('have.attr', 'aria-pressed', 'true');
    cy.contains('h2', 'Laravel development').should('be.visible');
    cy.contains('h2', 'React development').should('not.exist');
  });

  it('should validate the contact form without sending it', () => {
    cy.intercept('POST', '/api/message*', cy.spy().as('send'));
    cy.visit('/contact');
    cy.contains('button', 'Send message').click();
    cy.contains('Name is required').should('be.visible');
    cy.get('@send').should('not.have.been.called');
  });
});
