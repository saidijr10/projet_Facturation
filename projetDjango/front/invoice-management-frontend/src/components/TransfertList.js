import React, { useState } from 'react';

function TransfertList({ prestataires, selectedPrestataires, setSelectedPrestataires }) {
    const handleAdd = (presta) => {
        const nbrJours = prompt(`Nombre de jours pour ${presta.nom} ${presta.prenom}:`);
        if (nbrJours !== null && !isNaN(nbrJours) && nbrJours > 0) {
            setSelectedPrestataires([...selectedPrestataires, { ...presta, nbr_jours: parseFloat(nbrJours) }]);
        }
    };

    const handleRemove = (presta) => {
        setSelectedPrestataires(selectedPrestataires.filter(p => p.id !== presta.id));
    };

    const handleChangeDays = (prestaId, days) => {
        setSelectedPrestataires(selectedPrestataires.map(p => 
            p.id === prestaId ? { ...p, nbr_jours: parseFloat(days) } : p
        ));
    };

    return (
        <div>
            <div>
                <h3>Prestataires disponibles</h3>
                <ul>
                    {prestataires.map(presta => (
                        <li key={presta.id}>
                            {presta.nom} {presta.prenom}
                            <button onClick={() => handleAdd(presta)}>Ajouter</button>
                        </li>
                    ))}
                </ul>
            </div>
            <div>
                <h3>Prestataires sélectionnés</h3>
                <ul>
                    {selectedPrestataires.map(presta => (
                        <li key={presta.id}>
                            {presta.nom} {presta.prenom}
                            <input
                                type="number"
                                value={presta.nbr_jours || ''}
                                onChange={(e) => handleChangeDays(presta.id, e.target.value)}
                                min="0"
                            />
                            <button onClick={() => handleRemove(presta)}>Supprimer</button>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

export default TransfertList;
