import { useState } from "react";
import RegisterView from "../views/RegisterView";
import { registerUser } from "../services/authService";
import "../styles/auth.css";

const PASSWORD_REGEX = /^(?=.*[0-9])(?=.*[^A-Za-z0-9]).{8,}$/;

const INITIAL_FORM = {
  title: "Mr.",
  fullName: "",
  dob: "",
  gender: "",
  email: "",
  countryCode: "+91",
  mobile: "",
  countryOfResidence: "India",
  password: "",
  confirmPassword: "",
};

export default function Register({
  isOpen = true,
  onClose,
  onGoLogin,
  onRegisterSuccess,
}) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(INITIAL_FORM);
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setError("");
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validateStep = (currentStep) => {
    if (currentStep === 1) {
      if (!form.fullName.trim()) {
        return "Please enter First Name & Last Name.";
      }
      if (!form.dob) {
        return "Please select Date of Birth.";
      }
      if (!form.gender) {
        return "Please select Gender.";
      }
      return "";
    }

    if (currentStep === 2) {
      if (!form.email.trim() || !form.email.includes("@")) {
        return "Please enter a valid Email Address.";
      }
      if (!form.mobile.trim()) {
        return "Please enter Mobile Number.";
      }
      return "";
    }

    if (currentStep === 3) {
      if (!form.password || !form.confirmPassword) {
        return "Please fill Create Password and Confirm Password.";
      }
      if (!PASSWORD_REGEX.test(form.password)) {
        return "Password must be at least 8 characters with 1 number and 1 special character.";
      }
      if (form.password !== form.confirmPassword) {
        return "Password and Confirm Password do not match.";
      }
      return "";
    }

    return "";
  };

  const handleNext = (e) => {
    if (e) e.preventDefault();
    const stepError = validateStep(step);
    if (stepError) {
      setError(stepError);
      return;
    }
    setError("");
    setStep((prev) => (prev < 3 ? prev + 1 : prev));
  };

  const handlePrev = (e) => {
    if (e) e.preventDefault();
    setError("");
    setStep((prev) => (prev > 1 ? prev - 1 : prev));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    const err1 = validateStep(1);
    if (err1) {
      setStep(1);
      setError(err1);
      return;
    }

    const err2 = validateStep(2);
    if (err2) {
      setStep(2);
      setError(err2);
      return;
    }

    const err3 = validateStep(3);
    if (err3) {
      setStep(3);
      setError(err3);
      return;
    }

    setLoading(true);
    try {
      const payload = {
        title: form.title,
        fullName: form.fullName.trim(),
        dob: form.dob,
        gender: form.gender,
        email: form.email.trim(),
        phone: `${form.countryCode} ${form.mobile.trim()}`.trim(),
        countryOfResidence: form.countryOfResidence,
        password: form.password,
      };

      const apiData = await registerUser(payload);

      const registeredUser = {
        ...apiData,
        fullName: apiData?.fullName || payload.fullName,
        email: apiData?.email || payload.email,
        role: "PASSENGER",
      };

      setMessage(`SkyPass account created for ${registeredUser.email}`);
      setForm(INITIAL_FORM);
      setStep(1);
      onRegisterSuccess?.(registeredUser);
    } catch (err) {
      setError(err?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <RegisterView
      isOpen={isOpen}
      step={step}
      form={form}
      showPass={showPass}
      showConfirmPass={showConfirmPass}
      error={error}
      message={message}
      loading={loading}
      onChange={handleChange}
      onTogglePass={() => setShowPass((prev) => !prev)}
      onToggleConfirmPass={() => setShowConfirmPass((prev) => !prev)}
      onNext={handleNext}
      onPrev={handlePrev}
      onSubmit={handleSubmit}
      onClose={onClose}
      onGoLogin={onGoLogin}
    />
  );
}
