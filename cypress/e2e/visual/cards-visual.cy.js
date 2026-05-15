describe('Card Visual Tests', () => {
  beforeEach(() => {
    cy.visit('/components');
  });

  it('should match snapshot for basic card in default state - desktop', () => {
    cy.viewport(1280, 720);
    cy.get('[data-testid="card-basic"]').matchImageSnapshot('basic-card-default-desktop');
  });

  it('should match snapshot for basic card in default state - mobile', () => {
    cy.viewport(375, 667);
    cy.get('[data-testid="card-basic"]').matchImageSnapshot('basic-card-default-mobile');
  });

  it('should match snapshot for card with image in default state - desktop', () => {
    cy.viewport(1280, 720);
    cy.get('[data-testid="card-with-image"]').matchImageSnapshot('card-with-image-default-desktop');
  });

  it('should match snapshot for card with image in default state - mobile', () => {
    cy.viewport(375, 667);
    cy.get('[data-testid="card-with-image"]').matchImageSnapshot('card-with-image-default-mobile');
  });

  it('should match snapshot for card with actions in default state - desktop', () => {
    cy.viewport(1280, 720);
    cy.get('[data-testid="card-with-actions"]').matchImageSnapshot('card-with-actions-default-desktop');
  });

  it('should match snapshot for card with actions in default state - mobile', () => {
    cy.viewport(375, 667);
    cy.get('[data-testid="card-with-actions"]').matchImageSnapshot('card-with-actions-default-mobile');
  });
});
