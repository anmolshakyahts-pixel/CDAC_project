import NavbarPage from "../Components/Navbar";
import AboutView from "../views/AboutView";
import "../styles/auth.css";
import Footer from "../Components/Footer";

export default function AboutPage({
  activeTab = "about",
  user = null,
  onSelectTab,
  onAuthSuccess,
  onLogout,
  onOpenRegister,
}) {
  const welcomeTitle = "Welcome to Skyline Airways";
  const welcomeMessage =
    "Welcome to Skyline Airways. We deliver a safe, comfortable, and hassle-free air travel experience by bringing together dependable flight operations, attentive service, and our SkyPass loyalty program so every journey feels smooth from booking to arrival.";

  const handleExploreFlights = () => {
    if (onSelectTab) {
      onSelectTab("home");
    } else {
      document
        .querySelector(".flight-search-section")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="home-page-wrapper">
      <NavbarPage
        activeTab={activeTab}
        user={user}
        onSelectTab={onSelectTab}
        onAuthSuccess={onAuthSuccess}
        onLogout={onLogout}
      />

      <AboutView
        welcomeTitle={welcomeTitle}
        welcomeMessage={welcomeMessage}
        onExploreFlights={handleExploreFlights}
        onOpenRegister={onOpenRegister}
      />
        <Footer onSelectTab={onSelectTab} />
    </div>
  );
}
