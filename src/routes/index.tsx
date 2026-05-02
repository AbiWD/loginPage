import { Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "../pages/LoginPage";
import AdminPage from "../pages/AdminPage";
import UserPage from "../pages/UserPage";
import { ProtectedRoute } from "./ProtectedRoute";
import { useSelector } from "react-redux";
import type { RootState } from "../store/store";

const AppRoutes = () => {
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route
        path="/admin"
        element={
          <ProtectedRoute roles={["admin"]}>
            <AdminPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/user"
        element={
          <ProtectedRoute roles={["user", "admin"]}>
            <UserPage />
          </ProtectedRoute>
        }
      />

      {/* Default route redirect */}
      <Route
        path="*"
        element={
          isAuthenticated && user ? (
            <Navigate to={user.role === "admin" ? "/admin" : "/user"} replace />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
    </Routes>
  );
};

export default AppRoutes;
