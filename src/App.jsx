import React, { useContext } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext } from './context/AuthContext.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import ForgotPassword from './pages/ForgotPassword.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Contacts from './pages/Contacts.jsx';
import Categories from './pages/Categories.jsx';
import Favorites from './pages/Favorites.jsx';
import ImportExport from './pages/ImportExport.jsx';
import Profile from './pages/Profile.jsx';
import Layout from './components/Layout.jsx';



const PrivateLayout = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
    
  if (loading)
  return <div className="loader">Loading...</div>;

  if (!user)
  return <Navigate to="/login" />;


  return (
    <Layout>
      {children}
    </Layout>
  );
};

function App() {
  const { user } = useContext(AuthContext);

  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <Login />} />
      <Route path="/register" element={user ? <Navigate to="/dashboard" /> : <Register />} />
      <Route path="/forgot" element={<ForgotPassword />} />
      <Route path="/dashboard" element={<PrivateLayout><Dashboard /></PrivateLayout>} />
      <Route path="/contacts" element={<PrivateLayout><Contacts /></PrivateLayout>} />
      <Route path="/categories" element={<PrivateLayout><Categories /></PrivateLayout>} />
      <Route path="/favorites" element={<PrivateLayout><Favorites /></PrivateLayout>} />
      <Route path="/import-export" element={<PrivateLayout><ImportExport /></PrivateLayout>} />
      <Route path="/profile" element={<PrivateLayout><Profile /></PrivateLayout>} />
      <Route path="*" element={<Navigate to={user ? "/dashboard" : "/login"} />} />
    </Routes>
  );
}

export default App;