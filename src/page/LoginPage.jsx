import { useState } from "react";
import LoginView from "../views/LoginView";
import { loginUser } from "../services/authService";
import "../styles/auth.css";

export default function LoginPage({ onGoRegister, onGoStaff, onLoginSuccess }) {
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!identifier.trim() || !password.trim()) {
      setError("Email / Frequent Flyer ID aur password bharna zaroori hai.");
      return;
    }

    try {
      setMessage(`Logging in: ${identifier}`);
      const data = await loginUser({
        identifier: identifier.trim(),
        password,
      });

      setMessage(data.message || "Login successful!");
      console.log("Login response:", data);

      if (onLoginSuccess) {
        onLoginSuccess(data);
      }
    } catch (err) {
      setMessage("");
      setError(err.message || "Backend se connect nahi ho pa raha.");
    }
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
