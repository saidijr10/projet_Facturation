import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Home from './components/Home';
import ClientRoutes from './routes/clientRoutes';
import PrestaRoutes from './routes/prestaRoutes';
import FactureRoutes from './routes/factureRoutes';
import UserList from './components/user/UserList';
import AddUser from './components/user/AddUser';
import RoleRoutes from './routes/roleRoutes'; // Importez les routes des rôles ici


function App() {
  return (
    <Router>
      <div className="flex h-full">
        <Sidebar>
          <div className="flex flex-1 flex-col overflow-hidden">
            <Routes>
              <Route path="/home" element={<Home />} />
              <Route path="/clients/*" element={<ClientRoutes />} />
              <Route path="/prestataires/*" element={<PrestaRoutes />} />
              <Route path="/factures/*" element={<FactureRoutes />} />
              {/* <Route path="/utilisateurs" element={<UserList />} /> */}
              {/* <Route path="/utilisateurs/add" element={<AddUser />} */}
              <Route path="/roles/*" element={<RoleRoutes />} /> {/* Utilisez RoleRoutes pour gérer les routes des rôles */}
              <Route path="/" element={<Home />} />
            </Routes>
          </div>
        </Sidebar>
      </div>
    </Router>
  );
}

export default App;
