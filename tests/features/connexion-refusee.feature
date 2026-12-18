# language: fr
@parcours-1
Fonctionnalité: Connexion refusée (parcours 1, cas négatif)
  En tant que boutique, je refuse l'accès à un compte bloqué ou à des identifiants
  invalides, et j'explique pourquoi avec un message précis.
  Résultats attendus relevés avant le code : voir PLAN_TESTS.md, parcours 1.

  Plan du scénario: La connexion est refusée avec un message précis (<cas>)
    Soit je suis sur la page de connexion
    Quand je me connecte avec l'utilisateur "<utilisateur>" et le mot de passe "<mot de passe>"
    Alors la connexion est refusée avec le message "<message>"

    Exemples:
      | cas               | utilisateur     | mot de passe | message                                                                    |
      | compte bloqué     | locked_out_user | valide       | Epic sadface: Sorry, this user has been locked out.                        |
      | mot de passe faux | standard_user   | mauvais_mdp  | Epic sadface: Username and password do not match any user in this service |
      | identifiant vide  | vide            | vide         | Epic sadface: Username is required                                         |
      | mot de passe vide | standard_user   | vide         | Epic sadface: Password is required                                         |
