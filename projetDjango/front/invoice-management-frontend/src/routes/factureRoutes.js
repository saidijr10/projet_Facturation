import React from 'react';
import { Route, Routes } from 'react-router-dom';
import FactureList from '../components/facture/FactureList';
import PrestaFacturesForm from '../components/facture/PrestaFacturesForm.js';
import FactureDetails from '../components/facture/FactureDetails.js';
import CreateFacture from '../components/facture/CreateFacture.js';

function FactureRoutes() {
  return (
    <Routes>
      <Route path="/" element={<FactureList />} />
      <Route path="/presta_facture" element={<PrestaFacturesForm />} />
      <Route path="/:num_facture/details" element={<FactureDetails />} />
      <Route path="/ajouter" element={<CreateFacture />} />
    </Routes>
  );
}

export default FactureRoutes;
