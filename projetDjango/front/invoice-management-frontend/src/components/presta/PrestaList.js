import React, { useState, useEffect } from 'react';
import axios from 'axios';
import EditForm from '../EditForm';
import { Link } from 'react-router-dom';

function PrestaList() {
    const [prestataires, setPrestataires] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editingPrestataire, setEditingPrestataire] = useState(null);

    useEffect(() => {
        axios.get('http://localhost:8000/api/prestataires/')
            .then(response => {
                setPrestataires(response.data || []); // Ensure prestataires is an array
                setLoading(false);
            })
            .catch(err => {
                setError(err);
                setLoading(false);
            });
    }, []);

    const handleDelete = (id) => {
        axios.delete(`http://localhost:8000/api/prestataires/${id}/`)
            .then(() => {
                setPrestataires(prestataires.filter(prestataire => prestataire.id !== id));
            })
            .catch(err => setError(err));
    };

    const handleEdit = (id) => {
        setEditingPrestataire(id);
    };

    const handleEditSuccess = () => {
        setEditingPrestataire(null);
        axios.get('http://localhost:8000/api/prestataires/')
            .then(response => setPrestataires(response.data.results || []))
            .catch(err => setError(err));
    };

    const handleToggleActive = (id) => {
        const prestataire = prestataires.find(p => p.id === id);
        if (!prestataire) return;

        axios.patch(`http://localhost:8000/api/prestataires/${id}/`, {
            actif: !prestataire.actif
        })
        .then(() => {
            setPrestataires(prestataires.map(p =>
                p.id === id ? { ...p, actif: !p.actif } : p
            ));
        })
        .catch(err => setError(err));
    };

    if (loading) return <div className="text-center py-4">Loading...</div>;
    if (error) return <div className="text-center py-4 text-red-600">Error: {error.message}</div>;

    const columns = ['ID', 'Nom', 'Prénom', 'État', 'TJM', 'Actions'];

    return (
        <div className="max-w-4xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
            <h1 className="text-xl font-semibold text-gray-900">Liste des Prestataires</h1>
            {editingPrestataire ? (
                <EditForm entity="prestataires" id={editingPrestataire} onSuccess={handleEditSuccess} />
            ) : (
                <>
                    <div className="mb-4 flex justify-end">
                        <Link to="/prestataires/add">
                            <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
                                Add
                            </button>
                        </Link>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-300">
                            <thead className="bg-gray-50">
                                <tr>
                                    {columns.map((col, index) => (
                                        <th key={index} scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                                            {col}
                                        </th>
                                    ))}
                                    {/* <th className="relative py-3.5 pl-3 pr-4 sm:pr-6">
                                        <span className="sr-only">Actions</span>
                                    </th> */}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 bg-white">
                                {prestataires.map(prestataire => (
                                    <tr key={prestataire.id}>
                                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{prestataire.id_pres}</td>
                                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{prestataire.nom}</td>
                                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{prestataire.prenom}</td>
                                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{prestataire.actif ? 'Actif' : 'Non Actif'}</td>
                                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{prestataire.tjm}</td>
                                        <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                                            <button
                                                onClick={() => handleEdit(prestataire.id)}
                                                className="text-indigo-600 hover:text-indigo-900"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleDelete(prestataire.id)}
                                                className="text-red-600 hover:text-red-900 ml-2"
                                            >
                                                Delete
                                            </button>
                                            <button
                                                onClick={() => handleToggleActive(prestataire.id)}
                                                className={`${
                                                    prestataire.actif ? 'text-red-600 hover:text-red-900' : 'text-green-600 hover:text-green-900'
                                                } ml-2`}
                                            >
                                                {prestataire.actif ? 'Non Actif' : 'Actif'}
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </>
            )}
        </div>
    );
}

export default PrestaList;
