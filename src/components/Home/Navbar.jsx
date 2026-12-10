import React from 'react'
import './Navbar.css'
import { useState } from 'react'
import { Home, Info, Code2, Lightbulb, Bookmark } from 'lucide-react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
function Navbar() {

   
    const navigate = useNavigate();

    const [showDropdown, setShowDropdown] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [deletePassword, setDeletePassword] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [deleteError, setDeleteError] = useState('');
    const user = JSON.parse(localStorage.getItem('user') || 'null');

    const handleLogout = () => {
      localStorage.removeItem('token');
      localStorage.removeItem('user');

      navigate('/login');
    };

    const handleDeleteAccount = async () => {
      if (!deletePassword.trim()) {
          setDeleteError('Please enter your password.');
          return;
      }

      try {
          setIsDeleting(true);
          setDeleteError('');

          const token = localStorage.getItem('token');

          const response = await fetch(
              `${import.meta.env.VITE_API_URL}/api/auth/delete-account`,
              {
                  method: 'DELETE',
                  headers: {
                      'Content-Type': 'application/json',
                      Authorization: `Bearer ${token}`
                  },
                  body: JSON.stringify({
                      password: deletePassword
                  })
              }
          );

          const data = await response.json();

          if (!response.ok) {
              setDeleteError(data.message || 'Failed to delete account.');
              return;
          }

          localStorage.removeItem('token');
          localStorage.removeItem('user');

          navigate('/login', { replace: true });

      } catch (error) {
          console.error('Delete Account Error:', error);
          setDeleteError('Something went wrong. Please try again.');
      } finally {
          setIsDeleting(false);
      }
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

            {user && (
              <div className="profile-dropdown">
                  <button
                      className="profile-btn"
                      onClick={() => setShowDropdown(!showDropdown)}
                  >
                      {user.name}
                  </button>

                  {showDropdown && (
                      <div className="dropdown-menu">
                          <button onClick={handleLogout}>
                              Logout
                          </button>

                          <button
                              className="delete-account-btn"
                              onClick={() => {
                                  setShowDropdown(false);
                                  setShowDeleteModal(true);
                              }}
                          >
                              Delete Account
                          </button>
                      </div>
                  )}
              </div>
          )}
        </div>

      {showDeleteModal && (
          <div className="delete-modal-overlay">
              <div className="delete-modal">
                  <h2>Delete Account</h2>

                  <p>
                      Are you sure you want to delete your account?
                      This action cannot be undone.
                  </p>

                  <input
                      type="password"
                      placeholder="Enter your password"
                      value={deletePassword}
                      onChange={(e) => setDeletePassword(e.target.value)}
                  />
                  {deleteError && (
                      <p className="delete-error">
                          {deleteError}
                      </p>
                  )}
                  <div className="delete-modal-actions">
                      <button
                          onClick={() => {
                              setShowDeleteModal(false);
                              setDeletePassword('');
                          }}
                      >
                          Cancel
                      </button>

                      <button className="confirm-delete-btn"
                          onClick={handleDeleteAccount}
                          disabled={isDeleting}
                      >
                          {isDeleting ? 'Deleting...' : 'Confirm Delete'}
                      </button>
                  </div>
              </div>
          </div>
      )}
    </nav>
  )
}

export default Navbar
