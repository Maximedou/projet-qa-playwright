// tests/pages/CartPage.ts
// Page Object du panier (cart.html) : vérifie la liste exacte des produits et leurs prix.
import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly titrePage: Locator;
  readonly nomsProduits: Locator;
  readonly prixProduits: Locator;

  constructor(page: Page) {
    this.page = page;
    this.titrePage = page.locator('[data-test="title"]');
    this.nomsProduits = page.locator('[data-test="inventory-item-name"]');
    this.prixProduits = page.locator('[data-test="inventory-item-price"]');
  }

  async verifierPanierAffiche() {
    await expect(this.page).toHaveURL(/cart\.html/);
    await expect(this.titrePage).toHaveText('Your Cart');
  }

  // Assertion métier : EXACTEMENT ces produits, dans cet ordre, avec ces prix.
  // toHaveText avec un tableau échoue aussi s'il y a un produit en trop ou en moins.
  async verifierContenu(produits: { nom: string; prix: string }[]) {
    await expect(this.nomsProduits).toHaveText(produits.map((p) => p.nom));
    await expect(this.prixProduits).toHaveText(produits.map((p) => p.prix));
  }
}
