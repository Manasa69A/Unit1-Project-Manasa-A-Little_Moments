import { NavLink } from 'react-router-dom'
import './Sidebar.css'

// Receives menu status and close function from App.jsx
function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {/* Dark background shown when mobile menu is open */}
      {isOpen && (
        <button
          type="button"
          className="sidebar-backdrop"
          onClick={onClose}
          aria-label="Close navigation menu"
        />
      )}

      {/* Adds sidebar-open class when the menu is opened */}
      <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>

        <nav>

          {/* Each link navigates to a page and closes the mobile menu */}
          <NavLink to="/" end onClick={onClose}>
            <span>⌂</span> Home
          </NavLink>

          <NavLink to="/profile" onClick={onClose}>
            <span>♡</span> Baby Profile
          </NavLink>

          <NavLink to="/gallery" onClick={onClose}>
            <span>▧</span> Gallery
          </NavLink>

          <NavLink to="/add-memory" onClick={onClose}>
            <span>＋</span> Add Memory
          </NavLink>

          <NavLink to="/about" onClick={onClose}>
            <span>ⓘ</span> About
          </NavLink>

        </nav>

      </aside>
    </>
  )
}

export default Sidebar