# Journal de bord : jour 2

Projet : tests E2E de SauceDemo (Playwright, Page Objects, Cucumber), en trinôme.

## Équipe

| Membre | Rôle | Branche |
| --- | --- | --- |
| Ben Aymar | parcours 1 : connexion refusée (cas négatif) | `feature/parcours-1` |
| Abel Correia | parcours 2 : panier | `feature/parcours-2` |
| Maxime Douchet | socle commun + parcours 3 : commande complète | `feature/parcours-3` |

## Qui a fait quoi

### Socle commun (Maxime, poussé directement sur main avant les branches)
- Reprise de la configuration du jour 1 : `package.json`, `tsconfig.json`, `cucumber.json`.
- `tests/support/hooks.ts` : le hook Before ouvre une page neuve et crée les Page Objects,
  exportés pour les steps (objets neufs à chaque scénario).
- `LoginPage` partagé, phrases communes dans `tests/steps/common.steps.ts`, scénario témoin.
- CI GitHub Actions : Cucumber seul, dans l'image Docker Playwright, rapports publiés en
  artefact avec `if: ${{ !cancelled() }}`, mot de passe passé par le secret `SAUCE_PASSWORD`.
- `PLAN_TESTS.md` : répartition des 3 parcours et résultats attendus, relevés sur le site avant le code.

### Parcours 1 : connexion refusée (Ben)
- [À COMPLÉTER par Ben : codegen, Page Object, scénarios, assertions]

### Parcours 2 : panier (Abel)
- [À COMPLÉTER par Abel : codegen, Page Objects, scénarios, assertions]

### Parcours 3 : commande complète (Maxime)
- Codegen brut du checkout dans `codegen/parcours-3-checkout.ts` (mot de passe remplacé par
  `process.env.SAUCE_PASSWORD!`).
- Page Objects `InventoryPage` (ajout au panier, badge) et `CheckoutPage` (formulaire,
  récapitulatif, confirmation) : clics et touches inutiles du codegen retirés.
- `checkout.feature` et `checkout.steps.ts` : vérification des montants exacts
  (`Item total: $29.99`, `Tax: $2.40`, `Total: $32.39`), du message
  `Thank you for your order!` et du panier vidé.

### Relectures de PR
- [À COMPLÉTER : qui a relu quelle PR, et le commentaire technique principal]

## Difficultés rencontrées

- **Première CI rouge sur main** : le secret `SAUCE_PASSWORD` n'était pas encore créé sur
  GitHub. Le log affichait « Variable SAUCE_PASSWORD absente » ; après ajout du secret, le run
  relancé est passé au vert.
- **Mot de passe enregistré par le codegen** : le codegen écrit le mot de passe en clair ; il a
  été remplacé par la variable d'environnement avant chaque commit.
- **`InventoryPage.ts` créé par les parcours 2 et 3 en parallèle** : conflit attendu à la
  fusion, résolu en gardant une seule classe avec les méthodes des deux côtés.
- **Variable d'environnement sous Windows** : `$env:...` ne marche que dans PowerShell ; dans
  l'invite cmd, il faut `set SAUCE_PASSWORD=...`.
- [À COMPLÉTER par Ben et Abel]

## Usage de l'IA

- **Maxime** : Claude (assistant de code) pour générer le socle.
- [À COMPLÉTER par Ben et Abel : outil utilisé, pour quoi, ce qui a été vérifié à la main]
