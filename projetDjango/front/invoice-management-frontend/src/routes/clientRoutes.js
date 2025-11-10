// src/routes/clientRoutes.js
import React from 'react';
import { Route, Routes } from 'react-router-dom';
import ClientList from '../components/client/ClientList';
import AddClient from '../components/client/AddClient';

function ClientRoutes() {
  return (
    <Routes>
      <Route path="/" element={<ClientList />} />
      <Route path="add" element={<AddClient />} />
    </Routes>
  );
}

export default ClientRoutes;
