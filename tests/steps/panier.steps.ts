// tests/steps/panier.steps.ts
// Étapes du parcours 2 (ajout de produits au panier).
// La connexion vient de common.steps.ts : « je suis connecté en tant que "standard_user" ».
// Les Page Objects sont importés depuis hooks.ts (jamais créés ici).
import { When, Then, DataTable } from '@cucumber/cucumber';
import { inventoryPage, cartPage } from '../support/hooks';

When("j'ajoute le produit {string} au panier", async function (produit: string) {
  await inventoryPage.ajouterAuPanier(produit);
});

When('je retire le produit {string} du panier', async function (produit: string) {
  await inventoryPage.retirerDuPanier(produit);
});

Then('le badge du panier affiche {string}', async function (nombre: string) {
  await inventoryPage.verifierBadgePanier(nombre);
});

When("j'ouvre le panier", async function () {
  await inventoryPage.ouvrirPanier();
  // Garde de navigation (pas l'assertion métier du scénario) : on confirme que le clic a bien
  // mené à cart.html, pour un message clair si ce n'est pas le cas. Même principe que
  // « je suis connecté en tant que » dans common.steps.ts, qui vérifie le catalogue.
  await cartPage.verifierPanierAffiche();
});

// Tableau Gherkin avec les colonnes « produit » et « prix »
Then('le panier contient exactement les produits suivants :', async function (tableau: DataTable) {
  const produits = tableau.hashes().map((ligne) => ({ nom: ligne.produit, prix: ligne.prix }));
  await cartPage.verifierContenu(produits);
});
