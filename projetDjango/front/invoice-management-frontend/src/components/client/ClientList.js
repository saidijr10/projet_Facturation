import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import EditForm from '../EditForm';
import Table from '../table';

function ClientList() {
    const [clients, setClients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [infoMessage, setInfoMessage] = useState(null);
    const [successMessage, setSuccessMessage] = useState(null);
    const [errorMessage, setErrorMessage] = useState(null);
    const [editingClient, setEditingClient] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        axios.get('http://localhost:8000/api/clients/')
            .then(response => {
                setClients(response.data); // Extraire les clients depuis la clé 'results'
                setLoading(false);
            })
            .catch(err => {
                setErrorMessage("Erreur lors de la récupération des clients.");
                setLoading(false);
            });
    }, []);

    const handleDelete = (id) => {
        axios.delete(`http://localhost:8000/api/clients/${id}/`)
            .then(() => {
                setClients(clients.filter(client => client.id !== id));
                setSuccessMessage("Client supprimé avec succès.");
            })
            .catch(err => setErrorMessage("Erreur lors de la suppression du client."));
    };

    const handleEdit = (id) => {
        setEditingClient(id);
    };

    const handleEditSuccess = () => {
        setEditingClient(null);
        axios.get('http://localhost:8000/api/clients/')
            .then(response => {
                setClients(response.data);
                setSuccessMessage("Client mis à jour avec succès.");
            })
            .catch(err => setErrorMessage("Erreur lors de la mise à jour des clients."));
    };

    const handleAddClick = () => {
        navigate('/clients/add');
    };

    if (loading) return <div className="text-center py-4">Loading...</div>;

    const columns = ['ID', 'ID_CLI', 'SIRET', 'Nom de l\'Entreprise', 'Adresse', 'Actions'];

    return (
        <div className="max-w-4xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
            {infoMessage && <div className="text-blue-600 mb-4">{infoMessage}</div>}
            {successMessage && <div className="text-green-600 mb-4">{successMessage}</div>}
            {errorMessage && <div className="text-red-600 mb-4">{errorMessage}</div>}

            {editingClient ? (
                <EditForm entity="clients" id={editingClient} onSuccess={handleEditSuccess} />
            ) : (
                <Table
                    columns={columns}
                    data={clients || []} // Vérification conditionnelle pour s'assurer que 'clients' est défini
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    ajouter={handleAddClick}
                />
            )}
        </div>
    );
}

export default ClientList;
