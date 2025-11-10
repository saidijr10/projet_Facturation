import React, { useState, useEffect } from 'react';
import axios from 'axios';

function EditForm({ entity, id, onSuccess }) {
    const [data, setData] = useState(null);
    const [formData, setFormData] = useState({});
    const [error, setError] = useState(null);

    useEffect(() => {
        axios.get(`http://localhost:8000/api/${entity}/${id}/`)
            .then(response => {
                setData(response.data);
                setFormData(response.data);
            })
            .catch(err => setError(err));
    }, [entity, id]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.put(`http://localhost:8000/api/${entity}/${id}/`, formData)
            .then(() => {
                onSuccess();
            })
            .catch(err => setError(err));
    };

    if (error) return <div className="text-red-500">Erreur: {error.message}</div>;
    if (!data) return <div className="text-gray-500">Chargement...</div>;

    return (
        <div className="max-w-4xl mx-auto py-6">
            <h1 className="text-2xl font-bold mb-4">Modifier {entity.slice(0, -1)}</h1>
            <form onSubmit={handleSubmit} className="space-y-6 divide-y divide-gray-200">
                {Object.keys(formData).map((key) => (
                    key !== 'id' && (
                        <div key={key} className="sm:grid sm:grid-cols-3 sm:items-start sm:gap-4 sm:border-t sm:border-gray-200 sm:pt-5">
                            <label htmlFor={key} className="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2">
                                {key.charAt(0).toUpperCase() + key.slice(1)}
                            </label>
                            <div className="mt-1 sm:col-span-2 sm:mt-0">
                                <input
                                    type="text"
                                    id={key}
                                    name={key}
                                    value={formData[key]}
                                    onChange={handleChange}
                                    className="block w-full max-w-lg rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                />
                            </div>
                        </div>
                    )
                ))}
                <div className="pt-5">
                    <div className="flex justify-end">
                        <button
                            type="button"
                            className="rounded-md border border-gray-300 bg-white py-2 px-4 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                            onClick={() => window.history.back()}
                        >
                            Annuler
                        </button>
                        <button
                            type="submit"
                            className="ml-3 inline-flex justify-center rounded-md border border-transparent bg-indigo-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                        >
                            Enregistrer
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}

export default EditForm;
