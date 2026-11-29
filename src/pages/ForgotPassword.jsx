
import { Link } from "react-router-dom";
import {
  Monitor,
  Laptop,
  LockKeyhole,
  ShieldCheck,
  ArrowLeft,
} from "lucide-react";

import AuthIllustration from "../components/AuthIllustration";
import "../styles/auth.css";

const ForgotPassword = () => {
  return (
    <main className="auth-screen">
      <section className="auth-section">
        <div className="auth-layout forgot-layout">

          {/* Left Brand Panel */}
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

            {/* Original LabControl illustration */}
            <div className="illustration-container">
              <AuthIllustration type="computer" />
            </div>
          </aside>

          {/* Right Content Panel */}
          <div className="auth-form-panel forgot-form-panel">
            <div className="forgot-card">

              {/* Password Recovery Illustration */}
              <div className="forgot-illustration">
                <div className="password-illustration">
                  <div className="password-decoration" />

                  <div className="password-alert">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>

                  <div className="password-laptop">
                    <div className="password-screen">
                      <div className="password-lock">
                        <LockKeyhole size={45} strokeWidth={2.5} />
                      </div>

                      <div className="password-dots">
                        ****
                      </div>
                    </div>

                    <div className="password-base" />
                  </div>
                </div>
              </div>

              {/* Information */}
              <div className="forgot-information">
                <h2>Forgot Password?</h2>

                <p className="forgot-description">
                  Having trouble accessing your account?
                  <br />
                  Don't worry, we're here to help.
                </p>

                <div className="forgot-contact">
                  <div className="forgot-contact-icon">
                    <ShieldCheck size={35} />
                  </div>

                  <div>
                    <h3>Contact Administrator</h3>

                    <p>
                      To reset your password, please contact
                      your system administrator for assistance.
                    </p>
                  </div>
                </div>

                <p className="forgot-security">
                  Your account security is our priority.
                </p>

                <div className="forgot-divider">
                  <span></span>
                  or
                  <span></span>
                </div>

                <Link
                  to="/login"
                  className="forgot-back-button"
                >
                  <ArrowLeft size={20} />
                  Back to Sign In
                </Link>
              </div>

            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ForgotPassword;
