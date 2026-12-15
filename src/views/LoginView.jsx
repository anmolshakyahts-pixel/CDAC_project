import AuthSliderPanel from "../Components/AuthSliderPanel";

export default function LoginView({
  isOpen = true,
  identifier = "",
  password = "",
  showPassword = false,
  error = "",
  loading = false,
  onIdentifierChange,
  onPasswordChange,
  onTogglePassword,
  onSubmit,
  onClose,
  onGoRegister,
  onGoStaff,
}) {
  if (!isOpen) return null;

  return (
    <div className="nav-auth-backdrop" onClick={onClose}>
      <div
        className="auth-split-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Passenger Login"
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
            <span className="welcome-badge">SKYLINE AIRWAYS</span>
            <h3>Passenger Sign In</h3>
          </div>

          <div className="auth-mode-switch" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected="true"
              className="auth-mode-btn active"
            >
              Login
            </button>
            <button
              type="button"
              role="tab"
              aria-selected="false"
              className="auth-mode-btn"
              onClick={onGoRegister}
            >
              Registration
            </button>
          </div>

          <form onSubmit={onSubmit} className="auth-form" noValidate>
            <input
              type="text"
              placeholder="Email ya Frequent Flyer ID"
              value={identifier}
              onChange={(e) => onIdentifierChange?.(e.target.value)}
            />

            <div className="password-box">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => onPasswordChange?.(e.target.value)}
              />
              <button type="button" onClick={onTogglePassword}>
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            {error && <p className="error-text">{error}</p>}

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? "Signing In..." : "Login"}
            </button>
          </form>

          <div className="popover-footer auth-center-footer">
            <p className="footer-note">
              Naye user hain?{" "}
              <button type="button" className="link-btn" onClick={onGoRegister}>
                Registration
              </button>
            </p>
            <p className="footer-note">
              Airline team member?{" "}
              <button type="button" className="link-btn" onClick={onGoStaff}>
                Staff Login
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
