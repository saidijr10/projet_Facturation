import React from 'react';
import { Link } from 'react-router-dom';

function Index() {
    return (
        <div>
            <h1>Tableau de Bord</h1>
            <div className="index-buttons">
                <Link to="/clients">
                    <button>Liste des Clients</button>
                </Link>
                <Link to="/clients/add">
                    <button>Ajouter un Client</button>
                </Link>
                <Link to="/prestataires">
                    <button>Liste des Prestataires</button>
                </Link>
                <Link to="/prestataires/add">
                    <button>Ajouter un Prestataire</button>
                </Link>
                <Link to="/factures">
                    <button>Liste des Factures</button>
                </Link>
                <Link to="/presta_factures">
                    <button>Liste des Factures des Prestataires</button>
                </Link>
                <Link to="/utilisateurs">
                    <button>Liste des Utilisateurs</button>
                </Link>
                <Link to="/utilisateurs/add">
                    <button>Ajouter un Utilisateur</button>
                </Link>
                <Link to="/roles">
                    <button>Liste des Rôles</button>
                </Link>
                <Link to="/roles/add">
                    <button>Ajouter un Rôle</button>
                </Link>
            </div>
        </div>
    );
}

export default Index;
