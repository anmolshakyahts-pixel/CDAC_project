import { Eye, EyeOff } from "lucide-react";
import registerPlane from "../assets/register-plane.jpeg";

export default function RegisterView({
  form,
  showPass,
  error,
  message,
  onChange,
  onTogglePass,
  onSubmit,
  onGoLogin,
}) {
  return (
    <div className="auth-wrapper">
      <aside className="hero-side">
        <img src={registerPlane} alt="Aircraft view for passenger registration" />
        <div className="hero-overlay" />
        <div className="hero-text">
          <h1>Join SkyPass Rewards</h1>
          <p>Naya passenger account banayein aur fast booking ka fayda uthayein.</p>
        </div>
      </aside>

      <main className="form-side">
        <div className="auth-box">
          <div className="brand-title">
            <span className="welcome-badge">Welcome Back</span>
            <h2>SKYLINE AIRWAYS</h2>
            <p>Create Passenger Account</p>
          </div>

          <div className="switch-box" role="tablist" aria-label="Auth Switch">
            <button
              type="button"
              role="tab"
              aria-selected="false"
              className="switch-tab"
              onClick={onGoLogin}
            >
              Login
            </button>
            <button
              type="button"
              role="tab"
              aria-selected="true"
              className="switch-tab active"
            >
              Registration
            </button>
          </div>

          <form onSubmit={onSubmit} className="auth-form" noValidate>
            <input
              type="text"
              name="fullName"
              placeholder="Full Name (as on passport)"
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
              placeholder="Mobile Number"
              value={form.phone}
              onChange={onChange}
            />

            <div className="password-box">
              <input
                type={showPass ? "text" : "password"}
                name="password"
                placeholder="Create Password"
                value={form.password}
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

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={form.confirmPassword}
              onChange={onChange}
            />

            {error && <p className="error-text">{error}</p>}
            {message && <p className="success-text">{message}</p>}

            <button type="submit" className="submit-btn register-btn">
              Create Account
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
