// tests/support/comptes.ts
// Comptes de test de SauceDemo. Les identifiants sont publics (affichés sur la page de connexion),
// mais la règle du TP est : AUCUN mot de passe dans le dépôt.
// Le mot de passe est donc lu dans une variable d'environnement :
//  - en local  : $env:SAUCE_PASSWORD = "..."  (PowerShell) avant de lancer Cucumber
//  - en CI     : secret GitHub Actions SAUCE_PASSWORD, passé au job par le workflow
export const MOT_DE_PASSE = process.env.SAUCE_PASSWORD ?? '';

if (!MOT_DE_PASSE) {
  throw new Error('Variable SAUCE_PASSWORD absente : voir README.md, section « Mot de passe ».');
}

// Noms d'utilisateur utilisés dans les .feature (ce ne sont pas des secrets)
export const UTILISATEURS = {
  standard: 'standard_user',
  bloque: 'locked_out_user',
} as const;
