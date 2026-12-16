import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Globe,
  ShieldCheck,
} from "lucide-react";
import API from "../services/api";
import "./Auth.css";

function Login() {
  const [formData, setFormData] = useState({
    username: "",
    demoId: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      setLoading(true);

      const response = await fetch(`${API}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      // Fictional demo identity only.
      sessionStorage.setItem(
        "demoProfile",
        JSON.stringify(data.user)
      );

      navigate("/dash");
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
          <span className="auth-eyebrow">WELCOME BACK</span>
          <h1>Welcome back</h1>
          <p>Enter your details to access your profile.</p>
        </div>

        <div className="google-button">
          <Globe size={19} />
           World Wide Access
        </div>

        <div className="auth-divider">
          <span>CONTINUE WITH ID</span>
        </div>

        <form onSubmit={handleLogin}>
          <div className="auth-fields">
            <label>
              Username
              <input
                type="text"
                name="username"
                placeholder="Enter your username"
                value={formData.username}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Demo ID
              <input
                type="text"
                name="demoId"
                placeholder="Enter your demo ID"
                value={formData.demoId}
                onChange={handleChange}
                required
              />
            </label>

            <Link to="/casino/forgot-password">
            
            <p className="d">Find my ID</p>
          </Link>
          </div>

          {message && (
            <p role="alert" className="auth-message">
              {message}
            </p>
          )}

          <button
            type="submit"
            className="auth-submit"
            disabled={loading}
          >
            {loading ? "Checking..." : "Continue"}
            <ArrowRight size={18} />
          </button>
        </form>

        <p className="auth-switch">
          Don't have a profile?{" "}
          <Link to="/casino/register">Register</Link>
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