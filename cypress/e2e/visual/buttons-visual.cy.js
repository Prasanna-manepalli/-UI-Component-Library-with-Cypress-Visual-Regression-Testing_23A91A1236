describe('Button Visual Tests', () => {
  beforeEach(() => {
    cy.visit('/components');
  });

  it('should match snapshot for primary button in default state - desktop', () => {
    cy.viewport(1280, 720);
    cy.get('[data-testid="button-primary"]').matchImageSnapshot('primary-button-default-desktop');
  });

  it('should match snapshot for primary button in default state - mobile', () => {
    cy.viewport(375, 667);
    cy.get('[data-testid="button-primary"]').matchImageSnapshot('primary-button-default-mobile');
  });

  it('should match snapshot for primary button in hover state - desktop', () => {
    cy.viewport(1280, 720);
    cy.get('[data-testid="button-primary"]').trigger('mouseover');
    cy.wait(100);
    cy.get('[data-testid="button-primary"]').matchImageSnapshot('primary-button-hover-desktop');
  });

  it('should match snapshot for secondary button in default state - desktop', () => {
    cy.viewport(1280, 720);
    cy.get('[data-testid="button-secondary"]').matchImageSnapshot('secondary-button-default-desktop');
  });

  it('should match snapshot for secondary button in default state - mobile', () => {
    cy.viewport(375, 667);
    cy.get('[data-testid="button-secondary"]').matchImageSnapshot('secondary-button-default-mobile');
  });

  it('should match snapshot for danger button in default state - desktop', () => {
    cy.viewport(1280, 720);
    cy.get('[data-testid="button-danger"]').matchImageSnapshot('danger-button-default-desktop');
  });

  it('should match snapshot for danger button in default state - mobile', () => {
    cy.viewport(375, 667);
    cy.get('[data-testid="button-danger"]').matchImageSnapshot('danger-button-default-mobile');
  });

  it('should match snapshot for disabled button in default state - desktop', () => {
    cy.viewport(1280, 720);
    cy.get('[data-testid="button-disabled"]').matchImageSnapshot('button-disabled-default-desktop');
  });

  it('should match snapshot for disabled button in default state - mobile', () => {
    cy.viewport(375, 667);
    cy.get('[data-testid="button-disabled"]').matchImageSnapshot('button-disabled-default-mobile');
  });
});
