import { useState } from "react";
import LoginPage from "./page/LoginPage";
import RegisterPage from "./page/RegisterPage";
import StaffLoginPage from "./page/StaffLoginPage";
import DashboardPage from "./page/DashboardPage";

export default function App() {
  const [currentPage, setCurrentPage] = useState("login"); // "login" | "register" | "staff-login" | "dashboard"
  const [authData, setAuthData] = useState(null);

  if (currentPage === "register") {
    return <RegisterPage onGoLogin={() => setCurrentPage("login")} />;
  }

  if (currentPage === "staff-login") {
    return (
      <StaffLoginPage
        onGoPassengerLogin={() => setCurrentPage("login")}
        onStaffLoginSuccess={(data) => {
          setAuthData(data);
          setCurrentPage("dashboard");
        }}
      />
    );
  }

  if (currentPage === "dashboard") {
    return <DashboardPage authData={authData} />;
  }

  return (
    <LoginPage
      onGoRegister={() => setCurrentPage("register")}
      onGoStaff={() => setCurrentPage("staff-login")}
      onLoginSuccess={(data) => {
        setAuthData(data);
        setCurrentPage("dashboard");
      }}
    />
  );
}


