import React, { useState, useEffect } from 'react';

import {
  useNavigate,
  Link
} from 'react-router-dom';

import './Header.css';

import banner from '../../assets/logo.png';


const Header = () => {

  const navigate = useNavigate();

  const [loggedInUser, setLoggedInUser] =
    useState(null);

  const [showDropdown, setShowDropdown] =
    useState(false);


  // load user
  useEffect(() => {

    const user = localStorage.getItem(
      'loggedInUser'
    );

    if (user) {

      setLoggedInUser(
        JSON.parse(user)
      );

    }

  }, []);


  // close dropdown outside click
  useEffect(() => {

    const handleClickOutside = (e) => {

      if (e.target.closest('.user-menu')) {

        return;

      }

      setShowDropdown(false);

    };

    document.addEventListener(
      'click',
      handleClickOutside
    );

    return () => {

      document.removeEventListener(
        'click',
        handleClickOutside
      );

    };

  }, []);


  // logout
  const handleLogout = () => {

    localStorage.removeItem(
      'loggedInUser'
    );

    localStorage.removeItem(
      'token'
    );

    setLoggedInUser(null);

    navigate('/login');

  };


  // dropdown toggle
  const toggleDropdown = (e) => {

    e.stopPropagation();

    setShowDropdown(
      !showDropdown
    );

  };


  // safe username
  const userName =

    loggedInUser?.fullName ||
    loggedInUser?.email ||
    "User";


  // avatar letter
  const avatarLetter =

    userName
      .charAt(0)
      .toUpperCase();


  return (

    <header className="header">

      <div className="header-container">

        {/* Logo */}
        <div className="header-logo">

          <Link
            to="/home"
            className="logo-link"
          >

            <img
              src={banner}
              alt="Harmoni Logo"
              className="logo"
            />

          </Link>

        </div>


        {/* Navigation */}
        <nav className="header-nav">

          <Link
            to="/home"
            className="nav-link"
          >
            Home
          </Link>

          <Link
            to="/about"
            className="nav-link"
          >
            About
          </Link>

          <Link
            to="/events"
            className="nav-link"
          >
            Events
          </Link>

          <Link
            to="/gallery"
            className="nav-link"
          >
            Gallery
          </Link>

          <Link
            to="/contact"
            className="nav-link"
          >
            Contact
          </Link>

        </nav>


        {/* User Section */}
        <div className="header-user">

          {loggedInUser ? (

            <div className="user-menu">

              {/* Profile Button */}
              <button
                className="user-profile-btn"
                onClick={toggleDropdown}
                type="button"
              >

                <span className="user-avatar">

                  {avatarLetter}

                </span>

                <span className="user-name">

                  {userName}

                </span>

                <span
                  className={`dropdown-icon ${
                    showDropdown
                      ? 'open'
                      : ''
                  }`}
                >

                  ▼

                </span>

              </button>


              {/* Dropdown */}
              {showDropdown && (

                <div
                  className="user-dropdown"
                  onClick={(e) =>
                    e.stopPropagation()
                  }
                >

                  {/* Header */}
                  <div className="dropdown-header">

                    <div className="dropdown-avatar">

                      {avatarLetter}

                    </div>

                    <div className="dropdown-info">

                      <p className="dropdown-name">

                        {userName}

                      </p>

                      <p className="dropdown-email">

                        {loggedInUser.email}

                      </p>

                    </div>

                  </div>

                  <div className="dropdown-divider"></div>


                  {/* Menu */}
                  <div className="dropdown-content">

                    <button
                      className="dropdown-item"
                      onClick={() =>
                        navigate('/profile')
                      }
                    >

                      👤 My Profile

                    </button>

                    <button
                      className="dropdown-item"
                      onClick={() =>
                        navigate('/settings')
                      }
                    >

                      ⚙️ Settings

                    </button>

                  </div>

                  <div className="dropdown-divider"></div>


                  {/* Logout */}
                  <button
                    className="dropdown-logout"
                    onClick={handleLogout}
                  >

                    🚪 Logout

                  </button>

                </div>

              )}

            </div>

          ) : (

            <div className="auth-links">

              <Link
                to="/login"
                className="auth-link login-link"
              >

                Login

              </Link>

              <Link
                to="/signup"
                className="auth-link signup-link"
              >

                Sign Up

              </Link>

            </div>

          )}

        </div>

      </div>

    </header>

  );

};

export default Header;