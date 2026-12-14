import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Globe, ShieldCheck } from "lucide-react";
import "./Auth.css";

function Register() {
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
          <span className="auth-eyebrow">YOUR JOURNEY STARTS HERE</span>
          <h1>Create your account</h1>
          <p>Join the experience. Create your profile to continue.</p>
        </div>

        <button type="button" className="google-button">
          <Globe size={19} />
          Continue with Google
        </button>

        <div className="auth-divider">
          <span>OR REGISTER WITH EMAIL</span>
        </div>

        <div className="auth-fields">
          <label>
            Username
            <input type="text" placeholder="Choose a username" />
          </label>

          <label>
            Email address
            <input type="email" placeholder="Enter your email" />
          </label>

          <label>
            Password
            <input type="password" placeholder="Create a password" />
          </label>

          <label>
            Confirm password
            <input type="password" placeholder="Confirm your password" />
          </label>
        </div>

        <label className="auth-terms">
          <input type="checkbox" />
          <span>
            I agree to the <Link to="/casino">Terms and Conditions</Link>.
          </span>
        </label>

        <button type="button" className="auth-submit">
          Create account <ArrowRight size={18} />
        </button>

        <p className="auth-switch">
          Already have an account? <Link to="/casino/login">Log in</Link>
        </p>

        <div className="auth-security">
          <ShieldCheck size={15} />
          <span>THE HOUSE DIGITAL EXPERIENCE</span>
        </div>
      </section>
    </main>
  );
}

export default Register;