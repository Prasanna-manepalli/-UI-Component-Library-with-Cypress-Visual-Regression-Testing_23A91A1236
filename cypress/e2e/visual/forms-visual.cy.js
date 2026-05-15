describe('Form Elements Visual Tests', () => {
  beforeEach(() => {
    cy.visit('/components');
  });

  it('should match snapshot for text input in default state - desktop', () => {
    cy.viewport(1280, 720);
    cy.get('[data-testid="input-text"]').matchImageSnapshot('text-input-default-desktop');
  });

  it('should match snapshot for text input in default state - mobile', () => {
    cy.viewport(375, 667);
    cy.get('[data-testid="input-text"]').matchImageSnapshot('text-input-default-mobile');
  });

  it('should match snapshot for text input in focus state - desktop', () => {
    cy.viewport(1280, 720);
    cy.get('[data-testid="input-text"]').focus();
    cy.wait(100);
    cy.get('[data-testid="input-text"]').matchImageSnapshot('text-input-focus-desktop');
  });

  it('should match snapshot for email input in default state - desktop', () => {
    cy.viewport(1280, 720);
    cy.get('[data-testid="input-email"]').matchImageSnapshot('email-input-default-desktop');
  });

  it('should match snapshot for email input in default state - mobile', () => {
    cy.viewport(375, 667);
    cy.get('[data-testid="input-email"]').matchImageSnapshot('email-input-default-mobile');
  });

  it('should match snapshot for password input in default state - desktop', () => {
    cy.viewport(1280, 720);
    cy.get('[data-testid="input-password"]').matchImageSnapshot('password-input-default-desktop');
  });

  it('should match snapshot for password input in default state - mobile', () => {
    cy.viewport(375, 667);
    cy.get('[data-testid="input-password"]').matchImageSnapshot('password-input-default-mobile');
  });

  it('should match snapshot for disabled input in default state - desktop', () => {
    cy.viewport(1280, 720);
    cy.get('[data-testid="input-disabled"]').matchImageSnapshot('disabled-input-default-desktop');
  });

  it('should match snapshot for disabled input in default state - mobile', () => {
    cy.viewport(375, 667);
    cy.get('[data-testid="input-disabled"]').matchImageSnapshot('disabled-input-default-mobile');
  });

  it('should match snapshot for textarea in default state - desktop', () => {
    cy.viewport(1280, 720);
    cy.get('[data-testid="textarea-default"]').matchImageSnapshot('textarea-default-desktop');
  });

  it('should match snapshot for textarea in default state - mobile', () => {
    cy.viewport(375, 667);
    cy.get('[data-testid="textarea-default"]').matchImageSnapshot('textarea-default-mobile');
  });

  it('should match snapshot for select in default state - desktop', () => {
    cy.viewport(1280, 720);
    cy.get('[data-testid="select-default"]').matchImageSnapshot('select-default-desktop');
  });

  it('should match snapshot for select in default state - mobile', () => {
    cy.viewport(375, 667);
    cy.get('[data-testid="select-default"]').matchImageSnapshot('select-default-mobile');
  });

  it('should match snapshot for checkbox in default state - desktop', () => {
    cy.viewport(1280, 720);
    cy.get('[data-testid="checkbox-default"]').matchImageSnapshot('checkbox-default-desktop');
  });

  it('should match snapshot for checkbox in default state - mobile', () => {
    cy.viewport(375, 667);
    cy.get('[data-testid="checkbox-default"]').matchImageSnapshot('checkbox-default-mobile');
  });

  it('should match snapshot for radio group in default state - desktop', () => {
    cy.viewport(1280, 720);
    cy.get('[data-testid="radio-group"]').matchImageSnapshot('radio-group-default-desktop');
  });

  it('should match snapshot for radio group in default state - mobile', () => {
    cy.viewport(375, 667);
    cy.get('[data-testid="radio-group"]').matchImageSnapshot('radio-group-default-mobile');
  });
});
