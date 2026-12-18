// tests/pages/LoginPage.ts
// Page Object de la page de connexion de SauceDemo, partagé par les 3 parcours.
// Les locators utilisent l'attribut data-test : il est fait pour les tests et change
// rarement, contrairement aux classes CSS ou aux textes.
import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly champUtilisateur: Locator;
  readonly champMotDePasse: Locator;
  readonly boutonConnexion: Locator;
  readonly messageErreur: Locator;
  readonly titrePage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.champUtilisateur = page.locator('[data-test="username"]');
    this.champMotDePasse = page.locator('[data-test="password"]');
    this.boutonConnexion = page.locator('[data-test="login-button"]');
    this.messageErreur = page.locator('[data-test="error"]');
    this.titrePage = page.locator('[data-test="title"]');
  }

  async ouvrir() {
    await this.page.goto('/'); // baseURL fixé dans hooks.ts
  }

  async seConnecter(utilisateur: string, motDePasse: string) {
    await this.champUtilisateur.fill(utilisateur);
    await this.champMotDePasse.fill(motDePasse);
    await this.boutonConnexion.click();
  }

  // Assertion métier : on est bien arrivé sur le catalogue
  async verifierCatalogueAffiche() {
    await expect(this.page).toHaveURL(/inventory\.html/);
    await expect(this.titrePage).toHaveText('Products');
  }

  // Assertion métier : le message d'erreur exact (pas seulement « visible »)
  async verifierMessageErreur(texte: string) {
    await expect(this.messageErreur).toHaveText(texte);
  }
}
