import { useState } from "react";
import LoginView from "../views/LoginView";
import "../styles/auth.css";

export default function LoginPage({ onGoRegister, onGoStaff }) {
    
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "identifier") setIdentifier(value);
    if (name === "password") setPassword(value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!identifier.trim() || !password.trim()) {
      setError("Email / Frequent Flyer ID aur password bharna zaroori hai.");
      return;
    }

    setMessage(`Logging in: ${identifier}`);
  };

  return (
    <LoginView
      identifier={identifier}
      password={password}
      showPass={showPass}
      error={error}
      message={message}
      onChange={handleChange}
      onTogglePass={() => setShowPass((prev) => !prev)}
      onSubmit={handleSubmit}
      onGoRegister={onGoRegister}
      onGoStaff={onGoStaff}
    />
  );
}
