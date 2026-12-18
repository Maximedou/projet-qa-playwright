# language: fr
Fonctionnalité: Commande complète (parcours 3)
  En tant que client connecté
  Je veux commander un produit
  Afin de recevoir ma commande au bon prix

  Scénario: Un client commande un sac à dos et la commande est confirmée
    Soit je suis connecté en tant que "standard_user"
    Quand j'ajoute le produit "Sauce Labs Backpack" au panier
    Et j'ouvre le panier
    Et je passe commande au nom de "Jean" "Dupont" "75001"
    Alors le récapitulatif affiche un sous-total de "$29.99", une taxe de "$2.40" et un total de "$32.39"
    Quand je termine la commande
    Alors la commande est confirmée
    Et le panier est vide
