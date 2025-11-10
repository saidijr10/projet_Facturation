import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Table from '../table';  // Assurez-vous que ce chemin est correct
import EditForm from '../EditForm';

function UserList() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [infoMessage, setInfoMessage] = useState(null);
    const [successMessage, setSuccessMessage] = useState(null);
    const [errorMessage, setErrorMessage] = useState(null);
    const [editingUser, setEditingUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        axios.get('http://localhost:8000/api/utilisateurs/')
            .then(response => {
                if (response.data && Array.isArray(response.data.results)) {
                    setUsers(response.data.results);
                } else {
                    setErrorMessage("Données des utilisateurs non disponibles.");
                }
                setLoading(false);
            })
            .catch(err => {
                setErrorMessage("Erreur lors de la récupération des utilisateurs.");
                setLoading(false);
            });
    }, []);
    

    const handleDelete = (username) => {
        axios.delete(`http://localhost:8000/api/utilisateurs/${username}/`)
            .then(() => {
                setUsers(users.filter(user => user.username !== username));
                setSuccessMessage("Utilisateur supprimé avec succès.");
            })
            .catch(err => setErrorMessage("Erreur lors de la suppression de l'utilisateur."));
    };

    const handleEdit = (username) => {
        setEditingUser(username);
    };

    const handleEditSuccess = () => {
        setEditingUser(null);
        axios.get('http://localhost:8000/api/utilisateurs/')
            .then(response => {
                if (response.data && Array.isArray(response.data.results)) {
                    setUsers(response.data.results);
                    setSuccessMessage("Utilisateur mis à jour avec succès.");
                } else {
                    setErrorMessage("Données des utilisateurs non disponibles.");
                }
            })
            .catch(err => setErrorMessage("Erreur lors de la mise à jour des utilisateurs."));
    };

    const handleAddClick = () => {
        navigate('/utilisateurs/add');
    };

    if (loading) return <div className="text-center py-4">Loading...</div>;

    const columns = ['Username', 'Nom', 'Prenom', 'Role', 'Actions'];

    return (
        <div className="max-w-4xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
            {infoMessage && <div className="text-blue-600 mb-4">{infoMessage}</div>}
            {successMessage && <div className="text-green-600 mb-4">{successMessage}</div>}
            {errorMessage && <div className="text-red-600 mb-4">{errorMessage}</div>}

            {editingUser ? (
                <EditForm entity="utilisateurs" id={editingUser} onSuccess={handleEditSuccess} />
            ) : (
                <Table
                    columns={columns}
                    data={users}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    ajouter={handleAddClick}
                />
            )}
        </div>
    );
}

export default UserList;
