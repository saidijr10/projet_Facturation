import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function AddPresta() {
    const [nom, setNom] = useState('');
    const [prenom, setPrenom] = useState('');
    const [dateintegr, setDateintegr] = useState('');
    const [email, setEmail] = useState('');
    const [actif, setActif] = useState(true);
    const [tjm, setTjm] = useState('');
    const [successMessage, setSuccessMessage] = useState(null);
    const [errorMessage, setErrorMessage] = useState(null);

    const handleSubmit = (event) => {
        event.preventDefault();
        axios.post('/api/prestataires/', {
            nom, prenom, dateintegr, email, actif, tjm
        })
            .then(response => {
                setSuccessMessage('prestataire ajouté avec succès!');
                console.log('Prestataire ajouté:', response.data);
                
            })
            .catch(error => {
                setErrorMessage('Erreur lors de l\'ajout du prestataire.');
                setSuccessMessage(null);
                console.error('Erreur lors de l\'ajout du prestataire:', error);
            });
    };

    return (

    
        <div className="max-w-4xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
            <h1 className="text-2xl font-bold mb-6">Ajouter un Prestataire</h1>

            {successMessage && <div className="mb-4 p-4 text-green-700 bg-green-100 rounded-md">{successMessage}</div>}
            {errorMessage && <div className="mb-4 p-4 text-red-700 bg-red-100 rounded-md">{errorMessage}</div>}
            
            <form onSubmit={handleSubmit} className="space-y-6 divide-y divide-gray-200">
                <div className="space-y-6">
                    <div className="sm:grid sm:grid-cols-3 sm:items-start sm:gap-4 sm:border-t sm:border-gray-200 sm:pt-5">
                        <label htmlFor="nom" className="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2">
                            Nom
                        </label>
                        <div className="mt-1 sm:col-span-2 sm:mt-0">
                            <input
                                type="text"
                                id="nom"
                                value={nom}
                                onChange={(e) => setNom(e.target.value)}
                                required
                                className="block w-full max-w-lg rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                            />
                        </div>
                    </div>
                    <div className="sm:grid sm:grid-cols-3 sm:items-start sm:gap-4 sm:border-t sm:border-gray-200 sm:pt-5">
                        <label htmlFor="prenom" className="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2">
                            Prénom
                        </label>
                        <div className="mt-1 sm:col-span-2 sm:mt-0">
                            <input
                                type="text"
                                id="prenom"
                                value={prenom}
                                onChange={(e) => setPrenom(e.target.value)}
                                required
                                className="block w-full max-w-lg rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                            />
                        </div>
                    </div>
                    <div className="sm:grid sm:grid-cols-3 sm:items-start sm:gap-4 sm:border-t sm:border-gray-200 sm:pt-5">
                        <label htmlFor="dateintegr" className="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2">
                            Date d'intégration
                        </label>
                        <div className="mt-1 sm:col-span-2 sm:mt-0">
                            <input
                                type="date"
                                id="dateintegr"
                                value={dateintegr}
                                onChange={(e) => setDateintegr(e.target.value)}
                                required
                                className="block w-full max-w-lg rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                            />
                        </div>
                    </div>
                    <div className="sm:grid sm:grid-cols-3 sm:items-start sm:gap-4 sm:border-t sm:border-gray-200 sm:pt-5">
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2">
                            Email
                        </label>
                        <div className="mt-1 sm:col-span-2 sm:mt-0">
                            <input
                                type="email"
                                id="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="block w-full max-w-lg rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                            />
                        </div>
                    </div>
                    <div className="sm:grid sm:grid-cols-3 sm:items-start sm:gap-4 sm:border-t sm:border-gray-200 sm:pt-5">
                        <label htmlFor="actif" className="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2">
                            Actif
                        </label>
                        <div className="mt-1 sm:col-span-2 sm:mt-0">
                            <input
                                type="checkbox"
                                id="actif"
                                checked={actif}
                                onChange={() => setActif(!actif)}
                                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                            />
                        </div>
                    </div>
                    <div className="sm:grid sm:grid-cols-3 sm:items-start sm:gap-4 sm:border-t sm:border-gray-200 sm:pt-5">
                        <label htmlFor="tjm" className="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2">
                            TJM
                        </label>
                        <div className="mt-1 sm:col-span-2 sm:mt-0">
                            <input
                                type="number"
                                id="tjm"
                                value={tjm}
                                onChange={(e) => setTjm(e.target.value)}
                                required
                                className="block w-full max-w-lg rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                            />
                        </div>
                    </div>
                </div>
                <div className="pt-5">
                    <div className="flex justify-end space-x-4">
                        <Link to="/">
                            <button
                                type="button"
                                className="rounded-md border border-gray-300 bg-white py-2 px-4 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                            >
                                Retour
                            </button>
                        </Link>
                        <Link to="/prestataires">
                            <button
                                type="button"
                                className="rounded-md border border-gray-300 bg-white py-2 px-4 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                            >
                                Retour à la liste des prestataires
                            </button>
                        </Link>
                        <button
                            type="submit"
                            className="inline-flex justify-center rounded-md border border-transparent bg-indigo-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                        >
                            Ajouter
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}

export default AddPresta;
