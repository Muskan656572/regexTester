import React from 'react'
import './Navbar.css'
import { useState } from 'react'
import { Home, Info, Code2, Lightbulb, Moon,Sun, Bookmark } from 'lucide-react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
function Navbar() {

    const [darkMode, setDarkMode] = useState(true);
    const navigate = useNavigate();
    const handleLogout = () => {
      localStorage.removeItem('token');
      localStorage.removeItem('user');

      navigate('/login');
    };
  return (
    <nav className="navbar">

        <Link to="/" className="logo">
          <span className="logo-symbol">/ R /</span>
          <span>Regex <span className="gradient-text">Tester</span></span>
        </Link>

        <div className="nav-links">
            <NavLink to="/home" className="nav-link ">
                <Home size={19} /> Home
            </NavLink>
            <NavLink to="/about" className="nav-link">
                <Info size={19} /> About
            </NavLink>

            <NavLink to="/examples" className="nav-link">
              <Code2 size={20} /> Examples
            </NavLink>

            <NavLink to="/tips" className="nav-link">
              <Lightbulb size={20} /> Tips
            </NavLink>

            <NavLink to="/saved-patterns" className="nav-link saved-pattern-link">
                <Bookmark size={19} /> Saved Patterns
            </NavLink>

            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
        </div>

      
    </nav>
  )
}

export default Navbar
