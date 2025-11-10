import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Table from '../table'; 
import EditForm from '../EditForm'; 

function RoleList() {
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [infoMessage] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);
  const [editingRole, setEditingRole] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('/api/roles/')
      .then(response => {
        setRoles(response.data); // Extraire les rôles depuis la clé 'results'
        setLoading(false);
      })
      .catch(err => {
        setErrorMessage("Erreur lors de la récupération des rôles.");
        setLoading(false);
      });
  }, []);

  const handleDelete = (roleId) => {
    axios.delete(`/api/roles/${roleId}/`)
      .then(() => {
        setRoles(roles.filter(role => role.id !== roleId));
        setSuccessMessage("Rôle supprimé avec succès.");
      })
      .catch(err => setErrorMessage("Erreur lors de la suppression du rôle."));
  };

  const handleEdit = (roleId) => {
    setEditingRole(roleId);
  };

  const handleEditSuccess = () => {
    setEditingRole(null);
    axios.get('/api/roles/')
      .then(response => {
        setRoles(response.data.results);
        setSuccessMessage("Rôle mis à jour avec succès.");
      })
      .catch(err => setErrorMessage("Erreur lors de la mise à jour des rôles."));
  };

  const handleAddClick = () => {
    navigate('/roles/new'); // Redirige vers la page de création de rôle
  };

  if (loading) return <div className="text-center py-4">Loading...</div>;

  const columns = ['ID', 'Nom du Rôle', 'Actions'];

  return (
    <div className="max-w-4xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
      {infoMessage && <div className="text-blue-600 mb-4">{infoMessage}</div>}
      {successMessage && <div className="text-green-600 mb-4">{successMessage}</div>}
      {errorMessage && <div className="text-red-600 mb-4">{errorMessage}</div>}

      {editingRole ? (
        <EditForm entity="roles" id={editingRole} onSuccess={handleEditSuccess} />
      ) : (
        <>
        

          <Table
            columns={columns}
            data={roles}
            onEdit={handleEdit}
            onDelete={handleDelete}
            ajouter={handleAddClick}
          />
        </>
      )}
    </div>
  );
}

export default RoleList;
