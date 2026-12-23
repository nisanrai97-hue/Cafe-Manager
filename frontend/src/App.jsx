
import { Routes, Route, Navigate, } from "react-router-dom";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import Contact from "./pages/Contact";
import CafeDetails from "./pages/CafeDetails";
import Register from "./pages/Register";
import Login from "./pages/Login";
import AddCafe from "./pages/AddCafe";
import Cafes from "./pages/Cafes";
import Favorites from "./pages/Favorites";
import OwnerDashboard from "./pages/OwnerDashboard";
import EditCafe from "./pages/EditCafe";
import AddProduct from "./pages/AddProduct";
import ManageMenu from "./pages/ManageMenu";
import EditProduct from "./pages/EditProduct";

function App() {
  return (
    <>
      {/* NAVBAR - VISIBLE ON ALL PAGES */}
      <Navbar />

      <Routes>
        {/* PUBLIC ROUTES */}
        <Route path="/" element={<Home />} />

        <Route path="/cafes" element={<Cafes />} />

        <Route path="/cafes/:id" element={<CafeDetails />} />

        <Route path="/about" element={<AboutUs />} />

        <Route path="/contact" element={<Contact />} />

        <Route path="/register" element={<Register />} />

        <Route path="/login" element={<Login />} />

        {/* CUSTOMER ROUTES */}
        <Route
          path="/favorites"
          element={
            <ProtectedRoute>
              <Favorites />
            </ProtectedRoute>
          }
        />

        {/* OWNER ROUTES */}
        <Route
          path="/owner-dashboard"
          element={
            <ProtectedRoute ownerOnly>
              <OwnerDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/add-cafe"
          element={
            <ProtectedRoute ownerOnly>
              <AddCafe />
            </ProtectedRoute>
          }
        />

        <Route
          path="/edit-cafe/:id"
          element={
            <ProtectedRoute ownerOnly>
              <EditCafe />
            </ProtectedRoute>
          }
        />
        <Route
          path="/add-product"
          element={
            <ProtectedRoute ownerOnly>
              <AddProduct />
            </ProtectedRoute>
          }
        />
        <Route
          path="/manage-menu"
          element={
            <ProtectedRoute ownerOnly>
              <ManageMenu />
            </ProtectedRoute>
          }
        />

        <Route
          path="/edit-product/:id"
          element={
            <ProtectedRoute ownerOnly>
              <EditProduct />
            </ProtectedRoute>
          }
        />

        {/* UNKNOWN ROUTES */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
    </>
  );
}

export default App;
