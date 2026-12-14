import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronRight,
  Menu,
  X,
  Zap,
  Activity,
  Trophy,
  Radio,
  Sparkles,
} from "lucide-react";
import "./Home.css";
import { Link } from "react-router-dom";

const announcements = [
  { name: "NovaX", initials: "N", multiplier: "3.42x", time: "Just now" },
  { name: "Ghost", initials: "G", multiplier: "2.18x", time: "2 min ago" },
  { name: "Pixel", initials: "P", multiplier: "5.76x", time: "4 min ago" },
  { name: "Vortex", initials: "V", multiplier: "4.20x", time: "6 min ago" },
];

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="house-home">
      <div className="top-strip">
        <span className="top-strip-dot" />
        THE HOUSE <span className="strip-divider">/</span> DIGITAL EXPERIENCE
      </div>

      <header className="house-header">
        <a href="#home" className="house-logo">
          <span className="logo-symbol">H</span>
          <span className="logo-name">
            THE<span>HOUSE</span>
          </span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "house-nav open" : "house-nav"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
           <Link to="/casino/login" onClick={() => setMenuOpen(false)}style={{border:'none'}} >Experience</Link>
          <a href="#activity" onClick={() => setMenuOpen(false)}>Activity</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
        </nav>

           <button className="header-button">
             <Link to="/casino/login" style={{border:'none'}} >Enter experience <ArrowUpRight size={16} /></Link>
           </button>
        
      </header>

      <section className="hero-section" id="home">
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />

        <div className="hero-content">
          <div className="hero-tag">
            <Sparkles size={14} />
            THE EXPERIENCE STARTS HERE
          </div>

          <h1>
            ENTER THE
            <br />
            <span>HOUSE.</span>
          </h1>

          <p className="hero-description">
            Step into a world where every spin holds a fortune. Lean in. Play your hand.
          </p>

          <div className="hero-actions">
            <a href="#experience" className="primary-button">
              Explore experience <ChevronRight size={18} />
            </a>
            <a href="#activity" className="secondary-button">
              View activity
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <strong>01</strong>
              <span>THE EXPERIENCE</span>
            </div>
            <div>
              <strong>∞</strong>
              <span>LOOK CLOSER</span>
            </div>
            <div>
              <strong>24/7</strong>
              <span>DIGITAL WORLD</span>
            </div>
          </div>
        </div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8 }}
          id="experience"
        >
          <div className="game-card">
            <div className="game-card-header">
              <div>
                <span className="game-overline">FEATURED EXPERIENCE</span>
                <h2>CRASH <span>LIVE</span></h2>
              </div>
              <div className="live-indicator">
                <span /> LIVE DEMO
              </div>
            </div>

            <div className="game-display">
              <div className="display-grid" />
              <div className="display-orb orb-one" />
              <div className="display-orb orb-two" />
<div className="multiplier-display">
                <span className="multiplier-caption">ROUND PREVIEW</span>
                <h3>2.48<span>x</span></h3>
                <p>Illustrative scenario</p>
              </div>

              <svg
                className="crash-graph"
                viewBox="0 0 600 230"
                preserveAspectRatio="none"
                aria-label="Decorative simulated graph"
              >
                <defs>
                  <linearGradient id="crashFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#b65cff" stopOpacity=".45" />
                    <stop offset="100%" stopColor="#b65cff" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 210 C65 205 85 180 135 185 S215 135 270 145 S340 95 390 110 S465 50 510 60 S560 20 600 8 L600 230 L0 230 Z"
                  fill="url(#crashFill)"
                />
                <path
                  d="M0 210 C65 205 85 180 135 185 S215 135 270 145 S340 95 390 110 S465 50 510 60 S560 20 600 8"
                  fill="none"
                  stroke="#c27aff"
                  strokeWidth="4"
                />
              </svg>
            </div>

            <div className="game-card-footer">
              <span><Activity size={14} /> SCENARIO 001</span>
              <span>FICTIONAL DISPLAY</span>
            </div>
          </div>

          <div className="floating-card floating-card-top">
            <span className="floating-icon"><Zap size={16} /></span>
            <div>
              <strong>Fast paced</strong>
              <span>Digital experience</span>
            </div>
          </div>

          <div className="floating-card floating-card-bottom">
            <span className="floating-icon blue"><Trophy size={16} /></span>
            <div>
              <strong>Recent activity</strong>
              <span>Explore the public display</span>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="activity-section" id="activity">
        <div className="section-heading">
          <div>
            <span className="eyebrow">INSIDE THE HOUSE</span>
            <h2>Recent activity</h2>
            <p>Step into a world where every spin holds a fortune. Lean in. Play your hand.</p>
          </div>
          <div className="activity-status">
            <span /> ACTIVITY FEED
          </div>
        </div>

        <div className="announcement-list">
          {announcements.map((item, index) => (
            <motion.div
              className="announcement-card"
              key={item.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className={`announcement-avatar avatar-${index}`}>
                {item.initials}
              </div>

              <div className="announcement-info">
                <strong>{item.name}</strong>
                <span>Featured activity</span>
              </div>

              <div className="announcement-result">
                <strong>{item.multiplier}</strong>
                <span>{item.time}</span>
              </div>

              <div className="announcement-arrow">
                <ArrowUpRight size={16} />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="activity-footnote">
          <Radio size={14} />
          Step into a world where every spin holds a fortune......
        </div>
      </section>

      <section className="about-section" id="about">
  <div className="about-decoration">
    <div className="about-decoration-inner">H</div>
  </div>

  <span className="eyebrow">WELCOME TO THE HOUSE</span>

  <h2>
    More than just
    <br />
    <span>a game. A whole experience.</span>
  </h2>

  <p>
    Enter a world of striking visuals, immersive game
    experiences and an atmosphere designed to keep
    every moment interesting.

    From the fast-paced energy of Crash to the variety
    of featured games, THE HOUSE brings together
    entertainment, excitement and a world worth exploring.
  </p>

  <div className="about-highlights">
    <div>
      <strong>01</strong>
      <span>Immersive experiences</span>
    </div>

    <div>
      <strong>02</strong>
      <span>Featured games</span>
    </div>

    <div>
      <strong>03</strong>
      <span>Digital entertainment</span>
    </div>
  </div>

  <a href="#experience" className="text-link">
    Explore the experience <ArrowUpRight size={17} />
  </a>

  <div>
    <a href="#home" className="text-link" br>
          Back to the beginning <ArrowUpRight size={17} />
        </a>
  </div>
</section>

     
        
      

      <footer className="house-footer">
        <a href="#home" className="house-logo">
          <span className="logo-symbol">H</span>
          <span className="logo-name">
            THE<span>HOUSE</span>
          </span>
        </a>

        <p>THE HOUSE.</p>
        <span>© 2026 THE HOUSE</span>
      </footer>
    </main>
  );
}

export default Home;