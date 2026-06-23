import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import useStore from '../store/useStore';
import Register from '../pages/Register';
import Categories from '../pages/Categories';
import Dashboard from '../pages/Dashboard';
import Movies from '../pages/Movies';

const ProtectedRoute = ({ children, guard }) => {
  const { user, categories } = useStore();

  if (guard === 'auth' && !user.name) {
    return <Navigate to="/" replace />;
  }
  if (guard === 'categories' && categories.length < 3) {
    return <Navigate to="/categories" replace />;
  }
  return children;
};

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Register />} />
      <Route
        path="/categories"
        element={
          <ProtectedRoute guard="auth">
            <Categories />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute guard="categories">
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/movies"
        element={
          <ProtectedRoute guard="categories">
            <Movies />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
