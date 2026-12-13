import { useState } from "react";
import LoginPage from "./page/LoginPage";
import RegisterPage from "./page/RegisterPage";
import DashboardPage from "./page/DashboardPage";

export default function App() {
  const [currentPage, setCurrentPage] = useState("login"); // "login" | "register" | "dashboard"
  const [authData, setAuthData] = useState(null);

  if (currentPage === "register") {
    return <RegisterPage onGoLogin={() => setCurrentPage("login")} />;
  }

  if (currentPage === "dashboard") {
    return <DashboardPage authData={authData} />;
  }

  return (
    <LoginPage
      onGoRegister={() => setCurrentPage("register")}
      onLoginSuccess={(data) => {
        setAuthData(data);
        setCurrentPage("dashboard");
      }}
    />
  );
}

