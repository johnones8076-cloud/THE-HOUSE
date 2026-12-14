import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, LockKeyhole } from "lucide-react";
import "./Auth.css";

function ChangePassword() {
  return (
    <main className="auth-page">
      <Link to="/casino/login" className="auth-back">
        <ArrowLeft size={17} /> Back to login
      </Link>

      <section className="auth-card">
        <div className="auth-icon-large">
          <LockKeyhole size={26} />
        </div>

        <div className="auth-heading">
          <span className="auth-eyebrow">ACCOUNT SECURITY</span>
          <h1>Change password</h1>
          <p>Create a new password for your account.</p>
        </div>

        <div className="auth-fields">
          <label>
            New password
            <input type="password" placeholder="Enter new password" />
          </label>

          <label>
            Confirm new password
            <input type="password" placeholder="Confirm new password" />
          </label>
        </div>

        <button type="button" className="auth-submit">
          Update password <ArrowRight size={18} />
        </button>

        <p className="auth-switch">
          <Link to="/casino/login">Return to login</Link>
        </p>
      </section>
    </main>
  );
}

export default ChangePassword;