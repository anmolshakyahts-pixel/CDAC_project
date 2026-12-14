import NavbarPage from "./NavbarPage";
import FlightSearchPage from "./FlightSearchPage";
import "../styles/auth.css";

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
      <NavbarPage
        activeTab={activeTab}
        user={user}
        onSelectTab={onSelectTab}
        onOpenAuthModal={onOpenAuthModal}
        onAuthSuccess={onAuthSuccess}
        onLogout={onLogout}
      />

      <FlightSearchPage onSearchFlights={onSearchFlights} />
    </div>
  );
}
