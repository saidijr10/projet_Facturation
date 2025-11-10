import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';

const PrestaFacturesForm = ({ onSuccess }) => {
    const { num_facture } = useParams();
    const [factureList, setFactureList] = useState([]);
    const [prestaList, setPrestaList] = useState([]);
    const [selectedFacture, setSelectedFacture] = useState('');
    const [selectedPresta, setSelectedPresta] = useState('');
    const [nbrJours, setNbrJours] = useState('');
    const [successMessage, setSuccessMessage] = useState(null);
    const [errorMessage, setErrorMessage] = useState(null);

    useEffect(() => {
        const fetchFactureList = async () => {
            try {
                const response = await axios.get('/api/factures/');
                setFactureList(response.data);
            } catch (error) {
                console.error('Error fetching factures:', error);
                setErrorMessage('Error fetching factures');
            }
        };

        const fetchPrestaList = async () => {
            try {
                const response = await axios.get('/api/prestataires?actif=true');
                setPrestaList(response.data);
            } catch (error) {
                console.error('Error fetching prestataires:', error);
                setErrorMessage('Error fetching prestataires');
            }
        };

        fetchFactureList();
        fetchPrestaList();
    }, []);



    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            await axios.post('/api/presta_factures/', {
                facture: selectedFacture,
                presta: selectedPresta,
                nbr_jours: nbrJours
            });
            if (onSuccess) {
                onSuccess();
            }

            setSelectedFacture('');
            setSelectedPresta('');
            setNbrJours('');
            setSuccessMessage('Presta facture added successfully');
            setErrorMessage(null);
        } catch (error) {
            console.error('Error adding presta facture:', error);
            setErrorMessage('Error adding presta facture');
        }
    };

    return (
        <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md">
            <h1 className="text-2xl font-bold mb-6">Ajouter une Presta Facture</h1>
            
            {/* Success and Error Messages */}
            {successMessage && <div className="mb-4 p-4 text-green-700 bg-green-100 rounded-md">{successMessage}</div>}
            {errorMessage && <div className="mb-4 p-4 text-red-700 bg-red-100 rounded-md">{errorMessage}</div>}
            
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4">
                    <div>
                        <label htmlFor="facture" className="block text-sm font-medium text-gray-700">Facture</label>
                        <select
                            id="facture"
                            value={selectedFacture}
                            onChange={(e) => setSelectedFacture(e.target.value)}
                            required
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                        >
                            <option value="">Select a Facture</option>
                            {factureList.map((facture) => (
                                <option key={facture.id} value={facture.id}>
                                    {facture.num_facture}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="presta" className="block text-sm font-medium text-gray-700">Presta</label>
                        <select
                            id="presta"
                            value={selectedPresta}
                            onChange={(e) => setSelectedPresta(e.target.value)}
                            required
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                        >
                            <option value="">Select a Presta</option>
                            {prestaList.map((presta) => (
                                <option key={presta.id} value={presta.id}>
                                    {presta.nom} {presta.prenom}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="nbrJours" className="block text-sm font-medium text-gray-700">Nombre de jours</label>
                        <input
                            type="number"
                            id="nbrJours"
                            value={nbrJours}
                            onChange={(e) => setNbrJours(e.target.value)}
                            required
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                        />
                    </div>
                </div>

                <div className="flex justify-end space-x-4">
                    <Link to="/factures" className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                        Retour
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
};

export default PrestaFacturesForm;
