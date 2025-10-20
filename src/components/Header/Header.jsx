import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logoutUser } from '../../store/slices/authSlice';
import './Header.css';

const Header = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const { user } = useSelector(state => state.auth);
  const cartItems = useSelector(state => state.cart.items);
  const wishlistItems = useSelector(state => state.wishlist.items);
  const dispatch = useDispatch();

  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const wishlistItemCount = wishlistItems.length;

  const handleLogout = () => {
    dispatch(logoutUser());
    setShowDropdown(false);
    setShowMobileMenu(false);
  };

  const closeAllMenus = () => {
    setShowDropdown(false);
    setShowMobileMenu(false);
  };

  return (
    <header className="header">
      <div className="container">
        <Link to="/" className="logo" onClick={closeAllMenus}>
          🛒 MultiRetailer
        </Link>
        
        {/* Mobile Menu Button */}
        <button 
          className="mobile-menu-btn"
          onClick={() => setShowMobileMenu(!showMobileMenu)}
          aria-label="Toggle menu"
        >
          {showMobileMenu ? '✕' : '☰'}
        </button>
        
        <nav className={`nav ${showMobileMenu ? 'active' : ''}`}>
          <Link to="/" onClick={closeAllMenus}>Home</Link>
          <Link to="/products" onClick={closeAllMenus}>Products</Link>
          
          {/* Wishlist Link */}
          <Link 
            to="/wishlist" 
            className="wishlist-link" 
            data-count={wishlistItemCount}
            onClick={closeAllMenus}
          >
            ❤️ Wishlist {wishlistItemCount > 0 && `(${wishlistItemCount})`}
          </Link>
          
          {user ? (
            <div className="user-menu">
              <button 
                className="user-button"
                onClick={() => setShowDropdown(!showDropdown)}
              >
                <img 
                  src={user.avatar} 
                  alt={user.name} 
                  className="user-avatar"
                />
                <span>{user.name}</span>
              </button>
              
              {showDropdown && (
                <div className="dropdown-menu">
                  <Link 
                    to="/profile" 
                    className="dropdown-item"
                    onClick={closeAllMenus}
                  >
                    Profile
                  </Link>
                  <Link 
                    to="/orders" 
                    className="dropdown-item"
                    onClick={closeAllMenus}
                  >
                    My Orders
                  </Link>
                  <Link 
                    to="/wishlist" 
                    className="dropdown-item"
                    onClick={closeAllMenus}
                  >
                    My Wishlist
                  </Link>
                  <button 
                    className="dropdown-item logout"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/auth" className="auth-link" onClick={closeAllMenus}>
              Sign In
            </Link>
          )}
          
          <Link 
            to="/cart" 
            className="cart-link" 
            data-count={cartItemCount}
            onClick={closeAllMenus}
          >
            🛒 Cart ({cartItemCount})
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;