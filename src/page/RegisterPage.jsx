import { useState } from "react";
import RegisterView from "../views/RegisterView";
import "../styles/auth.css";

export default function RegisterPage({ onGoLogin }) {
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!form.fullName.trim() || !form.email.trim() || !form.password.trim()) {
      setError("Full Name, Email aur Password bharna zaroori hai.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Password aur Confirm Password match nahi kar rahe.");
      return;
    }

    setMessage(`Registration successful for ${form.email}`);
  };

  return (
    <RegisterView
      form={form}
      showPass={showPass}
      error={error}
      message={message}
      onChange={handleChange}
      onTogglePass={() => setShowPass((prev) => !prev)}
      onSubmit={handleSubmit}
      onGoLogin={onGoLogin}
    />
  );
}
