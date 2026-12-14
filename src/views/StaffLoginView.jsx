export default function StaffLoginView({
  staffId,
  password,
  showPass,
  error,
  message,
  onChange,
  onTogglePass,
  onSubmit,
  onGoPassengerLogin,
}) {
  return (
    <div className="auth-wrapper">
      <div className="hero-side">
        <img src="/aircraft-hero.jpg" alt="Skyline Airways Aircraft" />
        <div className="hero-overlay" />
        <div className="hero-text">
          <h1>Skyline Airways Operations</h1>
          <p>
            Authorized airline crew, ground staff, aur dispatch team ke liye
            internal portal.
          </p>
        </div>
      </div>

      <div className="form-side">
        <div className="auth-box">
          <div className="brand-title">
            <span className="welcome-badge">Staff Portal</span>
            <h2>SKYLINE AIRWAYS</h2>
            <p>Airline Staff &amp; Operations Sign In</p>
          </div>

          <form className="auth-form" onSubmit={onSubmit}>
            <input
              id="staffId"
              type="text"
              name="staffId"
              value={staffId}
              onChange={onChange}
              placeholder="Staff ID / Work Email"
              autoComplete="username"
            />

            <div className="password-box">
              <input
                id="staffPassword"
                type={showPass ? "text" : "password"}
                name="password"
                value={password}
                onChange={onChange}
                placeholder="Enter password"
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={onTogglePass}
                aria-label="Toggle password visibility"
              >
                {showPass ? "Hide" : "Show"}
              </button>
            </div>

            {error && <p className="error-text">{error}</p>}
            {message && <p className="success-text">{message}</p>}

            <button type="submit" className="submit-btn">
              Staff Sign In
            </button>
          </form>

          <p className="footer-note">
            Passenger hain?{" "}
            <button
              type="button"
              className="link-btn"
              onClick={onGoPassengerLogin}
            >
              Passenger Login par wapas jayein
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
