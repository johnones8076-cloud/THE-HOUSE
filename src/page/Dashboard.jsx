import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Bell,
  UserRound,
  ChevronRight,
  Menu,
  X,
  Flame,
  Gamepad2,
  Trophy,
  Clock,
  Star,
  Sparkles,
} from "lucide-react";
import "./Dashboard.css";

const categories = [
  "All Games",
  "Crash",
  "Slots",
  "Table Games",
  "Card Games",
];

const games = [
  {
    name: "Crash",
    category: "Crash",
    description: "Explore multiplier patterns",
    image: "/images/crash.jpg",
    tag: "POPULAR",
  },
  {
    name: "Roulette",
    category: "Table Games",
    description: "Discover roulette probability",
    image: "/images/roulette.jpg",
    tag: "CLASSIC",
  },
  {
    name: "Golden Slots",
    category: "Slots",
    description: "Explore slot game mechanics",
    image: "/images/slots.jpg",
    tag: "FEATURED",
  },
  {
    name: "Blackjack",
    category: "Card Games",
    description: "Learn card game strategies",
    image: "/images/blackjack.jpg",
    tag: "CLASSIC",
  },
  {
    name: "Plinko",
    category: "Slots",
    description: "Explore probability and chance",
    image: "/images/plinko.jpg",
    tag: "TRENDING",
  },
  {
    name: "Dice",
    category: "Table Games",
    description: "Discover random outcomes",
    image: "/images/dice.jpg",
    tag: "POPULAR",
  },
];

function Dashboard() {
  const [activeCategory, setActiveCategory] = useState("All Games");
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const filteredGames = games.filter((game) => {
    const matchesCategory =
      activeCategory === "All Games" ||
      game.category === activeCategory;

    const matchesSearch = game.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <main className="casino-dashboard">

      {/* NAVBAR */}
      <header className="casino-navbar">

        <Link to="/casino/dashboard" className="casino-brand">
          THE <span>HOUSE</span>
          <small>GAMING EXPERIENCE</small>
        </Link>

        <nav className={menuOpen ? "casino-nav open" : "casino-nav"}>
          <Link to="/casino/dashboard" className="nav-active">
            Home
          </Link>
          <a href="#games">Games</a>
          <a href="#popular">Popular</a>
          <Link to="/casino/academy">Academy</Link>
        </nav>

        <div className="casino-nav-actions">
          <button className="casino-search-icon">
            <Search size={19} />
          </button>

          <button className="casino-notification">
            <Bell size={19} />
          </button>

          <Link to="/casino/profile" className="casino-account">
            <UserRound size={18} />
            <span>Account</span>
          </Link>

          <button
            className="casino-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

      </header>

      {/* HERO BANNER */}
      <section className="casino-hero">

        <div className="casino-hero-content">

          <div className="casino-hero-tag">
            <Sparkles size={14} />
            WELCOME TO THE HOUSE
          </div>

          <h1>
            WHERE THE
            <br />
            <span>GAME BEGINS.</span>
          </h1>

          <p>
            Explore interactive gaming experiences,
            discover game mechanics and experience
            the world of probability.
          </p>

          <a href="#games" className="casino-primary-btn">
            EXPLORE GAMES
            <ChevronRight size={17} />
          </a>

        </div>

        <div className="casino-hero-decoration">
          <div className="hero-circle">
            <span>THE</span>
            <strong>HOUSE</strong>
            <small>EST. 2026</small>
          </div>
        </div>

      </section>

      {/* CATEGORY NAVIGATION */}
      <section className="casino-categories">
      <div className="casino-section-heading">
          <div>
            <span className="casino-overline">DISCOVER</span>
            <h2>Game Categories</h2>
          </div>
          <Gamepad2 />
        </div>

        <div className="casino-category-list">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={
                activeCategory === category
                  ? "casino-category active"
                  : "casino-category"
              }
            >
              {category}
            </button>
          ))}
        </div>

      </section>

      {/* FEATURED GAMES */}
      <section className="casino-games-section" id="games">

        <div className="casino-section-heading">
          <div>
            <span className="casino-overline">THE COLLECTION</span>
            <h2>Explore Games</h2>
          </div>

          <span className="casino-game-count">
            {filteredGames.length} GAMES
          </span>
        </div>

        <div className="casino-game-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Find your favourite game..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="casino-games-grid">

          {filteredGames.map((game) => (
            <article className="casino-game-card" key={game.name}>

              <div className="casino-game-image">
                <img src={game.image} alt={game.name} />
                <span className="casino-game-tag">
                  {game.tag}
                </span>
              </div>

              <div className="casino-game-details">

                <span>{game.category}</span>
                <h3>{game.name}</h3>
                <p>{game.description}</p>

                <Link
                  to="/casino/academy"
                  className="casino-game-link"
                >
                  EXPLORE GAME
                  <ChevronRight size={16} />
                </Link>

              </div>

            </article>
          ))}

          {filteredGames.length === 0 && (
            <div className="casino-empty">
              No games found.
            </div>
          )}

        </div>

      </section>

      {/* FEATURED ACADEMY */}
      <section className="casino-featured" id="popular">

        <div className="casino-featured-icon">
          <Trophy size={30} />
        </div>

        <div className="casino-featured-text">
          <span>THE HOUSE ACADEMY</span>
          <h2>Know the game. Understand the system.</h2>
          <p>
            Explore probability, game mechanics and
            the techniques used to make online platforms
            appear more trustworthy than they are.
          </p>
        </div>

        <Link to="/casino/academy">
          DISCOVER
          <ChevronRight size={17} />
        </Link>

      </section>

      {/* RECENTLY EXPLORED */}
      <section className="casino-recent">

        <div className="casino-section-heading">
          <div>
            <span className="casino-overline">YOUR ACTIVITY</span>
            <h2>Recently Explored</h2>
          </div>
          <Clock />
        </div>

        <div className="casino-recent-empty">
          <Star size={25} />
          <p>Your recently explored games will appear here.</p>
        </div>

      </section>

      {/* FOOTER */}
      <footer className="casino-footer">

        <Link to="/casino/dashboard" className="casino-footer-brand">
          THE HOUSE
        </Link>

        <div className="casino-footer-links">
          <Link to="/casino/terms">Terms & Conditions</Link>
          <Link to="/casino/privacy">Privacy Policy</Link>
          <Link to="/casino/academy">About</Link>
        </div>

        <p>
          © 2026 THE HOUSE. Educational simulation.
        </p>

      </footer>

    </main>
  );
}

export default Dashboard;