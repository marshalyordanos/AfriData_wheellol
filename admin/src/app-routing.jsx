// import React from "react";
import { Routes, Route } from "react-router-dom";
import PageNotFound from "./utils/PageNotFound";
import ProtectedRoute from "./utils/ProtectedRoute";
import LayoutRouting from "./LayoutRouting";
import LoginPage from "./views/auth/LoginPage";
import RegistrationPage from "./views/auth/RegistrationPage";
import LandingPage from "./views/landing/LandingPage";
// import { Button, Result } from "antd";
// import ChangePassword from "./views/auth/ChangePassword";

const AppRoute = () => {
  return (
    <div>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegistrationPage />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/dash/*" element={<LayoutRouting />} />
        </Route>

        <Route path="/" element={<LandingPage />} />

        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </div>
  );
};

export default AppRoute;
