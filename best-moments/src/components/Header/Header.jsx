import './Header.css'

// Receives onMenuClick from App.jsx
function Header({ onMenuClick }) {
  return (
    <header className="app-header">

      {/* Hamburger button for mobile navigation */}
      <button
        type="button"
        className="menu-toggle"
        onClick={onMenuClick}
        aria-label="Open navigation menu"
      >
        ☰
      </button>

      {/* Application title and subtitle */}
      <div>
        <h1>Little Moments<div className="header-heart">♡</div></h1>
        <p>Every little moment becomes a beautiful memory.</p>
      </div>

    </header>
  )
}

export default Header