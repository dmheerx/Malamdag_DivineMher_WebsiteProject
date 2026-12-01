import { FaUtensils, FaSun, FaMoon } from 'react-icons/fa';

function Navbar({ isLightMode, toggleTheme }) {
  return (
    <nav className="navbar">
      <a href="#home" className="logo">
        <FaUtensils />
        <span>
          Lasa sa Leyte
        </span>
      </a>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#food">Discover</a>
        <a href="#favorites">Favorites</a>
        <a href="#about">About</a>

        <button
          onClick={toggleTheme}
          className="theme-toggle"
          aria-label="Toggle theme"
        >
          {isLightMode ? <FaMoon /> : <FaSun />}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;