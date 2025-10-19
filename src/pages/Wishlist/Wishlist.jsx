import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { clearWishlist, moveToCart, removeFromWishlist, clearRecentlyAdded } from '../../store/slices/wishlistSlice';
import { addToCart } from '../../store/slices/cartSlice';
import WishlistButton from '../../components/Wishlist/WishlistButton';
import './Wishlist.css';

const Wishlist = () => {
  const dispatch = useDispatch();
  const { items, recentlyAdded } = useSelector(state => state.wishlist);
  const { user } = useSelector(state => state.auth);

  useEffect(() => {
    // Clear recently added indicator after 3 seconds
    if (recentlyAdded) {
      const timer = setTimeout(() => {
        dispatch(clearRecentlyAdded());
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [recentlyAdded, dispatch]);

  const handleMoveToCart = (product) => {
    dispatch(addToCart({
      ...product,
      quantity: 1
    }));
    dispatch(moveToCart(product.id));
  };

  const handleRemoveItem = (productId) => {
    dispatch(removeFromWishlist(productId));
  };

  const handleClearWishlist = () => {
    if (window.confirm('Are you sure you want to clear your entire wishlist?')) {
      dispatch(clearWishlist());
    }
  };

  const getTotalValue = () => {
    return items.reduce((total, item) => total + item.price, 0);
  };

  if (!user) {
    return (
      <div className="wishlist">
        <div className="container">
          <div className="auth-required">
            <div className="auth-icon">🔒</div>
            <h2>Sign In to Save Items</h2>
            <p>Please sign in to view and manage your wishlist.</p>
            <Link to="/auth" className="sign-in-btn">Sign In</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="wishlist">
      <div className="container">
        <div className="wishlist-header">
          <div className="header-content">
            <h1>My Wishlist</h1>
            <p>Save items you love for later</p>
          </div>
          {items.length > 0 && (
            <div className="wishlist-stats">
              <div className="stat">
                <span className="stat-number">{items.length}</span>
                <span className="stat-label">Items</span>
              </div>
              <div className="stat">
                <span className="stat-number">R{getTotalValue().toFixed(2)}</span>
                <span className="stat-label">Total Value</span>
              </div>
            </div>
          )}
        </div>

        {items.length === 0 ? (
          <div className="empty-wishlist">
            <div className="empty-icon">❤️</div>
            <h2>Your Wishlist is Empty</h2>
            <p>Start saving your favorite items for later! Click the heart icon on any product to add it here.</p>
            <div className="empty-actions">
              <Link to="/products" className="browse-products-btn">
                Browse Products
              </Link>
              <Link to="/" className="continue-shopping-btn">
                Continue Shopping
              </Link>
            </div>
          </div>
        ) : (
          <div className="wishlist-content">
            <div className="wishlist-actions">
              <button 
                onClick={handleClearWishlist}
                className="clear-wishlist-btn"
              >
                Clear All Items
              </button>
            </div>

            <div className="wishlist-grid">
              {items.map(item => (
                <div 
                  key={item.id} 
                  className={`wishlist-item ${recentlyAdded === item.id ? 'recently-added' : ''}`}
                >
                  <div className="item-image">
                    <img src={item.image} alt={item.name} />
                    <div className="item-actions">
                      <WishlistButton product={item} size="small" />
                    </div>
                    {recentlyAdded === item.id && (
                      <div className="recently-added-badge">Just Added!</div>
                    )}
                  </div>

                  <div className="item-content">
                    <div className="item-header">
                      <span className="retailer-badge">{item.retailerName}</span>
                      <h3 className="item-name">
                        <Link to={`/product/${item.id}`}>{item.name}</Link>
                      </h3>
                      <p className="item-brand">{item.brand}</p>
                    </div>

                    <div className="item-details">
                      <div className="item-price">R{item.price.toFixed(2)}</div>
                      {item.originalPrice && item.originalPrice > item.price && (
                        <div className="item-original-price">
                          R{item.originalPrice.toFixed(2)}
                        </div>
                      )}
                      {item.inStock ? (
                        <span className="stock-status in-stock">In Stock</span>
                      ) : (
                        <span className="stock-status out-of-stock">Out of Stock</span>
                      )}
                    </div>

                    <div className="item-actions-bottom">
                      <button 
                        className="move-to-cart-btn"
                        onClick={() => handleMoveToCart(item)}
                        disabled={!item.inStock}
                      >
                        Add to Cart
                      </button>
                      <button 
                        className="remove-item-btn"
                        onClick={() => handleRemoveItem(item.id)}
                      >
                        Remove
                      </button>
                    </div>

                    <div className="item-meta">
                      <span className="added-date">
                        Added {new Date(item.addedAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="wishlist-sidebar">
              <div className="sidebar-card">
                <h3>Wishlist Summary</h3>
                <div className="summary-item">
                  <span>Total Items:</span>
                  <span>{items.length}</span>
                </div>
                <div className="summary-item">
                  <span>Total Value:</span>
                  <span>R{getTotalValue().toFixed(2)}</span>
                </div>
                <div className="summary-actions">
                  <button 
                    className="add-all-to-cart-btn"
                    onClick={() => items.forEach(item => handleMoveToCart(item))}
                    disabled={items.every(item => !item.inStock)}
                  >
                    Add All to Cart
                  </button>
                  <p className="sidebar-note">
                    Only in-stock items will be added to your cart
                  </p>
                </div>
              </div>

              <div className="sidebar-card">
                <h3>Wishlist Tips</h3>
                <ul className="tips-list">
                  <li>💖 Items stay in your wishlist until you remove them</li>
                  <li>🛒 Move items to cart when you're ready to buy</li>
                  <li>🔔 Get notified when wishlist items go on sale</li>
                  <li>📱 Access your wishlist from any device</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;