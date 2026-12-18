// tests/pages/InventoryPage.ts
// Page Object du catalogue (inventory.html) : ajout d'un produit et accès au panier.
// Le codegen cliquait sur [data-test="add-to-cart-sauce-labs-backpack"] : un locator par produit.
// Ici on part du NOM du produit affiché, pour réutiliser la même méthode avec n'importe quel produit.
import { Page, Locator, expect } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly badgePanier: Locator;
  readonly lienPanier: Locator;

  constructor(page: Page) {
    this.page = page;
    this.badgePanier = page.locator('[data-test="shopping-cart-badge"]');
    this.lienPanier = page.locator('[data-test="shopping-cart-link"]');
  }

  // Carte d'un produit, retrouvée par son nom exact (ex. "Sauce Labs Backpack")
  private produit(nom: string): Locator {
    return this.page
      .locator('[data-test="inventory-item"]')
      .filter({ has: this.page.getByText(nom, { exact: true }) });
  }

  async ajouterAuPanier(nom: string) {
    await this.produit(nom).getByRole('button', { name: 'Add to cart' }).click();
  }

  async ouvrirPanier() {
    await this.lienPanier.click();
  }

  async verifierNombreArticles(nombre: number) {
    await expect(this.badgePanier).toHaveText(String(nombre));
  }

  // Après une commande, le panier est vidé : le badge n'existe plus
  async verifierPanierVide() {
    await expect(this.badgePanier).toHaveCount(0);
  }
}
