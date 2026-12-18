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
- Codegen brut de la connexion refusée dans `codegen/parcours-1-connexion-refusee.ts`, et
  messages d'erreur exacts relevés sur le site dans `PLAN_TESTS.md` avant le code.
- `LoginPage.verifierConnexionRefusee()` : trois preuves du refus (message exact avec
  `toHaveText`, URL de la page de connexion, bouton Login toujours affiché).
- `connexion-refusee.feature` : un Plan du scénario avec 4 exemples (compte bloqué, mot de passe
  faux, identifiant vide, mot de passe vide) ; dans les steps, le mot « valide » est traduit en
  `SAUCE_PASSWORD` pour qu'aucun mot de passe n'apparaisse dans le `.feature`.
- Test cassé volontairement (message modifié) pour vérifier qu'il échoue bien, puis réparé.

### Parcours 2 : panier (Abel)
- Codegen brut du panier dans `codegen/parcours-2-panier.ts`.
- Page Objects `InventoryPage` (ajout et retrait d'un produit par son nom, badge du panier) et
  `CartPage` (contenu exact du panier : noms et prix).
- `parcours-2-panier.feature` : 2 scénarios (ajout de 2 produits → badge `2` ; retrait d'un
  produit → badge `1`), contenu du panier vérifié avec un tableau Gherkin (DataTable).

### Parcours 3 : commande complète (Maxime)
- Codegen brut du checkout dans `codegen/parcours-3-checkout.ts` (mot de passe remplacé par
  `process.env.SAUCE_PASSWORD!`).
- Page Objects `InventoryPage` (ajout au panier, badge) et `CheckoutPage` (formulaire,
  récapitulatif, confirmation) : clics et touches inutiles du codegen retirés.
- `checkout.feature` et `checkout.steps.ts` : vérification des montants exacts
  (`Item total: $29.99`, `Tax: $2.40`, `Total: $32.39`), du message
  `Thank you for your order!` et du panier vidé.

### Relectures de PR
- **PR #1 (parcours 3, Maxime), relue par Abel** : conflit avec main sur `InventoryPage.ts` et
  `hooks.ts`, phrase « j'ajoute ... au panier » en double, ouverture du panier cachée dans un
  step. Corrigé dans la PR : une seule `InventoryPage`, phrases du parcours 2 réutilisées.
- **PR #2 (parcours 2, Abel), relue par Maxime** : le nom du produit était injecté dans une
  RegExp, donc un produit comme `Test.allTheThings() T-Shirt (Red)` n'aurait jamais été trouvé ;
  vérification placée dans un step « Quand ». Corrigé : `getByText(nom, { exact: true })`.
- **PR #3 (parcours 1, Ben), relue par Maxime** : `not.toHaveURL(...)` réussit tout de suite et
  ne prouve rien ; cas « mot de passe vide » manquant. Corrigé : `toHaveURL` positive et 4e
  exemple ajouté.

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
- **Regex dans un locator (parcours 2)** : les caractères spéciaux d'un nom de produit
  cassaient la recherche ; remplacée par une correspondance de texte exacte après la revue.
- **Conflit sur `PLAN_TESTS.md` (parcours 1)** : en intégrant main dans sa branche, le tableau
  de répartition avait été modifié des deux côtés ; résolu en gardant les deux lignes.
- **Méthode de fusion GitHub** : « Rebase and merge » refusait les branches contenant une
  fusion de main ; fusion faite en « Create a merge commit ».

## Usage de l'IA

- **Maxime** : Claude (assistant de code) pour générer le socle.
- **Ben** : [à confirmer par Ben : outil utilisé, pour quoi, ce qui a été vérifié à la main]
- **Abel** : [à confirmer par Abel : outil utilisé, pour quoi, ce qui a été vérifié à la main]
