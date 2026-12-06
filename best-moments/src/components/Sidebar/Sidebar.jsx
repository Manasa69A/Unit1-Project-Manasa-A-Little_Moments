import { NavLink } from 'react-router-dom'
import './Sidebar.css'

function Sidebar() {
  return (
    <aside className="sidebar">
      <nav>
        <NavLink to="/" end>
          <span>⌂</span> Home
        </NavLink>

        <NavLink to="/profile">
          <span>♡</span> Baby Profile
        </NavLink>

        <NavLink to="/gallery">
          <span>▧</span> Gallery
        </NavLink>

        <NavLink to="/add-memory">
          <span>＋</span> Add Memory
        </NavLink>

        <NavLink to="/about">
          <span>ⓘ</span> About
        </NavLink>
      </nav>
    </aside>
  )
}

export default Sidebar