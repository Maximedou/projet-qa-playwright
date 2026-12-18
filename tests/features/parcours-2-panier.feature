# language: fr
Fonctionnalité: Ajout de produits au panier
  Le panier est le point d'entrée de toute vente : un mauvais compteur ou un produit
  manquant fait perdre la commande.

  Contexte:
    Soit je suis connecté en tant que "standard_user"

  Scénario: Ajouter deux produits au panier depuis le catalogue
    Quand j'ajoute le produit "Sauce Labs Backpack" au panier
    Et j'ajoute le produit "Sauce Labs Bike Light" au panier
    Alors le badge du panier affiche "2"
    Quand j'ouvre le panier
    Alors le panier contient exactement les produits suivants :
      | produit               | prix   |
      | Sauce Labs Backpack   | $29.99 |
      | Sauce Labs Bike Light | $9.99  |

  Scénario: Retirer un produit du panier met à jour le badge
    Quand j'ajoute le produit "Sauce Labs Backpack" au panier
    Et j'ajoute le produit "Sauce Labs Bike Light" au panier
    Et je retire le produit "Sauce Labs Backpack" du panier
    Alors le badge du panier affiche "1"
    Quand j'ouvre le panier
    Alors le panier contient exactement les produits suivants :
      | produit               | prix  |
      | Sauce Labs Bike Light | $9.99 |
