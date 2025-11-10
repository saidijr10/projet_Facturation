import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import TableFacture from '../tableFacture';

function FactureList() {
    const [factures, setFactures] = useState([]);
    const [loading, setLoading] = useState(true);
    const [successMessage, setSuccessMessage] = useState(null);
    const [errorMessage, setErrorMessage] = useState(null);

    const navigate = useNavigate();

    useEffect(() => {
        fetchFactures();
    }, []);

    const fetchFactures = async () => {
        try {
            const response = await axios.get('/api/factures/');
            setFactures(response.data || []); // Ensure factures is always an array
        } catch (error) {
            console.error('Error fetching factures:', error);
            setErrorMessage('Erreur lors de la récupération des factures');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (num_facture) => {
        try {
            await axios.delete(`/api/factures/${num_facture}/`);
            setFactures(factures.filter(facture => facture.num_facture !== num_facture));
            setSuccessMessage('Facture supprimée avec succès');
        } catch (error) {
            setErrorMessage('Erreur lors de la suppression de la facture');
        }
    };

    const handleViewDetails = (num_facture) => {
        navigate(`/factures/${num_facture}/details`);
    };

    const handlepresta_facture = () => {
        navigate(`/factures/presta_facture`);
    };

    const handleToggleEtat = async (num_facture) => {
        try {
            const facture = factures.find(f => f.num_facture === num_facture);
            const newEtat = !facture.etat_facture;
            await axios.patch(`/api/factures/${num_facture}/`, { etat_facture: newEtat });
            setFactures(factures.map(f => f.num_facture === num_facture ? { ...f, etat_facture: newEtat } : f));
            setSuccessMessage('État de la facture mis à jour');
        } catch (error) {
            setErrorMessage('Erreur lors de la mise à jour de l\'état de la facture');
        }
    };

    const handleAdd = () => {
        navigate('/factures/ajouter');
    };

    return (
        <div>
            {loading ? (
                <p>Loading...</p>
            ) : (
                <>
                    {successMessage && <div className="alert alert-success">{successMessage}</div>}
                    {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}
                    {factures.length > 0 ? (
                        <TableFacture
                            columns={['id', 'Numéro', 'Date', 'Client', 'État', 'Actions']}
                            data={factures}
                            onDelete={handleDelete}
                            toggleEtat={handleToggleEtat}
                            onViewDetails={handleViewDetails}
                            ajouter={handleAdd}
                            ajouterPresta={handlepresta_facture}
                        />
                    ) : (
                        <div>
                            <p>Aucune facture trouvée.</p>
                            <div className="mb-4">
                                <button
                                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                                    onClick={handleAdd}
                                >
                                    Ajouter une Facture
                                </button>
                            </div>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}

export default FactureList;
