# Projet QA : tests E2E de SauceDemo

Tests automatisés du site de démonstration [SauceDemo](https://www.saucedemo.com/) avec
Playwright, des Page Objects et Cucumber (Gherkin en français). Projet du jour 2, ESIEA.

## Installation

```powershell
npm ci
npx playwright install chromium
```

## Mot de passe

Aucun mot de passe n'est dans le dépôt. Les scénarios lisent la variable `SAUCE_PASSWORD`
(le mot de passe commun des comptes de test, affiché sur la page de connexion de SauceDemo).

- En local, avant de lancer les tests (la variable ne vaut que pour la fenêtre ouverte) :
  ```bat
  :: invite de commandes cmd
  set SAUCE_PASSWORD=<mot de passe affiché sur saucedemo.com>
  ```
  ```powershell
  # PowerShell
  $env:SAUCE_PASSWORD = "<mot de passe affiché sur saucedemo.com>"
  ```
- En CI : secret GitHub `SAUCE_PASSWORD` (Settings > Secrets and variables > Actions).

## Commandes

| Commande | Effet |
| --- | --- |
| `npm run test:bdd` | lance tous les scénarios Cucumber (headless) |
| `npm run test:bdd:headed` | idem, navigateur visible et ralenti |
| `npx cucumber-js tests/features/xxx.feature` | lance un seul fichier |
| `npm run codegen` | enregistre un parcours (copier le code brut dans `codegen/`) |

Le rapport HTML est écrit dans `reports/cucumber-report.html`. En CI, il est téléchargeable
dans l'artefact `rapports-tests` de chaque exécution (onglet Actions).

## Parcours testés

Détail (données, résultats attendus, justification métier) dans [PLAN_TESTS.md](PLAN_TESTS.md).

| # | Parcours | Type | Responsable |
| --- | --- | --- | --- |
| 1 | Connexion refusée (compte bloqué, identifiants invalides) | négatif | Ben Aymar |
| 2 | Ajout et retrait de produits dans le panier | positif | Abel Correia |
| 3 | Commande complète jusqu'à la confirmation | positif | Maxime Douchet |

## Arborescence

```
codegen/            code brut enregistré par le codegen (un fichier par parcours)
tests/features/     scénarios Gherkin (.feature)
tests/steps/        définitions des étapes ; phrases communes dans common.steps.ts
tests/pages/        Page Objects
tests/support/      hooks (création des Page Objects) et comptes de test
.github/workflows/  CI GitHub Actions
```

## Règles de l'équipe

- Une branche par parcours (`feature/parcours-1`, `-2`, `-3`) ; rien n'arrive sur main sans
  Pull Request relue et CI verte.
- Pas de `waitForTimeout`, pas d'option `--parallel`.
- Une phrase Gherkin n'est définie qu'une fois.
