const pages = Cypress.env('pages') || [];

describe('testing website', () => {
  it('should get pages from the sitemap', () => {
    expect(pages, `pages from ${Cypress.env('sitemap')}`).to.not.be.empty;
  });

  pages.forEach((page) => {
    it(`should load ${page} without 404`, () => {
      cy.env(['testUrl']).then(({ testUrl }) => {
        const url = `${testUrl}${page}`;

        cy.request({ url, failOnStatusCode: false }).then((response) => {
          const finalUrl = response.allRequestResponses.at(-1)?.['Request URL'] || url;

          expect(response.status, `GET ${url} -> ${finalUrl}`).to.be.lessThan(400);
        });

        cy.visit(url, { failOnStatusCode: false });
      });

      cy.wait(1000);

      cy.get('body').should('not.be.empty').and('not.have.text', '');
    });
  });
});
