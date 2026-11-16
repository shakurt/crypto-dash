import { Link } from "react-router";

const Header = () => {
  return (
    <header className="site-header">
      <div className="brand-group">
        <Link to="/" className="brand" aria-label="Crypto Dash home">
          <span className="brand-mark" aria-hidden="true">
            C
          </span>
          <span>Crypto Dash</span>
        </Link>
        <span className="brand-author">
          by{" "}
          <a
            href="https://www.linkedin.com/in/theprimeshak"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="ThePrimeShak on LinkedIn (opens in a new tab)"
            className="brand-author-link"
          >
            ThePrimeShak
          </a>
        </span>
      </div>

      <nav className="top-nav" aria-label="Primary navigation">
        <Link to="/">Dashboard</Link>
        <a
          className="github-link"
          href="https://github.com/theprimeshak/crypto-dash"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Crypto Dash project on GitHub (opens in a new tab)"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 .7a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2.24c-3.22.7-3.9-1.37-3.9-1.37-.52-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.57-.29-5.27-1.28-5.27-5.68 0-1.26.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.16 1.18a10.9 10.9 0 0 1 5.75 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.23 2.75.12 3.04.73.8 1.18 1.82 1.18 3.08 0 4.42-2.71 5.38-5.29 5.67.42.36.78 1.06.78 2.14v3.18c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .7Z" />
          </svg>
          <span>Project repo</span>
        </a>
      </nav>
    </header>
  );
};

export default Header;
