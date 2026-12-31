import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import MainLayout from "./Layout/MainLayout/MainLayout";
import Dashboard from "./Components/Dashboard/Dashboard";
// import Products from "./Components/Products/Products";
import Categories from "./Components/Categories/Categories";
import Order from "./Components/Order/Order";
import Settings from "./Components/Settings/Settings";
import AddProduct from "./Components/AddProduct/AddProduct";
import ManageProducts from "./Components/ManageProduct/ManageProduct";
import AddServiceArea from "./Components/AddServiceArea/AddServiceArea";
import ManageServiceArea from "./Components/ManageServiceArea/ManageServiceArea";
import ContactInformation from "./Components/ContactInformation/ContactInformation";
import Users from "./Components/Users/Users";
import AdminLogin from "./Components/AdminLogin/AdminLogin";
import ProtectedRoute from "./Components/ProtectedRoute/ProtectedRoute";
import { AdminAuthProvider } from "./context/AdminAuthContext";

const App = () => {
  return (
    <AdminAuthProvider>
      <Routes>
        <Route path="/login" element={<AdminLogin />} />

        <Route
          path="/"
          element={<Navigate to="/admin/dashboard" replace />}
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
        <Route
          index
          element={<Navigate to="dashboard" replace />}
        />

        <Route path="/admin/dashboard" element={<Dashboard />} />
        <Route path="add-product" element={<AddProduct />} />
        <Route path="add-product/:id" element={<AddProduct />} />
        <Route path="manage-products" element={<ManageProducts />} />
        {/* <Route path="/admin/products" element={<Products />} /> */}
        <Route path="/admin/categories" element={<Categories/>} />
        <Route path="/admin/orders" element={<Order/>} />
        <Route path="/admin/settings" element={<Settings/>} />
        <Route
  path="/admin/service-area/add"
  element={<AddServiceArea />}
/>
<Route
  path="/admin/service-area/add/:id"
  element={<AddServiceArea />}
/>
<Route
  path="/admin/service-area/manage"
  element={<ManageServiceArea />}
/>
<Route
  path="/admin/contact-information"
  element={<ContactInformation />}
/>
<Route
  path="/admin/users"
  element={<Users />}
/>
        
      </Route>

      <Route
        path="*"
        element={<Navigate to="/admin/dashboard" replace />}
      />
    </Routes>
    </AdminAuthProvider>
  );
};

export default App;