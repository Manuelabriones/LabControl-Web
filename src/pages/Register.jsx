import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Monitor,
  UserRound,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  UserPlus,
  IdCard,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import AuthIllustration from "../components/AuthIllustration";
import "../styles/auth.css";

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nombre: "",
    matricula: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    if (error) {
      setError("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const nombre = formData.nombre.trim();
    const matricula = formData.matricula.trim();
    const email = formData.email.trim();

    if (
      !nombre ||
      !matricula ||
      !email ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setError("Please complete all fields.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      await register({
        nombre,
        matricula,
        email,
        password: formData.password,
      });

      navigate("/login", {
        replace: true,
        state: {
          message: "Account created successfully. Please log in.",
        },
      });
    } catch (err) {
      console.error("Registration error:", {
        status: err.status,
        message: err.message,
        code: err.code,
        errors: err.errors,
      });

      const validationErrors = Array.isArray(err.errors)
        ? err.errors
            .map((item) =>
              typeof item === "string"
                ? item
                : item.message || item.msg || JSON.stringify(item)
            )
            .join(", ")
        : "";

      setError(
        validationErrors ||
          err.message ||
          "Unable to create your account."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-screen">
      <section className="auth-section">
        <p className="auth-section-label">Create Account</p>

        <div className="auth-layout">
          <aside className="auth-brand-panel">
            <div className="brand-content">
              <Monitor size={43} strokeWidth={1.7} />

              <h1>LabControl</h1>

              <p>
                Computer Laboratory
                <br />
                Management System
              </p>
            </div>

            <div className="brand-wave" />

            <div className="illustration-container">
              <AuthIllustration type="laptop" />
            </div>
          </aside>

          <div className="auth-form-panel">
            <div className="auth-form-card register-card">
              <header className="auth-heading">
                <h2>Create Account</h2>
                <p>Register a new user</p>
              </header>

              <form onSubmit={handleSubmit}>
                {/* Full Name */}
                <div className="auth-input">
                  <UserRound size={15} />

                  <input
                    type="text"
                    name="nombre"
                    placeholder="Full Name"
                    value={formData.nombre}
                    onChange={handleChange}
                    autoComplete="name"
                    required
                  />
                </div>

                {/* Student ID */}
                <div className="auth-input">
                  <IdCard size={15} />

                  <input
                    type="text"
                    name="matricula"
                    placeholder="Student ID"
                    value={formData.matricula}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Email */}
                <div className="auth-input">
                  <Mail size={15} />

                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    required
                  />
                </div>

                {/* Password */}
                <div className="auth-input">
                  <LockKeyhole size={15} />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="new-password"
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() =>
                      setShowPassword((current) => !current)
                    }
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? (
                      <EyeOff size={15} />
                    ) : (
                      <Eye size={15} />
                    )}
                  </button>
                </div>

                {/* Confirm Password */}
                <div className="auth-input">
                  <LockKeyhole size={15} />

                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="Confirm Password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    autoComplete="new-password"
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() =>
                      setShowConfirmPassword((current) => !current)
                    }
                    aria-label="Toggle confirm password visibility"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={15} />
                    ) : (
                      <Eye size={15} />
                    )}
                  </button>
                </div>

                {error && (
                  <p className="auth-error" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="auth-submit"
                  disabled={loading}
                >
                  <UserPlus size={16} />
                  {loading ? "Registering..." : "Register"}
                </button>
              </form>

              <footer className="auth-card-footer">
                <span>Already have an account?</span>
                <Link to="/login">Log In</Link>
              </footer>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Register;
