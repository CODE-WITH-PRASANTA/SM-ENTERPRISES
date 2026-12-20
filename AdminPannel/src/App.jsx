import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import MainLayout from "./Layout/MainLayout/MainLayout";
import Dashboard from "./Components/Dashboard/Dashboard";
import Products from "./Components/Products/Products";
import Categories from "./Components/Categories/Categories";
import Order from "./Components/Order/Order";
import Settings from "./Components/Settings/Settings";

const App = () => {
  return (
    <Routes>
      <Route
        path="/"
        element={<Navigate to="/admin/dashboard" replace />}
      />

      <Route path="/admin" element={<MainLayout />}>
        <Route
          index
          element={<Navigate to="dashboard" replace />}
        />

        <Route path="/admin/dashboard" element={<Dashboard />} />
        <Route path="/admin/products" element={<Products />} />
        <Route path="/admin/categories" element={<Categories/>} />
        <Route path="/admin/orders" element={<Order/>} />
        <Route path="/admin/settings" element={<Settings/>} />
        
      </Route>

      <Route
        path="*"
        element={<Navigate to="/admin/dashboard" replace />}
      />
    </Routes>
  );
};

export default App;