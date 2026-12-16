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
          <h1>No password required</h1>
          <p>
            THE HOUSE currently uses fictional demo profiles.
            These profiles do not have passwords to change.
          </p>
        </div>

        <div className="auth-message">
          Your demo profile is identified using its unique Demo ID.
          If you need another profile, you can create one from the
          registration page.
        </div>

        <Link
          to="/casino/register"
          className="auth-submit"
        >
          Create demo profile <ArrowRight size={18} />
        </Link>

        <p className="auth-switch">
          <Link to="/casino/login">Return to login</Link>
        </p>
      </section>
    </main>
  );
}

export default ChangePassword;