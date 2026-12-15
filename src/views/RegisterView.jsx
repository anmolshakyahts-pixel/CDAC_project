
import AuthSliderPanel from "../Components/AuthSliderPanel";

const STEPS = [
  { num: 1, label: "1. Personal" },
  { num: 2, label: "2. Contact" },
  { num: 3, label: "3. Security" },
];

export default function RegisterView({
  isOpen = true,
  step = 1,
  form = {},
  showPass = false,
  showConfirmPass = false,
  error = "",
  message = "",
  loading = false,
  onChange,
  onTogglePass,
  onToggleConfirmPass,
  onNext,
  onPrev,
  onSubmit,
  onClose,
  onGoLogin,
}) {
  if (!isOpen) return null;

  const progressPercent = ((step - 1) / (STEPS.length - 1)) * 100;

  return (
    <div className="nav-auth-backdrop" onClick={onClose}>
      <div
        className="auth-split-modal skypass-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Create Your SkyPass Account"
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

        <div className="auth-form-panel skypass-form-panel">
          <div className="skypass-header">
            <h3>Create Your SkyPass Account</h3>
            <p>Join millions of travelers and start earning rewards on your next journey.</p>
          </div>

          <div className="skypass-stepper">
            <div className="skypass-step-track">
              <div
                className="skypass-step-fill"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="skypass-step-items">
              {STEPS.map((item) => {
                const isActive = step === item.num;
                const isDone = step > item.num;
                return (
                  <div
                    key={item.num}
                    className={`skypass-step-item ${isActive ? "active" : ""} ${
                      isDone ? "done" : ""
                    }`}
                  >
                    <span className="skypass-step-dot">{isDone ? "✓" : item.num}</span>
                    <span className="skypass-step-label">{item.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <form onSubmit={onSubmit} className="skypass-form" noValidate>
            {step === 1 && (
              <div className="skypass-box">
                <h4 className="skypass-box-title">1. Personal Details</h4>

                <div className="skypass-row-2">
                  <div className="skypass-field">
                    <label htmlFor="reg-title">Title / Salutation *</label>
                    <select
                      id="reg-title"
                      name="title"
                      value={form.title || "Mr."}
                      onChange={onChange}
                    >
                      <option value="Mr.">Mr.</option>
                      <option value="Mrs.">Mrs.</option>
                      <option value="Ms.">Ms.</option>
                    </select>
                  </div>

                  <div className="skypass-field">
                    <label htmlFor="reg-fullname">Full Name (as on passport) *</label>
                    <input
                      id="reg-fullname"
                      type="text"
                      name="fullName"
                      placeholder="First Name & Last Name"
                      value={form.fullName || ""}
                      onChange={onChange}
                    />
                  </div>
                </div>

                <div className="skypass-row-2">
                  <div className="skypass-field">
                    <label htmlFor="reg-dob">Date of Birth *</label>
                    <input
                      id="reg-dob"
                      type="date"
                      name="dob"
                      value={form.dob || ""}
                      onChange={onChange}
                    />
                  </div>

                  <div className="skypass-field">
                    <label htmlFor="reg-gender">Gender *</label>
                    <select
                      id="reg-gender"
                      name="gender"
                      value={form.gender || ""}
                      onChange={onChange}
                    >
                      <option value="">Select</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="skypass-box">
                <h4 className="skypass-box-title">2. Contact Information</h4>

                <div className="skypass-row-2">
                  <div className="skypass-field">
                    <label htmlFor="reg-email">Email Address *</label>
                    <input
                      id="reg-email"
                      type="email"
                      name="email"
                      placeholder="Email Address"
                      value={form.email || ""}
                      onChange={onChange}
                    />
                  </div>

                  <div className="skypass-field">
                    <label htmlFor="reg-mobile">Mobile Number *</label>
                    <div className="skypass-phone-box">
                      <select
                        name="countryCode"
                        value={form.countryCode || "+91"}
                        onChange={onChange}
                        aria-label="Country code"
                      >
                        <option value="+91">🇮🇳 +91</option>
                        <option value="+81">🇯🇵 +81</option>
                        <option value="+1">🇺🇸 +1</option>
                        <option value="+44">🇬🇧 +44</option>
                        <option value="+971">🇦🇪 +971</option>
                      </select>
                      <input
                        id="reg-mobile"
                        type="tel"
                        name="mobile"
                        placeholder="Mobile Number"
                        value={form.mobile || ""}
                        onChange={onChange}
                      />
                    </div>
                  </div>
                </div>

                <div className="skypass-field">
                  <label htmlFor="reg-country">Country of Residence *</label>
                  <select
                    id="reg-country"
                    name="countryOfResidence"
                    value={form.countryOfResidence || "India"}
                    onChange={onChange}
                  >
                    <option value="India">India</option>
                    <option value="Japan">Japan</option>
                    <option value="United States">United States</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="United Arab Emirates">United Arab Emirates</option>
                  </select>
                </div>
              </div>
            )}

                        {step === 3 && (
              <div className="skypass-box">
                <h4 className="skypass-box-title">3. Account Security</h4>

                <div className="skypass-row-2">
                  <div className="skypass-field">
                    <label htmlFor="reg-pass">Create Password *</label>
                    <div className="password-box">
                      <input
                        id="reg-pass"
                        type={showPass ? "text" : "password"}
                        name="password"
                        placeholder="Create Password"
                        value={form.password || ""}
                        onChange={onChange}
                      />
                      <button
                        type="button"
                        onClick={onTogglePass}
                        aria-label="Toggle password visibility"
                      >
                        {showPass ? "🙈" : "👁"}
                      </button>
                    </div>
                    <div className="skypass-hint">
                      At least 8 characters ,1 number, 1 special character
                    </div>
                  </div>

                  <div className="skypass-field">
                    <label htmlFor="reg-confirm-pass">Confirm Password *</label>
                    <div className="password-box">
                      <input
                        id="reg-confirm-pass"
                        type={showConfirmPass ? "text" : "password"}
                        name="confirmPassword"
                        placeholder="Confirm Password"
                        value={form.confirmPassword || ""}
                        onChange={onChange}
                      />
                      <button
                        type="button"
                        onClick={onToggleConfirmPass}
                        aria-label="Toggle confirm password visibility"
                      >
                        {showConfirmPass ? "🙈" : "👁"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}


            {error && <p className="error-text">{error}</p>}
            {message && <p className="success-text">{message}</p>}

            <div className="skypass-nav-actions">
              {step < 3 ? (
                <div className="skypass-step-pair">
                  {step > 1 && (
                    <button
                      type="button"
                      className="skypass-prev-btn"
                      onClick={onPrev}
                      disabled={loading}
                    >
                      Previous
                    </button>
                  )}
                  <button
                    type="button"
                    className="skypass-next-btn"
                    onClick={onNext}
                  >
                    Next
                  </button>
                </div>
              ) : (
                <div className="skypass-final-actions">
                 
                  <button
                    type="button"
                    className="skypass-prev-btn"
                    onClick={onPrev}
                    disabled={loading}
                  >
                    Previous
                  </button>
                  
                </div>
              )}
            </div>
          </form>

          <div className="popover-footer auth-center-footer">
            <p className="footer-note">
              Already have an account?{" "}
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
