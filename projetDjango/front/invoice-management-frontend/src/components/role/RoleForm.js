import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function RoleForm() {
  const [role, setRole] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const { roleId } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (roleId) {
      // Fetch existing role data if editing
      fetch(`/api/roles/${roleId}/`)
        .then((response) => response.json())
        .then((data) => {
          setRole(data.role);
          setIsEditing(true);
        });
    }
  }, [roleId]);

  const handleSubmit = (e) => {
    e.preventDefault();
  
    const method = isEditing ? 'PUT' : 'POST';
    const url = isEditing ? `/api/roles/${roleId}/` : '/api/roles/'; // Ensure trailing slash
  
    fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name: role }), // Ensure field name matches
    })
      .then((response) => {
        if (!response.ok) {
          return response.json().then((data) => {
            throw new Error(data.detail || 'An error occurred');
          });
        }
        return response.json();
      })
      .then(() => {
        navigate('/roles');
      })
      .catch((error) => {
        console.error('Error:', error);
      });
  };
  
  
  return (
    <div className="max-w-md mx-auto p-4">
      <h2 className="text-xl font-semibold">{isEditing ? 'Edit Role' : 'Add Role'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="role" className="block text-sm font-medium text-gray-700">
            Role Name
          </label>
          <input
            type="text"
            id="role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            required
          />
        </div>
        <button
          type="submit"
          className="inline-flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          {isEditing ? 'Update Role' : 'Add Role'}
        </button>
      </form>
    </div>
  );
}

export default RoleForm;
