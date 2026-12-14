import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Mail } from "lucide-react";
import "./Auth.css";

function ForgotPassword() {
  return (
    <main className="auth-page">
      <Link to="/casino/login" className="auth-back">
        <ArrowLeft size={17} /> Back to login
      </Link>

      <section className="auth-card">
        <div className="auth-icon-large">
          <Mail size={26} />
        </div>

        <div className="auth-heading">
          <span className="auth-eyebrow">ACCOUNT RECOVERY</span>
          <h1>Forgot password?</h1>
          <p>
            Enter your email address to continue with the
            password recovery process.
          </p>
        </div>

        <div className="auth-fields">
          <label>
            Email address
            <input type="email" placeholder="Enter your email" />
          </label>
        </div>

        <button type="button" className="auth-submit">
          Continue <ArrowRight size={18} />
        </button>

        <p className="auth-switch">
          Remember your password? <Link to="/casino/login">Log in</Link>
        </p>
      </section>
    </main>
  );
}

export default ForgotPassword;