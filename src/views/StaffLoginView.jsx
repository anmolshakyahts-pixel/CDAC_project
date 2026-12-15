import AuthSliderPanel from "../Components/AuthSliderPanel";

export default function StaffLoginView({
  isOpen = true,
  staffId = "",
  password = "",
  showPass = false,
  error = "",
  message = "",
  loading = false,
  onChange,
  onTogglePass,
  onSubmit,
  onClose,
  onGoPassengerLogin,
}) {
  if (!isOpen) return null;

  return (
    <div className="nav-auth-backdrop" onClick={onClose}>
      <div
        className="auth-split-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Staff Login"
      >
        <button
          type="button"
          className="popover-close-btn modal-top-close"
          onClick={onClose}
          aria-label="Close"
        >
          ×
        </button>

        <AuthSliderPanel resetKey={isOpen} />

        <div className="auth-form-panel">
          <div className="auth-center-header">
            <span className="welcome-badge">SKYLINE CREW & OPS</span>
            <h3>Staff Sign In</h3>
          </div>

          <form onSubmit={onSubmit} className="auth-form" noValidate>
            <input
              type="text"
              name="staffId"
              placeholder="Staff ID ya Work Email"
              value={staffId}
              onChange={onChange}
            />

            <div className="password-box">
              <input
                type={showPass ? "text" : "password"}
                name="password"
                placeholder="Password"
                value={password}
                onChange={onChange}
              />
              <button type="button" onClick={onTogglePass}>
                {showPass ? "Hide" : "Show"}
              </button>
            </div>

            {error && <p className="error-text">{error}</p>}
            {message && <p className="success-text">{message}</p>}

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? "Signing In..." : "Staff Login"}
            </button>
          </form>

          <div className="popover-footer auth-center-footer">
            <p className="footer-note">
              Passenger account hai?{" "}
              <button
                type="button"
                className="link-btn"
                onClick={onGoPassengerLogin}
              >
                Passenger Login
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
