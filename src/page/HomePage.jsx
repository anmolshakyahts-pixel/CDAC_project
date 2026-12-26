import Navbar from "../Components/Navbar";
import FlightSearch from "../Components/FlightSearch";
import "../styles/auth.css";
import Footer from "../Components/Footer";

export default function HomePage({
  activeTab = "home",
  user = null,
  onSelectTab,
  onOpenAuthModal,
  onAuthSuccess,
  onLogout,
  onSearchFlights,
}) {
  return (
    <div className="home-page-wrapper">
      <Navbar
        activeTab={activeTab}
        user={user}
        onSelectTab={onSelectTab}
        onOpenAuthModal={onOpenAuthModal}
        onAuthSuccess={onAuthSuccess}
        onLogout={onLogout}
      />

      <FlightSearch onSearchFlights={onSearchFlights} />
        <Footer onSelectTab={onSelectTab} />
    </div>
  );
}
