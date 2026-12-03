import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

import "../Styles/Signup.css";

const SIGNUP_URL = "http://localhost:3000/jobApplicationTracker/user/signup";

// Sample applications shown in the preview on the left.
const PIPELINE = [
  {
    role: "Full Stack Developer",
    company: "Lumen Cloud",
    status: "Interviewing",
    tone: "interview",
    color: "#7c5cff"
  },
  {
    role: "Frontend Developer",
    company: "Northwind Labs",
    status: "Applied",
    tone: "applied",
    color: "#3a4bf0"
  },
  {
    role: "Backend Developer",
    company: "Brightpath",
    status: "Offer",
    tone: "offer",
    color: "#0f9d76"
  }
];

function validate({ username, email, password }) {

  const errors = {};

  if (username.trim().length < 3) {
    errors.username = "Username must be at least 3 characters.";
  }

  if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (password.length < 8) {
    errors.password = "Password must be at least 8 characters.";
  }

  return errors;

}

function Signup() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // { type: "success" | "error", message }
  const [toast, setToast] = useState(null);

  const redirectTimerRef = useRef(null);

  // Hide the toast after 4 seconds.
  useEffect(() => {

    if (!toast) return;

    const timer = setTimeout(() => setToast(null), 4000);

    return () => clearTimeout(timer);

  }, [toast]);

  // Stop the redirect timer if the page is closed first.
  useEffect(() => {
    return () => clearTimeout(redirectTimerRef.current);
  }, []);

  function handleChange(e) {

    const { name, value } = e.target;

    setForm((prev) => ({ ...prev, [name]: value }));

    // Clear the error of the field being edited.
    setErrors((prev) => ({ ...prev, [name]: "" }));

  }

  async function handleSubmit(e) {

    e.preventDefault();

    if (loading) return;

    const validationErrors = validate(form);

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    try {

      setLoading(true);

      await axios.post(SIGNUP_URL, {
        username: form.username.trim(),
        email: form.email.trim().toLowerCase(),
        password: form.password
      });

      setToast({
        type: "success",
        message: "Account created. Taking you to log in."
      });

      // Wait a moment so the toast can be read, then go to the login page.
      redirectTimerRef.current = setTimeout(() => navigate("/login"), 1500);

    } catch (err) {

      const serverMessage = err.response?.data?.message;

      setToast({
        type: "error",
        message:
          typeof serverMessage === "string" && serverMessage
            ? serverMessage
            : err.response
            ? "Could not create the account. Try again."
            : "Cannot reach the server. Check your connection and try again."
      });

      setLoading(false);

    }

  }

  return (

    <div className="auth-page">

      <aside className="auth-aside" aria-hidden="true">

        <div className="auth-brand">
          <svg
            className="auth-mark"
            width="28"
            height="28"
            viewBox="0 0 28 28"
          >
            <rect width="28" height="28" rx="8" />
            <path
              d="M8 14.5l4 4 8-9"
              fill="none"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Job Tracker
        </div>

        <div className="auth-aside-body">

          <h2>Know where every application stands.</h2>

          <p>
            Log applications, set follow-up reminders, and see your whole job
            search at a glance.
          </p>

          <div className="auth-preview">

            {PIPELINE.map((item, index) => (

              <div
                key={item.company}
                className="auth-row"
                style={{ "--i": index }}
              >

                <span
                  className="auth-row-avatar"
                  style={{ background: item.color }}
                >
                  {item.company.charAt(0)}
                </span>

                <span className="auth-row-text">
                  <span className="auth-row-title">{item.role}</span>
                  <span className="auth-row-company">{item.company}</span>
                </span>

                <span className={`auth-chip is-${item.tone}`}>
                  {item.status}
                </span>

              </div>

            ))}

            <div className="auth-bar">
              <span className="seg-applied" />
              <span className="seg-interview" />
              <span className="seg-offer" />
            </div>

            <div className="auth-bar-legend">
              <span>Applied</span>
              <span>Interviewing</span>
              <span>Offer</span>
            </div>

          </div>

        </div>

      </aside>

      <main className="auth-main">

        <div className="auth-card">

          <div className="auth-mobile-brand">
            <svg
              className="auth-mark"
              width="28"
              height="28"
              viewBox="0 0 28 28"
              aria-hidden="true"
            >
              <rect width="28" height="28" rx="8" />
              <path
                d="M8 14.5l4 4 8-9"
                fill="none"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Job Tracker
          </div>

          <h1>Create your account</h1>

          <p className="auth-sub">
            Start tracking every application in one place.
          </p>

          <form onSubmit={handleSubmit} noValidate>

            <div className={`auth-field ${errors.username ? "invalid" : ""}`}>

              <label htmlFor="username">Username</label>

              <div className="auth-input-wrap">

                <svg
                  className="auth-svg auth-input-icon"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
                </svg>

                <input
                  id="username"
                  name="username"
                  type="text"
                  autoComplete="username"
                  placeholder="Your name"
                  value={form.username}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.username)}
                  aria-describedby={errors.username ? "username-error" : undefined}
                />

              </div>

              {errors.username && (
                <span className="auth-error" id="username-error">
                  {errors.username}
                </span>
              )}

            </div>

            <div className={`auth-field ${errors.email ? "invalid" : ""}`}>

              <label htmlFor="email">Email</label>

              <div className="auth-input-wrap">

                <svg
                  className="auth-svg auth-input-icon"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <rect x="3" y="5" width="18" height="14" rx="3" />
                  <path d="M3 8l9 6 9-6" />
                </svg>

                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                />

              </div>

              {errors.email && (
                <span className="auth-error" id="email-error">
                  {errors.email}
                </span>
              )}

            </div>

            <div className={`auth-field ${errors.password ? "invalid" : ""}`}>

              <label htmlFor="password">Password</label>

              <div className="auth-input-wrap">

                <svg
                  className="auth-svg auth-input-icon"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <rect x="5" y="11" width="14" height="9" rx="2" />
                  <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                </svg>

                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="At least 8 characters"
                  value={form.password}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={errors.password ? "password-error" : undefined}
                />

                <button
                  type="button"
                  className="auth-eye"
                  onClick={() => setShowPassword((show) => !show)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                >
                  <svg className="auth-svg" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                    <circle cx="12" cy="12" r="3" />
                    {showPassword && <path d="M4 4l16 16" />}
                  </svg>
                </button>

              </div>

              {errors.password && (
                <span className="auth-error" id="password-error">
                  {errors.password}
                </span>
              )}

            </div>

            <button
              type="submit"
              className="auth-submit"
              disabled={loading}
            >
              {loading && <span className="auth-spinner" aria-hidden="true" />}
              {loading ? "Creating account…" : "Create account"}
            </button>

          </form>

          <p className="auth-switch">
            Already have an account? <Link to="/login">Log in</Link>
          </p>

        </div>

      </main>

      {toast && (

        <div
          className={`auth-toast ${toast.type}`}
          role={toast.type === "error" ? "alert" : "status"}
        >

          <svg
            className="auth-svg auth-toast-icon"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" />
            {toast.type === "success" ? (
              <path d="M8 12.5l2.7 2.7L16 9.5" />
            ) : (
              <>
                <path d="M12 7.5v5.5" />
                <path d="M12 16.5h.01" />
              </>
            )}
          </svg>

          <p>{toast.message}</p>

          <button
            type="button"
            className="auth-toast-close"
            onClick={() => setToast(null)}
            aria-label="Dismiss message"
          >
            ×
          </button>

        </div>

      )}

    </div>

  );

}

export default Signup;
