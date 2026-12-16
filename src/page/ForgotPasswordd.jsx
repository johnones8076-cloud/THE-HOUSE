import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Mail } from "lucide-react";
import API from "../services/api";
import "./Auth.css";

function ForgotPassword() {
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");
  const [emailPreview, setEmailPreview] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRecovery = async (e) => {
    e.preventDefault();
    setMessage("");
    setEmailPreview("");

    try {
      setLoading(true);

      const response = await fetch(`${API}/auth/find-id`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to find demo profile.");
      }

      setMessage("Your Demo ID email preview is ready.");
      setEmailPreview(data.emailPreview);
    } catch (error) {
      setMessage(
        error.message || "Unable to connect to server."
      );
    } finally {
      setLoading(false);
    }
  };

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
          <span className="auth-eyebrow">PROFILE RECOVERY</span>
          <h1>Lost your ID?</h1>
          <p>
            Enter your username to generate a simulated email
            containing your  ID.
          </p>
        </div>

        <form onSubmit={handleRecovery}>
          <div className="auth-fields">
            <label>
              Username
              <input
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </label>
          </div>

          {message && (
            <p role="status" className="auth-message">
              {message}
            </p>
          )}

          {emailPreview && (
            <a
              href={emailPreview}
              target="_blank"
              rel="noopener noreferrer"
              className="auth-submit"
            >
              Open email preview <ArrowRight size={18} />
            </a>
          )}

          <button
            type="submit"
            className="auth-submit"
            disabled={loading}
          >
            {loading ? "Checking..." : "Find my ID"}
            <ArrowRight size={18} />
          </button>
        </form>

        <p className="auth-switch">
          Remember your ID?{" "}
          <Link to="/casino/login">Log in</Link>
        </p>
      </section>
    </main>
  );
}

export default ForgotPassword;