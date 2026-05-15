describe('Modal Visual Tests', () => {
  beforeEach(() => {
    cy.visit('/components');
  });

  it('should match snapshot for open modal button in default state - desktop', () => {
    cy.viewport(1280, 720);
    cy.get('[data-testid="open-modal-button"]').matchImageSnapshot('modal-open-button-default-desktop');
  });

  it('should match snapshot for open modal button in default state - mobile', () => {
    cy.viewport(375, 667);
    cy.get('[data-testid="open-modal-button"]').matchImageSnapshot('modal-open-button-default-mobile');
  });

  it('should match snapshot for modal in open state - desktop', () => {
    cy.viewport(1280, 720);
    cy.get('[data-testid="open-modal-button"]').click();
    cy.wait(300);
    cy.get('[data-testid="modal-container"]').should('be.visible');
    cy.get('[data-testid="modal-container"]').matchImageSnapshot('modal-open-default-desktop');
  });

  it('should match snapshot for modal in open state - mobile', () => {
    cy.viewport(375, 667);
    cy.get('[data-testid="open-modal-button"]').click();
    cy.wait(300);
    cy.get('[data-testid="modal-container"]').should('be.visible');
    cy.get('[data-testid="modal-container"]').matchImageSnapshot('modal-open-default-mobile');
  });

  it('should verify modal close button is visible when modal is open', () => {
    cy.viewport(1280, 720);
    cy.get('[data-testid="open-modal-button"]').click();
    cy.wait(300);
    cy.get('[data-testid="modal-close-button"]').should('be.visible');
    cy.get('[data-testid="modal-close-button"]').matchImageSnapshot('modal-close-button-visible-desktop');
  });

  it('should match snapshot for modal close button in focus state - desktop', () => {
    cy.viewport(1280, 720);
    cy.get('[data-testid="open-modal-button"]').click();
    cy.wait(300);
    cy.get('[data-testid="modal-close-button"]').focus();
    cy.wait(100);
    cy.get('[data-testid="modal-close-button"]').matchImageSnapshot('modal-close-button-focus-desktop');
  });
});
