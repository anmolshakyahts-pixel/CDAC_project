    import { useState } from "react";
import RegisterView from "../views/RegisterView";
import { registerUser } from "../services/authService";
import "../styles/auth.css";

export default function RegisterPage({
  isOpen = true,
  slides = [],
  onClose,
  onGoLogin,
  onRegisterSuccess,
}) {
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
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

    setLoading(true);
    try {
      const apiData = await registerUser({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        password: form.password,
      });

      const registeredUser = {
        ...apiData,
        fullName: apiData?.fullName || form.fullName.trim(),
        email: apiData?.email || form.email.trim(),
        phone: apiData?.phone || form.phone.trim(),
        role: "PASSENGER",
      };

      setMessage(`Registration successful for ${registeredUser.email}`);
      setForm({
        fullName: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
      });

      onRegisterSuccess?.(registeredUser);
    } catch (err) {
      setError(err?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <RegisterView
      isOpen={isOpen}
      slides={slides}
      form={form}
      showPass={showPass}
      error={error}
      message={message}
      loading={loading}
      onChange={handleChange}
      onTogglePass={() => setShowPass((prev) => !prev)}
      onSubmit={handleSubmit}
      onClose={onClose}
      onGoLogin={onGoLogin}
    />
  );
}
