import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

function EditFacture() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [facture, setFacture] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get(`http://localhost:8000/api/factures/${id}/`)
            .then(response => {
                setFacture(response.data);
                setLoading(false);
            })
            .catch(err => {
                setError(err);
                setLoading(false);
            });
    }, [id]);

    const handleChange = (e) => {
        const { name, value, checked, type } = e.target;
        setFacture(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.put(`http://localhost:8000/api/factures/${id}/`, facture)
            .then(() => {
                navigate('/factures');
            })
            .catch(err => {
                setError(err);
            });
    };

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error.message}</div>;

    return (
        <div>
            <h1>Modifier Facture</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Date</label>
                    <input
                        type="date"
                        name="date_facture"
                        value={facture.date_facture}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div>
                    <label>Client</label>
                    <input
                        type="text"
                        name="client"
                        value={facture.client}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div>
                    <label>Payée</label>
                    <input
                        type="checkbox"
                        name="payee"
                        checked={facture.payee}
                        onChange={handleChange}
                    />
                </div>
                <button type="submit">Enregistrer</button>
            </form>
        </div>
    );
}

export default EditFacture;
