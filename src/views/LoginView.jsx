import { Eye, EyeOff } from "lucide-react";
import loginPlane from "../assets/login-plane.jpeg";

export default function LoginView({
  identifier,
  password,
  showPass,
  error,
  message,
  onChange,
  onTogglePass,
  onSubmit,
  onGoRegister,
  onGoStaff,
}) {
  return (
    
    <div className="auth-wrapper">
      <aside className="hero-side">
        <img src={loginPlane} alt="Aircraft flying above clouds for login" />
        <div className="hero-overlay" />
        <div className="hero-text">
          <h1>Ready for your next journey?</h1>
          <p>Sign in karke apni flights book karein aur trips manage karein.</p>
        </div>
      </aside>

      <main className="form-side">
        <div className="auth-box">
          <div className="brand-title">
            <span className="welcome-badge">Welcome Back</span>
            <h2>SKYLINE AIRWAYS</h2>
            <p>Passenger Portal</p>
          </div>

          <div className="switch-box" role="tablist" aria-label="Auth Switch">
            <button
              type="button"
              role="tab"
              aria-selected="true"
              className="switch-tab active"
            >
              Login
            </button>
            <button
              type="button"
              role="tab"
              aria-selected="false"
              className="switch-tab"
              onClick={onGoRegister}
            >
              Registration
            </button>
          </div>

          <form onSubmit={onSubmit} className="auth-form" noValidate>
            <input
              type="text"
              name="identifier"
              placeholder="Email Address or Frequent Flyer Number"
              value={identifier}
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
              <button
                type="button"
                onClick={onTogglePass}
                aria-label="Toggle password"
              >
                {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>

            {error && <p className="error-text">{error}</p>}
            {message && <p className="success-text">{message}</p>}

            <button type="submit" className="submit-btn login-btn">
              Sign In
            </button>
          </form>

          <div className="footer-note">
            Airline Staff?{" "}
            <button type="button" className="link-btn" onClick={onGoStaff}>
              Staff Login
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
