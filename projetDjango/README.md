
tout d'abord (si ce n'est pas encore fait) acceder au dossier (Projet_SAIDI_Facturation) dans un terminale et taper la commande :

    pip install -r requirements.txt

    
# Gestion de Factures

Cette application web permet de gérer des factures, des clients et des prestataires. Elle utilise Django pour le backend et React pour le frontend.

## Fonctionnalités

- **Gestion des rôles** : Ajouter, modifier et supprimer des rôles.
- **Gestion des clients** : Ajouter, modifier et supprimer des clients.
- **Gestion des prestataires** : Ajouter, modifier et supprimer des prestataires.
- **Gestion des factures** : Créer, afficher, ajouter des prestataire, mettre à jour et marquer les factures comme payées ou non payées.

## Prérequis

- Python 3.6+
- Django
- Django REST Framework
- React
- Node.js
- npm ou yarn
- Tailwind CSS

## Installation

1. Ouvrir un terminal

2. Accéder au dossier qui contient l'environement virtuelle du projet 
(back/my_projet).

3. Configurer l'environnement virtuel et installer les dépendances Python :

    ```sh
    python3 -m venv venv
    sur mac :source venv/bin/activate  # Sur Windows, utilisez `venv\Scripts\activate` -->
    ```


4. Configurer la base de données :

    ```sh
    python3 manage.py makemigrations
    python3 manage.py migrate
    ```

5. ouvrir un nouveau terminal

6. Accéder au dossier `front` pour installer les dépendances JavaScript :

    ```sh
    cd front
    cd invoice-management-frontend
    npm install  # ou yarn install
    ```

## Utilisation

1. Lancer le backend Django :

    ```sh
    python manage.py runserver
    ```

2. Lancer le frontend React :

    ```sh
    cd frontend
    npm start  # ou yarn start
    ```

3. Accéder à l'application dans votre navigateur à l'adresse `http://127.0.0.1:3000` pour le frontend et `http://127.0.0.1:8000` pour le backend.

## Structure du Projet

