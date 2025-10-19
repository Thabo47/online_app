import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logoutUser } from '../../store/slices/authSlice';
import './Header.css';

const Header = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const { user } = useSelector(state => state.auth);
  const cartItems = useSelector(state => state.cart.items);
  const wishlistItems = useSelector(state => state.wishlist.items);
  const dispatch = useDispatch();

  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const wishlistItemCount = wishlistItems.length;

  const handleLogout = () => {
    dispatch(logoutUser());
    setShowDropdown(false);
  };

  return (
    <header className="header">
      <div className="container">
        <Link to="/" className="logo">
          🛒 MultiRetailer
        </Link>
        
        <nav className="nav">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          
          {/* Wishlist Link */}
          <Link to="/wishlist" className="wishlist-link" data-count={wishlistItemCount}>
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
                    onClick={() => setShowDropdown(false)}
                  >
                    Profile
                  </Link>
                  <Link 
                    to="/orders" 
                    className="dropdown-item"
                    onClick={() => setShowDropdown(false)}
                  >
                    My Orders
                  </Link>
                  <Link 
                    to="/wishlist" 
                    className="dropdown-item"
                    onClick={() => setShowDropdown(false)}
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
            <Link to="/auth" className="auth-link">Sign In</Link>
          )}
          
          <Link to="/cart" className="cart-link" data-count={cartItemCount}>
            🛒 Cart ({cartItemCount})
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;