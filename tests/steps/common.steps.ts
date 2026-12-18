// tests/steps/common.steps.ts
// Phrases Gherkin partagées par les 3 parcours. Une phrase n'est définie qu'UNE fois :
// si votre parcours en a besoin, réutilisez-la au lieu de la redéfinir.
import { Given, Then } from '@cucumber/cucumber';
import { loginPage } from '../support/hooks';
import { MOT_DE_PASSE } from '../support/comptes';

Given('je suis sur la page de connexion', async function () {
  await loginPage.ouvrir();
});

// Exemple : Given je suis connecté en tant que "standard_user"
Given('je suis connecté en tant que {string}', async function (utilisateur: string) {
  await loginPage.ouvrir();
  await loginPage.seConnecter(utilisateur, MOT_DE_PASSE);
  await loginPage.verifierCatalogueAffiche();
});

Then('le catalogue des produits est affiché', async function () {
  await loginPage.verifierCatalogueAffiche();
});
