// src/components/TableFacture.jsx
import React from 'react';

const TableFacture = ({ columns, data, onDelete, toggleEtat, onViewDetails, ajouter, ajouterPresta }) => {
    return (
        <div className="px-4 sm:px-6 lg:px-8">
            <div className="sm:flex sm:items-center">
                <div className="sm:flex-auto">
                    <h1 className="text-xl font-semibold text-gray-900">Liste des Factures</h1>
                </div>
                <div className="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
                    <button
                        onClick={ajouter}
                        type="button"
                        className="inline-flex items-center justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 sm:w-auto mr-2"
                    >
                        Ajouter Facture
                    </button>
                    <button
                        onClick={ajouterPresta}
                        type="button"
                        className="inline-flex items-center justify-center rounded-md border border-transparent bg-green-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 sm:w-auto"
                    >
                        Ajouter Prestataire
                    </button>
                </div>
            </div>
            <div className="mt-8 flex flex-col">
                <div className="-my-2 -mx-4 overflow-x-auto sm:-mx-6 lg:-mx-8">
                    <div className="inline-block min-w-full py-2 align-middle md:px-6 lg:px-8">
                        <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
                            <table className="min-w-full divide-y divide-gray-300">
                                <thead className="bg-gray-50">
                                    <tr>
                                        {columns.map((col, index) => (
                                            <th key={index} scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                                                {col}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200 bg-white">
                                    {data.map((item) => (
                                        <tr key={item.num_facture}>
                                            {Object.entries(item).map(([key, value], index) => (
                                                <td key={index} className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                                                    {key === 'etat_facture' ? (value ? 'Payée' : 'Non payée') : value}
                                                </td>
                                            ))}
                                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 flex items-center space-x-2">
                                                <button onClick={() => onDelete(item.num_facture)} className="text-red-600 hover:text-red-900">
                                                    Supprimer
                                                </button>
                                                <button
                                                    onClick={() => toggleEtat(item.num_facture)}
                                                    className={item.etat_facture ? 'text-red-600 hover:text-red-900' : 'text-green-600 hover:text-green-900'}
                                                >
                                                    {item.etat_facture ? 'Marquer comme non payée' : 'Marquer comme payée'}
                                                </button>
                                                <button onClick={() => onViewDetails(item.num_facture)} className="text-blue-600 hover:text-blue-900">
                                                    Voir Détails
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default TableFacture;
