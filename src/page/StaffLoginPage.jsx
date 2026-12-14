import { useState } from "react";
import StaffLoginView from "../views/StaffLoginView";
import { staffLogin } from "../services/authService";
import "../styles/auth.css";

export default function StaffLoginPage({
  isOpen = true,
  slides = [],
  onClose,
  onGoPassengerLogin,
  onStaffLoginSuccess,
}) {
  const [staffId, setStaffId] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "staffId") setStaffId(value);
    if (name === "password") setPassword(value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!staffId.trim() || !password.trim()) {
      setError("Staff ID / Work Email aur password bharna zaroori hai.");
      return;
    }

    setLoading(true);
    try {
      const apiData = await staffLogin({
        staffId: staffId.trim(),
        password,
      });

      const staffSession = {
        ...apiData,
        staffId: apiData?.staffId || staffId.trim(),
        role: "STAFF",
      };

      setMessage(`Staff login safal raha! Swagat hai, ${staffSession.staffId}.`);
      setStaffId("");
      setPassword("");
      onStaffLoginSuccess?.(staffSession);
    } catch (err) {
      setError(err?.message || "Staff login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <StaffLoginView
      isOpen={isOpen}
      slides={slides}
      staffId={staffId}
      password={password}
      showPass={showPass}
      error={error}
      message={message}
      loading={loading}
      onChange={handleChange}
      onTogglePass={() => setShowPass((prev) => !prev)}
      onSubmit={handleSubmit}
      onClose={onClose}
      onGoPassengerLogin={onGoPassengerLogin}
    />
  );
}
