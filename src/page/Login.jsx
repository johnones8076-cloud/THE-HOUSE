import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Globe, ShieldCheck } from "lucide-react";
import "./Auth.css";

function Login() {
  return (
    <main className="auth-page">
      <Link to="/casino" className="auth-back">
        <ArrowLeft size={17} /> Back to home
      </Link>

      <section className="auth-card">
        <div className="auth-brand">
          <span className="auth-logo">H</span>
          <span>THE<span className="brand-light">HOUSE</span></span>
        </div>

        <div className="auth-heading">
          <span className="auth-eyebrow">WELCOME BACK</span>
          <h1>Welcome back</h1>
          <p>Enter your details to access your account.</p>
        </div>

        <button type="button" className="google-button">
          <Globe size={19} />
          Continue with Google
        </button>

        <div className="auth-divider">
          <span>OR CONTINUE WITH EMAIL</span>
        </div>

        <div className="auth-fields">
          <label>
            Email address
            <input type="email" placeholder="Enter your email" />
          </label>

          <label>
            Password
            <input type="password" placeholder="Enter your password" />
          </label>
        </div>

        <div className="forgot-row">
          <Link to="/casino/forgot-password">Forgot password?</Link>
        </div>

        <button type="button" className="auth-submit">
          Log in <ArrowRight size={18} />
        </button>

        <p className="auth-switch">
          Don't have an account? <Link to="/casino/register">Register</Link>
        </p>

        <div className="auth-security">
          <ShieldCheck size={15} />
          <span>THE HOUSE DIGITAL EXPERIENCE</span>
        </div>
      </section>
    </main>
  );
}

export default Login;