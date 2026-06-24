import logo from "../img/logo.png";

function ChevronDown() {
  return (
    <svg
      aria-hidden="true"
      className="nav-chevron"
      viewBox="0 0 16 16"
      fill="none"
    >
      <path
        d="m4.5 6 3.5 3.5L11.5 6"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function BrandMark() {
  return (
    <img
      src={logo}
      alt="Clause Logo"
      className="brand-mark"
    />
  );
}

// rest of your Navbar code...
function Navbar() {
  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation">
        <a className="brand" href="#" aria-label="Clause home">
          <BrandMark />
          <span>Clause</span>
        </a>

        <div className="nav-links">
          <a href="#solutions">
            Solutions
            <ChevronDown />
          </a>
          <a href="#customers">
            Customers
            <ChevronDown />
          </a>
          <a href="#pricing">Pricing</a>
        </div>

        <div className="nav-actions">
          <a className="login-link" href="#login">
            Log In
          </a>
          <a className="start-button" href="#start">
            Start Now
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
