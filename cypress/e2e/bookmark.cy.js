

/// <reference types="cypress" />

describe("Bookmark functionality", () => {
  const email = env.email; 
  const password = env.password;       
  beforeEach(() => {
    Cypress.on("uncaught:exception", () => false);
  
    cy.visit("http://localhost:3000/login");
  
    cy.get("input#email").type(email);
    cy.get("input#password").type(password);
    cy.get("button[type='submit']").click();
  
  
    cy.url({ timeout: 15000 }).should((url) => {
      expect(url).to.match(/\/JobList/);
    });
  
    cy.get("[aria-label='bookmark']", { timeout: 15000 }).should("exist");
  });

  it("toggles a job bookmark icon", () => {
    cy.get("[aria-label='bookmark']").first().as("firstBookmark");

    // gray
    cy.get("@firstBookmark").find("svg").should("have.class", "text-gray-500");

  
    cy.get("@firstBookmark").click();

    // yellow
    cy.get("@firstBookmark").find("svg").should("have.class", "text-[#FFB836]");

  
    cy.get("@firstBookmark").click();

    // revert back to gray
    cy.get("@firstBookmark").find("svg").should("have.class", "text-gray-500");
  });

  it("checks top-level Bookmarks button visibility", () => {
    cy.get("button").contains("Bookmarks").should("be.visible");
  });
});
