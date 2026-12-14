import { useState } from "react";
import NavbarView from "../views/NavbarView";
import LoginPage from "./LoginPage";
import RegisterPage from "./RegisterPage";
import StaffLoginPage from "./StaffLoginPage";
import loginPlaneImg from "../assets/login-plane.jpeg";
import registerPlaneImg from "../assets/register-plane.jpeg";
import "../styles/auth.css";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
];

const AUTH_SLIDES = [
  {
    id: "login",
    image: loginPlaneImg,
    title: "Fly Higher With Skyline",
    subtitle: "Manage bookings, web check-in & frequent flyer rewards.",
  },
  {
    id: "register",
    image: registerPlaneImg,
    title: "Join Skyline Airways",
    subtitle: "Create your passenger account for faster reservations.",
  },
];

export default function NavbarPage({
  activeTab = "home",
  user = null,
  onSelectTab,
  onAuthSuccess,
  onLogout,
}) {
  const [authModal, setAuthModal] = useState(null);

  const closeModal = () => setAuthModal(null);

  const handleLoginSuccess = (data) => {
    closeModal();
    onAuthSuccess?.({ role: "PASSENGER", ...data });
  };

  const handleRegisterSuccess = (data) => {
    closeModal();
    onAuthSuccess?.({ role: "PASSENGER", ...data });
  };

  const handleStaffSuccess = (data) => {
    closeModal();
    onAuthSuccess?.({ role: "STAFF", ...data });
  };

  return (
    <>
      <NavbarView
        navItems={NAV_ITEMS}
        activeTab={activeTab}
        user={user}
        onSelectTab={onSelectTab}
        onOpenAuthModal={() => setAuthModal("login")}
        onLogout={onLogout}
      />

      <LoginPage
        isOpen={authModal === "login"}
        slides={AUTH_SLIDES}
        onClose={closeModal}
        onGoRegister={() => setAuthModal("register")}
        onGoStaff={() => setAuthModal("staff")}
        onLoginSuccess={handleLoginSuccess}
      />

      <RegisterPage
        isOpen={authModal === "register"}
        slides={AUTH_SLIDES}
        onClose={closeModal}
        onGoLogin={() => setAuthModal("login")}
        onRegisterSuccess={handleRegisterSuccess}
      />

      <StaffLoginPage
        isOpen={authModal === "staff"}
        slides={AUTH_SLIDES}
        onClose={closeModal}
        onGoPassengerLogin={() => setAuthModal("login")}
        onStaffLoginSuccess={handleStaffSuccess}
      />
    </>
  );
}
