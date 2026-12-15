import AuthSliderPanel from "../Components/AuthSliderPanel";

export default function RegisterView({
  isOpen = true,
  form = {
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  },
  showPass = false,
  error = "",
  message = "",
  loading = false,
  onChange,
  onTogglePass,
  onSubmit,
  onClose,
  onGoLogin,
}) {
  if (!isOpen) return null;

  return (
    <div className="nav-auth-backdrop" onClick={onClose}>
      <div
        className="auth-split-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Passenger Registration"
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
            <h3>Passenger Registration</h3>
          </div>

          <div className="auth-mode-switch" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected="false"
              className="auth-mode-btn"
              onClick={onGoLogin}
            >
              Login
            </button>
            <button
              type="button"
              role="tab"
              aria-selected="true"
              className="auth-mode-btn active"
            >
              Registration
            </button>
          </div>

          <form onSubmit={onSubmit} className="auth-form" noValidate>
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={form.fullName}
              onChange={onChange}
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={onChange}
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={onChange}
            />

            <div className="password-box">
              <input
                type={showPass ? "text" : "password"}
                name="password"
                placeholder="Password"
                value={form.password}
                onChange={onChange}
              />
              <button type="button" onClick={onTogglePass}>
                {showPass ? "Hide" : "Show"}
              </button>
            </div>

            <input
              type={showPass ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm Password"
              value={form.confirmPassword}
              onChange={onChange}
            />

            {error && <p className="error-text">{error}</p>}
            {message && <p className="success-text">{message}</p>}

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? "Registering..." : "Create Account"}
            </button>
          </form>

          <div className="popover-footer auth-center-footer">
            <p className="footer-note">
              Pehle se account hai?{" "}
              <button type="button" className="link-btn" onClick={onGoLogin}>
                Login
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
