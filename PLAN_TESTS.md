# Plan de tests : SauceDemo

Site testé : https://www.saucedemo.com/ (boutique de démonstration, aucun achat réel).
Comptes : `standard_user` (normal), `locked_out_user` (compte bloqué). Mot de passe : variable
`SAUCE_PASSWORD` (voir README).

Les résultats attendus ci-dessous sont écrits **avant** l'automatisation. Chaque responsable
complète **uniquement sa section** sur sa branche (moins de conflits git).

| # | Parcours | Type | Responsable | Branche |
| --- | --- | --- | --- | --- |
| 1 | Connexion d'un compte bloqué | négatif | [À COMPLÉTER] | `feature/parcours-1` |
| 2 | Ajout de produits au panier | positif | Abel | `feature/parcours-2` |
| 3 | Commande complète (checkout) | positif | Maxime | `feature/parcours-3` |

Phrase commune déjà disponible (`tests/steps/common.steps.ts`) :
`Soit je suis connecté en tant que "standard_user"` ; ne pas la redéfinir.

## Parcours 1 : connexion d'un compte bloqué (cas négatif)

- **Justification métier :** un compte suspendu ne doit jamais accéder à la boutique, et
  l'utilisateur doit comprendre pourquoi (message explicite, pas une page blanche).
- **Données :** utilisateur `locked_out_user`, mot de passe valide (`SAUCE_PASSWORD`).
- **Étapes :** ouvrir la page de connexion, saisir les identifiants, cliquer sur Login.
- **Résultat attendu :**
  - message d'erreur exact : `Epic sadface: Sorry, this user has been locked out.`
  - l'URL reste celle de la page de connexion (pas de `inventory.html`).
- **Piste de variante (Scenario Outline) :** mot de passe faux, champ utilisateur vide.
  [À COMPLÉTER par le responsable : messages exacts relevés sur le site]

## Parcours 2 : ajout de produits au panier

- **Justification métier :** le panier est le point d'entrée de toute vente ; un mauvais
  compteur ou un produit manquant fait perdre la commande.
- **Données :** `standard_user` ; produits `Sauce Labs Backpack` et `Sauce Labs Bike Light`.
- **Étapes :** se connecter, ajouter les 2 produits depuis le catalogue, ouvrir le panier.
- **Résultat attendu :**
  - le badge du panier affiche `2` ;
  - le panier liste exactement les 2 produits, avec leurs prix `$29.99` et `$9.99`.
- **Variante (2e scénario) :** ajouter les 2 produits, puis retirer `Sauce Labs Backpack`
  depuis le catalogue (bouton `Remove`).
  - le badge du panier affiche `1` ;
  - le panier ne liste plus que `Sauce Labs Bike Light` à `$9.99`.
- **Automatisation :** `tests/features/parcours-2-panier.feature`, étapes dans
  `tests/steps/panier.steps.ts`, Page Objects `InventoryPage` (catalogue, badge) et
  `CartPage` (contenu exact du panier : noms et prix, ni plus ni moins).

## Parcours 3 : commande complète (checkout)

- **Justification métier :** c'est le parcours qui génère le chiffre d'affaires ; le total
  affiché doit être juste et la commande doit être confirmée.
- **Données :** `standard_user` ; produit `Sauce Labs Backpack` ; client
  `Jean` / `Dupont` / code postal `75001`.
- **Étapes :** se connecter, ajouter le produit, panier → Checkout, remplir les informations,
  Continue, vérifier le récapitulatif, Finish.
- **Résultat attendu :**
  - récapitulatif : `Item total: $29.99`, `Tax: $2.40`, `Total: $32.39` ;
  - page finale : titre `Thank you for your order!` et URL `checkout-complete.html` ;
  - le badge du panier a disparu (panier vidé).
- Valeurs relevées sur le site le 18/12 avant le code.
