import { useState } from "react";
import LoginPage from "./page/LoginPage";
import RegisterPage from "./page/RegisterPage";

export default function App() {
  const [currentPage, setCurrentPage] = useState("login"); // "login" | "register"

  if (currentPage === "register") {
    return <RegisterPage onGoLogin={() => setCurrentPage("login")} />;
  }

  return <LoginPage onGoRegister={() => setCurrentPage("register")} />;
}

