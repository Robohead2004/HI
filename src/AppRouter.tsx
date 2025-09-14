import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import CompleteProfile from "./pages/CompleteProfile";
import RoleSelect from "./pages/RoleSelect";
import PrivateRoute from "./components/PrivateRoute";

const AppRouter: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route 
          path="/complete-profile" 
          element={
            <PrivateRoute>
              <CompleteProfile />
            </PrivateRoute>
          } 
        />
        <Route 
          path="/role-select" 
          element={
            <PrivateRoute>
              <RoleSelect />
            </PrivateRoute>
          } 
        />
        <Route 
          path="/dashboard" 
          element={
            <PrivateRoute requireCompleteProfile={true}>
              <Dashboard />
            </PrivateRoute>
          } 
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;