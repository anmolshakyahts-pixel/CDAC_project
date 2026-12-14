

export default function NavbarView({
  navItems,
  activeTab,
  user,
  onSelectTab,
  onOpenAuthModal,
  onLogout,
}) {
  return (
    <header className="top-navbar">
      <div
        className="nav-brand"
        onClick={() => onSelectTab("home")}
        role="button"
        tabIndex={0}
      >
        <span className="nav-brand-main">SKYLINE</span>
        <span className="nav-brand-sub">AIRWAYS</span>
      </div>

      <nav className="nav-menu" aria-label="Primary Navigation">
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`nav-item-btn ${activeTab === item.id ? "active" : ""}`}
            onClick={() => onSelectTab(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className="nav-actions">
        {user ? (
          <>
            <span className="nav-user-text">
              {user.name || user.fullName || user.staffId || user.email}
            </span>
            <button
              type="button"
              className="nav-login-btn"
              onClick={onLogout}
            >
              Logout
            </button>
          </>
        ) : (
          <button
            type="button"
            className="nav-login-btn"
            onClick={onOpenAuthModal}
          >
            User Login
          </button>
        )}
      </div>
    </header>
  );
}
