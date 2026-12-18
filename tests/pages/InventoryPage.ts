// tests/pages/InventoryPage.ts
// Page Object du catalogue (inventory.html) : ajout / retrait de produits et badge du panier.
// Un produit est retrouvé par son NOM affiché (comme dans le Gherkin), puis on clique sur le
// bouton de SA carte : pas besoin de connaître l'identifiant technique de chaque produit.
import { Page, Locator, expect } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly cartesProduits: Locator;
  readonly badgePanier: Locator;
  readonly lienPanier: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartesProduits = page.locator('[data-test="inventory-item"]');
    this.badgePanier = page.locator('[data-test="shopping-cart-badge"]');
    this.lienPanier = page.locator('[data-test="shopping-cart-link"]');
  }

  // La carte d'un produit donné (filtre exact sur le nom pour éviter les ambiguïtés)
  private carteProduit(nom: string): Locator {
    return this.cartesProduits.filter({
      has: this.page.locator('[data-test="inventory-item-name"]', { hasText: new RegExp(`^${nom}$`) }),
    });
  }

  async ajouterAuPanier(nom: string) {
    await this.carteProduit(nom).getByRole('button', { name: 'Add to cart' }).click();
  }

  async retirerDuPanier(nom: string) {
    await this.carteProduit(nom).getByRole('button', { name: 'Remove' }).click();
  }

  async ouvrirPanier() {
    await this.lienPanier.click();
  }

  // Assertion métier : le compteur exact du badge
  async verifierBadgePanier(nombre: string) {
    await expect(this.badgePanier).toHaveText(nombre);
  }
}
