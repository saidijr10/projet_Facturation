import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function AddClient() {
    const [siret, setSiret] = useState('');
    const [nomEntreprise, setNomEntreprise] = useState('');
    const [adresse, setAdresse] = useState('');
    const [successMessage, setSuccessMessage] = useState(null);
    const [errorMessage, setErrorMessage] = useState(null);

    const handleSubmit = (event) => {
        event.preventDefault();
        axios.post('/api/clients/', { siret, nom_entreprise: nomEntreprise, adresse })
            .then(response => {
                setSuccessMessage('Client ajouté avec succès!');
                console.log('Client ajouté:', response.data);
            })
            .catch(error => {
                setErrorMessage('Erreur lors de l\'ajout du client.');
                setSuccessMessage(null);
                console.error('Erreur lors de l\'ajout du client:', error);
            });
    };

    return (
        <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md">
            <h1 className="text-2xl font-bold mb-6">Ajouter un Client</h1>
            
            {/* Success and Error Messages */}
            {successMessage && <div className="mb-4 p-4 text-green-700 bg-green-100 rounded-md">{successMessage}</div>}
            {errorMessage && <div className="mb-4 p-4 text-red-700 bg-red-100 rounded-md">{errorMessage}</div>}
            
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4">
                    <div>
                        <label htmlFor="siret" className="block text-sm font-medium text-gray-700">SIRET</label>
                        <input
                            type="text"
                            id="siret"
                            value={siret}
                            onChange={(e) => setSiret(e.target.value)}
                            required
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                        />
                    </div>
                    <div>
                        <label htmlFor="nom-entreprise" className="block text-sm font-medium text-gray-700">Nom de l'entreprise</label>
                        <input
                            type="text"
                            id="nom-entreprise"
                            value={nomEntreprise}
                            onChange={(e) => setNomEntreprise(e.target.value)}
                            required
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                        />
                    </div>
                    <div>
                        <label htmlFor="adresse" className="block text-sm font-medium text-gray-700">Adresse</label>
                        <input
                            type="text"
                            id="adresse"
                            value={adresse}
                            onChange={(e) => setAdresse(e.target.value)}
                            required
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                        />
                    </div>
                </div>

                <div className="flex justify-end space-x-4">
                    <Link to="/" className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                        Retour
                    </Link>
                    <Link to="/clients" className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                        Back to Client List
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

export default AddClient;
