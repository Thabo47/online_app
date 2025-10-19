import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addToWishlist, removeFromWishlist } from '../../store/slices/wishlistSlice';
import './WishlistButton.css';

const WishlistButton = ({ product, size = 'medium', showText = false }) => {
  const dispatch = useDispatch();
  const { items, recentlyAdded } = useSelector(state => state.wishlist);
  const [isAnimating, setIsAnimating] = useState(false);
  
  const isInWishlist = items.some(item => item.id === product.id);
  const isRecentlyAdded = recentlyAdded === product.id;

  const handleClick = () => {
    if (isInWishlist) {
      dispatch(removeFromWishlist(product.id));
    } else {
      dispatch(addToWishlist(product));
      setIsAnimating(true);
      setTimeout(() => setIsAnimating(false), 600);
    }
  };

  const getButtonText = () => {
    if (isInWishlist) {
      return showText ? 'Saved' : '';
    }
    return showText ? 'Save for later' : '';
  };

  return (
    <button
      className={`
        wishlist-btn 
        ${size} 
        ${isInWishlist ? 'in-wishlist' : ''}
        ${isAnimating ? 'animating' : ''}
        ${isRecentlyAdded ? 'recently-added' : ''}
      `}
      onClick={handleClick}
      aria-label={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
      title={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
    >
      <span className="heart-icon">
        {isInWishlist ? '❤️' : '🤍'}
      </span>
      {showText && <span className="btn-text">{getButtonText()}</span>}
      
      {isAnimating && (
        <div className="sparkle-effect">
          <span>✨</span>
          <span>✨</span>
          <span>✨</span>
        </div>
      )}
    </button>
  );
};

export default WishlistButton;