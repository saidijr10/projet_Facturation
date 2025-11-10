// src/routes/prestaRoutes.js
import React from 'react';
import { Route, Routes } from 'react-router-dom';
import PrestaList from '../components/presta/PrestaList';
import AddPresta from '../components/presta/AddPresta';

function PrestaRoutes() {
    return (
        <Routes>
            <Route path="/" element={<PrestaList />} />
            <Route path="add" element={<AddPresta />} />
        </Routes>
    );
}

export default PrestaRoutes;
