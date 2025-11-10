// src/routes/roleRoutes.js
import React from 'react';
import { Route, Routes } from 'react-router-dom';
import RoleList from '../components//role/RoleList';
import RoleForm from '../components/role/RoleForm';

function RoleRoutes() {
  return (
    <Routes>
      <Route path="/" element={<RoleList />} />
      <Route path="/new" element={<RoleForm />} />
      <Route path="/:roleId/edit" element={<RoleForm />} />
    </Routes>
  );
}

export default RoleRoutes;
