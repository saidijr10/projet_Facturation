import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function CreateFacture() {
    const [dateFacture, setDateFacture] = useState('');
    const [client, setClient] = useState('');
    const [clients, setClients] = useState([]);
    const [numFacture, setNumFacture] = useState(null);
    const [successMessage, setSuccessMessage] = useState(null);
    const [errorMessage, setErrorMessage] = useState(null);

    useEffect(() => {
        // Fetch available clients
        const fetchClients = async () => {
            try {
                const response = await axios.get('/api/clients/');
                setClients(response.data || []);
            } catch (error) {
                console.error('Erreur lors de la récupération des clients:', error);
                setErrorMessage('Erreur lors de la récupération des clients');
            }
        };

        fetchClients();
    }, []);

    useEffect(() => {
        // Fetch next facture number
        const fetchNextNumFacture = async () => {
            try {
                const response = await axios.get('/api/factures/next-number/');
                setNumFacture(response.data.next_num_facture || 'N/A');
            } catch (error) {
                console.error('Erreur lors de la récupération du numéro de facture:', error);
                setErrorMessage('Erreur lors de la récupération du numéro de facture');
            }
        };

        fetchNextNumFacture();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('/api/factures/', {
                num_facture: numFacture,
                date: dateFacture,
                client: client,
                etat_facture: false // Set the default state
            });
            setSuccessMessage('Facture créée avec succès');
            setErrorMessage(null);
            // Redirect or clear form here if needed
        } catch (error) {
            console.error('Erreur lors de la création de la facture:', error.response || error);
            setErrorMessage('Erreur lors de la création de la facture: ' + (error.response?.data?.message || error.message));
        }
    };

    return (
        <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md">
            <h1 className="text-2xl font-bold mb-6">Créer une nouvelle facture</h1>
            
            {/* Success and Error Messages */}
            {successMessage && <div className="mb-4 p-4 text-green-700 bg-green-100 rounded-md">{successMessage}</div>}
            {errorMessage && <div className="mb-4 p-4 text-red-700 bg-red-100 rounded-md">{errorMessage}</div>}
            
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4">
                    <div>
                        <label htmlFor="num-facture" className="block text-sm font-medium text-gray-700">Numéro de Facture</label>
                        <input
                            type="text"
                            id="num-facture"
                            value={numFacture || 'En cours de génération...'}
                            readOnly
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                        />
                    </div>
                    <div>
                        <label htmlFor="date-facture" className="block text-sm font-medium text-gray-700">Date de Facture</label>
                        <input
                            type="date"
                            id="date-facture"
                            value={dateFacture}
                            onChange={(e) => setDateFacture(e.target.value)}
                            required
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                        />
                    </div>
                    <div>
                        <label htmlFor="client" className="block text-sm font-medium text-gray-700">Client</label>
                        <select
                            id="client"
                            value={client}
                            onChange={(e) => setClient(e.target.value)}
                            required
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                        >
                            <option value="">Sélectionnez un client</option>
                            {clients.map(c => (
                                <option key={c.id} value={c.id}>{c.nom_entreprise}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="flex justify-end space-x-4">
                    <Link to="/" className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                        Retour
                    </Link>
                    <Link to="/factures" className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                        Back to Facture List
                    </Link>
                    <button
                        type="submit"
                        className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                    >
                        Ajouter
                    </button>
                </div>
            </form>
        </div>
    );
}

export default CreateFacture;
