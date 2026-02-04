import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import AuthLayout from "./layouts/AuthLayout";
import ProtectedRoute from "./ProtectedRoute";

import App from "../App"; // 👈 YOUR EXISTING UI
import Problems from "../pages/Problems";
import Leaderboard from "../pages/Leaderboard";
import Login from "../pages/Login";
import Signup from "../pages/Signup";

export default function AppRouter() {
  return (
    <Routes>
      {/* MAIN SITE */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<App />} /> {/* 👈 FIX */}
        <Route
          path="/problems"
          element={
            <ProtectedRoute>
              <Problems />
            </ProtectedRoute>
          }
        />
        <Route path="/leaderboard" element={<Leaderboard />} />
      </Route>

      {/* AUTH */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Route>
    </Routes>
  );
}