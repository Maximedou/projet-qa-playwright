// tests/steps/connexion-refusee.steps.ts : parcours 1 (cas négatif)
// Aucun locator ici : chaque étape appelle une méthode de LoginPage.
// La phrase « je suis sur la page de connexion » vient de common.steps.ts (non redéfinie).
import { When, Then } from '@cucumber/cucumber';
import { loginPage } from '../support/hooks';
import { MOT_DE_PASSE } from '../support/comptes';

// Traduit les mots du .feature en valeurs réelles :
//  - « valide » : le vrai mot de passe, lu dans SAUCE_PASSWORD (jamais écrit dans le dépôt)
//  - « vide »   : champ laissé vide
//  - sinon      : la valeur telle quelle (ex. mauvais_mdp)
function valeur(saisie: string): string {
  if (saisie === 'valide') return MOT_DE_PASSE;
  if (saisie === 'vide') return '';
  return saisie;
}

When(
  "je me connecte avec l'utilisateur {string} et le mot de passe {string}",
  async function (utilisateur: string, motDePasse: string) {
    await loginPage.seConnecter(valeur(utilisateur), valeur(motDePasse));
  },
);

Then('la connexion est refusée avec le message {string}', async function (message: string) {
  await loginPage.verifierConnexionRefusee(message);
});
