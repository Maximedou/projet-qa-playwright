// tests/steps/checkout.steps.ts
// Steps du parcours 3 (commande complète). Chaque phrase du .feature appelle une méthode
// d'un Page Object ; les objets viennent de hooks.ts (créés neufs à chaque scénario).
// Phrases réutilisées, définies ailleurs (une phrase n'est définie qu'une fois) :
//  - « je suis connecté en tant que ... »         : common.steps.ts
//  - « j'ajoute le produit ... au panier », « j'ouvre le panier » : panier.steps.ts (parcours 2)
import { When, Then } from '@cucumber/cucumber';
import { inventoryPage, checkoutPage } from '../support/hooks';

When(
  'je passe commande au nom de {string} {string} {string}',
  async function (prenom: string, nom: string, codePostal: string) {
    await checkoutPage.commencerCommande(); // depuis la page panier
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
