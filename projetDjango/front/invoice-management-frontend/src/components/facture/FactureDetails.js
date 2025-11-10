import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { useReactToPrint } from 'react-to-print';
import { ToWords } from 'to-words'; // Importer la fonction toWords

const FactureDetails = () => {
    const { num_facture } = useParams(); // Get the facture number from the URL
    const [facture, setFacture] = useState(null);
    const [loading, setLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState(null);
    const navigate = useNavigate();
    const componentRef = useRef();

    const handlePrint = useReactToPrint({
        content: () => componentRef.current,
    });

    useEffect(() => {
        const fetchFactureDetails = async () => {
            try {
                const response = await axios.get(`/facturesd/${num_facture}/`);
                setFacture(response.data);
            } catch (error) {
                setErrorMessage('Erreur lors de la récupération des détails de la facture : ' + error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchFactureDetails();
    }, [num_facture]);

    if (loading) return <p className="text-center text-gray-500">Chargement...</p>;
    if (errorMessage) return <div className="alert alert-danger">{errorMessage}</div>;

    if (!facture) return <p className="text-center text-gray-500">Aucun détail trouvé</p>;

    const toWords = new ToWords({
        localeCode: 'fr-FR',
        converterOptions: {
            currency: false,
            ignoreDecimal: false,
            ignoreZeroCurrency: false,
            doNotAddOnly: false,
            currencyOptions: {
                name: 'Dirham',
                plural: 'Dirhams',
                symbol: 'DH',
                fractionalUnit: {
                    name: 'Centime',
                    plural: 'Centimes',
                    symbol: '',
                },
            },
        },
    });

    // Convertir le montant total en lettres en français
    const totalInWords = facture.total_ttc ? toWords.convert(facture.total_ttc) + ' dirhams TTC' : '';

    return (
        <div className="container mx-auto p-6 bg-white shadow-md rounded-lg" ref={componentRef}>
            <h1 className="text-3xl font-semibold mb-4 border-b pb-2">Détails de la Facture</h1>
            <div className="mb-6">
                <p><strong className="font-medium">Numéro de Facture :</strong> {facture.num_facture}</p>
                <p><strong className="font-medium">Date de Facturation :</strong> {facture.date}</p>
                <p><strong className="font-medium">Client :</strong> {facture.client}</p>
            </div>
            <div className="mb-6">
                <h2 className="text-2xl font-semibold mb-2">Prestations :</h2>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-300">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID Presta</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nom</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nombre de jours</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">TJM (DH)</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Montant (DH) HT</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {facture.presta_factures.map(pf => (
                                <tr key={pf.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pf.presta}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pf.nom_presta}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pf.nbr_jours}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pf.tjm ? pf.tjm.toFixed(2) : 'N/A'}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pf.montant ? pf.montant.toFixed(2) : 'N/A'}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <p><strong className="font-medium">Montant Total :</strong> {facture.total ? facture.total.toFixed(2) : 'N/A'} DH</p>
                    <p><strong className="font-medium">Montant Total TTC :</strong> {facture.total_ttc ? facture.total_ttc.toFixed(2) : 'N/A'} DH</p>
                    <p className="mt-4"><strong className="font-medium">La présente facture a été arrêtée à la somme de :</strong> {totalInWords}</p>
                </div>
            </div>
            <div className="flex justify-between mt-4">
                <button
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded no-print"
                    onClick={() => navigate('/factures')}
                >
                    Retour à la liste des factures
                </button>
                <button
                    className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded no-print"
                    onClick={handlePrint}
                >
                    Télécharger en PDF
                </button>
            </div>
            <style>
                {`
                @media print {
                    .no-print {
                        display: none;
                    }
                }
                `}
            </style>
        </div>
    );
};

export default FactureDetails;
