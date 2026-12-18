# language: fr
Fonctionnalité: Socle commun
  Scénario témoin du socle : il prouve que la config, les hooks, le secret
  et la CI fonctionnent avant que chacun crée sa branche de parcours.

  Scénario: Un utilisateur standard accède au catalogue
    Soit je suis connecté en tant que "standard_user"
    Alors le catalogue des produits est affiché
