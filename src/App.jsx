import { useState } from "react";
import HomePage from "./page/HomePage";
import AboutPage from "./page/AboutPage";
import DashboardPage from "./page/DashboardPage";
import "./styles/auth.css";

export default function App() {
  const [activeTab, setActiveTab] = useState("home"); // Default page: Home
  const [authData, setAuthData] = useState(null);

  const handleSelectTab = (tabId) => {
    setActiveTab(tabId || "home");
  };

  const handleAuthSuccess = (data) => {
    setAuthData(data);
    setActiveTab("dashboard");
  };

  const handleLogout = () => {
    setAuthData(null);
    setActiveTab("home");
  };

  const handleSearchFlights = (searchPayload) => {
    console.log("Search Flights:", searchPayload);
  };

  if (activeTab === "dashboard" && authData) {
    return (
      <DashboardPage
        authData={authData}
        onLogout={handleLogout}
        onGoHome={() => setActiveTab("home")}
        onSelectTab={handleSelectTab}
      />
    );
  }

  if (activeTab === "about") {
    return (
      <AboutPage
        activeTab={activeTab}
        user={authData}
        onSelectTab={handleSelectTab}
        onAuthSuccess={handleAuthSuccess}
        onLogout={handleLogout}
      />
    );
  }

  return (
    <HomePage
      activeTab="home"
      user={authData}
      onSelectTab={handleSelectTab}
      onAuthSuccess={handleAuthSuccess}
      onLogout={handleLogout}
      onSearchFlights={handleSearchFlights}
    />
  );
}
