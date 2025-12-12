// App.jsx
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Pages (all must be default exports)
import Login from "./pages/Login.jsx";
import HomePage from "./pages/HomePage.jsx";
import BicycleBoard from "./pages/BicycleBoard.jsx";
import CreateBicycle from "./pages/CreateBicycle.jsx";
import BicycleDetails from "./pages/BicycleDetails.jsx";
import NotFound from "./pages/NotFound.jsx";
import { authService } from "./services/authService";

// Protected Route Component
const ProtectedRoute = ({ element }) => {
  const user = authService.getCurrentUser();
  return user ? element : <Navigate to="/login" replace />;
};

const App = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Navigate to="/board" replace />} />
      <Route path="/home" element={<ProtectedRoute element={<HomePage />} />} />
      <Route path="/board" element={<ProtectedRoute element={<BicycleBoard />} />} />
      <Route path="/create" element={<ProtectedRoute element={<CreateBicycle />} />} />
      <Route path="/bicycle/:id" element={<ProtectedRoute element={<BicycleDetails />} />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default App;
