
function Navbar({ darkMode, setDarkMode }) {
  return (
    <nav className="navbar">
      <a href="/" className="logo">
        HoHoSecret <span>✦</span>
      </a>

      <button
        className="theme-button"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "☀️ Светлая тема" : "🌙 Тёмная тема"}
      </button>
    </nav>
  );
}

export default Navbar;
