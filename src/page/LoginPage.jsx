import { useState } from "react";
import LoginView from "../views/LoginView";
import { loginUser } from "../services/authService";

export default function LoginPage({
  isOpen,
  slides = [],
  onClose,
  onGoRegister,
  onGoStaff,
  onLoginSuccess,
}) {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!identifier.trim() || !password.trim()) {
      setError("Please enter Email/ID and Password.");
      return;
    }

    setLoading(true);
    try {
      const data = await loginUser({
        identifier: identifier.trim(),
        password,
      });
      setIdentifier("");
      setPassword("");
      onLoginSuccess?.(data);
    } catch (err) {
      setError(err?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <LoginView
      isOpen={isOpen}
      slides={slides}
      identifier={identifier}
      password={password}
      showPassword={showPassword}
      error={error}
      loading={loading}
      onIdentifierChange={setIdentifier}
      onPasswordChange={setPassword}
      onTogglePassword={() => setShowPassword((prev) => !prev)}
      onSubmit={handleSubmit}
      onClose={onClose}
      onGoRegister={onGoRegister}
      onGoStaff={onGoStaff}
    />
  );
}
