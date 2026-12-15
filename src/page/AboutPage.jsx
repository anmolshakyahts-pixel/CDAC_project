import NavbarPage from "../Components/Navbar";
import AboutView from "../views/AboutView";

export default function AboutPage({
  activeTab = "about",
  user = null,
  onSelectTab,
  onAuthSuccess,
  onLogout,
}) {
  const welcomeTitle = "Welcome to Skyline Airways";
  const welcomeMessage =
    "Aapka swagat hai Skyline Airways mein. Hum safe, comfortable aur hassle-free air travel ka anubhav pradan karte hain.";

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
      />
    </div>
  );
}
