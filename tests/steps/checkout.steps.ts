// tests/steps/checkout.steps.ts
// Steps du parcours 3 (commande complète). Chaque phrase du .feature appelle une méthode
// d'un Page Object ; les objets viennent de hooks.ts (créés neufs à chaque scénario).
// La connexion (« je suis connecté en tant que ... ») est dans common.steps.ts.
import { When, Then } from '@cucumber/cucumber';
import { inventoryPage, checkoutPage } from '../support/hooks';

When("j'ajoute {string} au panier", async function (produit: string) {
  await inventoryPage.ajouterAuPanier(produit);
});

When(
  'je passe commande au nom de {string} {string} {string}',
  async function (prenom: string, nom: string, codePostal: string) {
    await inventoryPage.ouvrirPanier();
    await checkoutPage.commencerCommande();
    await checkoutPage.renseignerInformations(prenom, nom, codePostal);
  },
);

Then(
  'le récapitulatif affiche un sous-total de {string}, une taxe de {string} et un total de {string}',
  async function (sousTotal: string, taxe: string, total: string) {
    await checkoutPage.verifierMontants(sousTotal, taxe, total);
  },
);

When('je termine la commande', async function () {
  await checkoutPage.terminerCommande();
});

Then('la commande est confirmée', async function () {
  await checkoutPage.verifierCommandeConfirmee();
});

Then('le panier est vide', async function () {
  await inventoryPage.verifierPanierVide();
});
