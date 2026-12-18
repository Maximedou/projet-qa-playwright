// tests/pages/CheckoutPage.ts
// Page Object du tunnel de commande : panier → informations → récapitulatif → confirmation.
// Par rapport au codegen : on a retiré les clics et touches inutiles (click avant fill, Tab, Home,
// ouverture/fermeture du menu), regroupé le formulaire en une méthode, et ajouté des
// assertions métier sur les montants et la confirmation.
import { Page, Locator, expect } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  // Panier
  readonly boutonCheckout: Locator;
  // Étape 1 : informations client
  readonly champPrenom: Locator;
  readonly champNom: Locator;
  readonly champCodePostal: Locator;
  readonly boutonContinuer: Locator;
  // Étape 2 : récapitulatif
  readonly sousTotal: Locator;
  readonly taxe: Locator;
  readonly total: Locator;
  readonly boutonTerminer: Locator;
  // Étape 3 : confirmation
  readonly titreConfirmation: Locator;

  constructor(page: Page) {
    this.page = page;
    this.boutonCheckout = page.locator('[data-test="checkout"]');
    this.champPrenom = page.locator('[data-test="firstName"]');
    this.champNom = page.locator('[data-test="lastName"]');
    this.champCodePostal = page.locator('[data-test="postalCode"]');
    this.boutonContinuer = page.locator('[data-test="continue"]');
    this.sousTotal = page.locator('[data-test="subtotal-label"]');
    this.taxe = page.locator('[data-test="tax-label"]');
    this.total = page.locator('[data-test="total-label"]');
    this.boutonTerminer = page.locator('[data-test="finish"]');
    this.titreConfirmation = page.locator('[data-test="complete-header"]');
  }

  // Depuis la page panier
  async commencerCommande() {
    await this.boutonCheckout.click();
  }

  async renseignerInformations(prenom: string, nom: string, codePostal: string) {
    await this.champPrenom.fill(prenom);
    await this.champNom.fill(nom);
    await this.champCodePostal.fill(codePostal);
    await this.boutonContinuer.click();
  }

  async terminerCommande() {
    await this.boutonTerminer.click();
  }

  // Assertion métier : les montants exacts du récapitulatif
  async verifierMontants(sousTotal: string, taxe: string, total: string) {
    await expect(this.sousTotal).toHaveText(`Item total: ${sousTotal}`);
    await expect(this.taxe).toHaveText(`Tax: ${taxe}`);
    await expect(this.total).toHaveText(`Total: ${total}`);
  }

  // Assertion métier : la commande est confirmée (texte exact + bonne page)
  async verifierCommandeConfirmee() {
    await expect(this.page).toHaveURL(/checkout-complete\.html/);
    await expect(this.titreConfirmation).toHaveText('Thank you for your order!');
  }
}
