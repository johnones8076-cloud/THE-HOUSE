import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Globe,
  ShieldCheck,
} from "lucide-react";
import API from "../services/api";
import "./Auth.css";

function Register() {
  const [formData, setFormData] = useState({
    username: "",
    displayName: "",
    email: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage("");

    if (
      !formData.username.trim() ||
      !formData.displayName.trim() ||
      !formData.email.trim()
    ) {
      setMessage("Please complete all fields.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed.");
      }

      setMessage(
        ` profile created! Your ID is: ${data.user.demoId}`
      );

      setFormData({
        username: "",
        displayName: "",
        email: "",
      });
    } catch (error) {
      setMessage(error.message || "Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <Link to="/casino" className="auth-back">
        <ArrowLeft size={17} /> Back to home
      </Link>

      <section className="auth-card">
        <div className="auth-brand">
          <span className="auth-logo">H</span>
          <span>
            THE<span className="brand-light">HOUSE</span>
          </span>
        </div>

        <div className="auth-heading">
          <span className="auth-eyebrow">
            YOUR JOURNEY STARTS HERE
          </span>
          <h1>Create your account</h1>
          <p>Create a profile to explore the experience.</p>
        </div>

        <div className="google-button">
          <Globe size={19} />
          World Wide Access
        </div>

        <div className="auth-divider">
          <span>CREATE PROFILE</span>
        </div>

        <form onSubmit={handleRegister}>
          <div className="auth-fields">
            <label>
              Display name
              <input
                type="text"
                name="displayName"
                placeholder="Enter a display name"
                value={formData.displayName}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Username
              <input
                type="text"
                name="username"
                placeholder="Choose a username"
                value={formData.username}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              email
              <input
                type="email"
                name="email"
                placeholder="example@gmail.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
              {/* <small>Use a fictional address ending in .test</small> */}
            </label>
          </div>

          {message && (
            <p role="status" className="auth-message">
              {message}
            </p>
          )}

               <label className="auth-terms">
          <input type="checkbox" required />
          <span>
            I agree to the <Link to="/term">Terms and Conditions</Link>.
          </span>
        </label>

          <button
            type="submit"
            className="auth-submit"
            disabled={loading}
          >
            {loading ? "Creating profile..." : "Create profile"}
            <ArrowRight size={18} />
          </button>
        </form>

        <p className="auth-switch">
          Already have a profile?{" "}
          <Link to="/casino/login">Log in</Link>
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