

tout d'abord (si ce n'est pas encore fait) acceder au dossier (Projet_SAIDI_Facturation) dans un terminale et taper la commande :

    pip install -r requirements.txt

# Gestion de Factures

Cette application web permet de gérer des factures, des clients, des prestataires et des utilisateurs. Elle utilise Flask pour le backend et SQLAlchemy pour la gestion de la base de données.

## Fonctionnalités

- **Gestion des utilisateurs** : Ajouter, modifier et supprimer des utilisateurs avec différents rôles (admin, agent_facturation).
- **Gestion des rôles** : Ajouter, modifier et supprimer des rôles.
- **Gestion des clients** : Ajouter, modifier et supprimer des clients.
- **Gestion des prestataires** : Ajouter, modifier et supprimer des prestataires.
- **Gestion des factures** : Créer, afficher, mettre à jour et marquer les factures comme payées ou non payées.

## Prérequis

- Python 3.6+   
- Flask
- SQLAlchemy
- Flask-WTF
- Flask-Login
- Flask-Migrate
- num2words
- weasyprint

## Installation
1. ouvrir un terminal

2. Acceder au dossier qui contient le fichier app.py (projetFlask)

3. Configurez la base de données :
    flask db init
    flask db migrate
    flask db upgrade

## Utilisation

1. Lancez l'application :

    flask run 
    ou 
    python3 app.py


2. Accédez à l'application dans votre navigateur à l'adresse `http://127.0.0.1:5000`.


3. il existe 2 utilisateur:
a. identifiant : admin 
mdp: admin
role: admin

b.  identifient : agent1 
mdp: azerty
role: agent_facturation


