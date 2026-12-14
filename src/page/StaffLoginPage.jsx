import { useState } from "react";
import StaffLoginView from "../views/StaffLoginView";
import "../styles/auth.css";

export default function StaffLoginPage({ onGoPassengerLogin, onStaffLoginSuccess }) {
  const [staffId, setStaffId] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "staffId") setStaffId(value);
    if (name === "password") setPassword(value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!staffId.trim() || !password.trim()) {
      setError("Staff ID / Work Email aur password bharna zaroori hai.");
      return;
    }

    const staffSession = {
      staffId: staffId.trim(),
      role: "STAFF",
    };

    setMessage(`Staff login safal raha! Swagat hai, ${staffSession.staffId}.`);

    if (onStaffLoginSuccess) {
      onStaffLoginSuccess(staffSession);
    }
  };

  return (
    <StaffLoginView
      staffId={staffId}
      password={password}
      showPass={showPass}
      error={error}
      message={message}
      onChange={handleChange}
      onTogglePass={() => setShowPass((prev) => !prev)}
      onSubmit={handleSubmit}
      onGoPassengerLogin={onGoPassengerLogin}
    />
  );
}
