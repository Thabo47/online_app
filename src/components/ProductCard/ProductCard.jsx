import React from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../store/slices/cartSlice';
import WishlistButton from '../Wishlist/WishlistButton';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      retailer: product.retailer,
      retailerName: product.retailerName,
      quantity: 1
    }));
  };

  const calculateDiscount = () => {
    if (product.originalPrice && product.originalPrice > product.price) {
      const discount = ((product.originalPrice - product.price) / product.originalPrice) * 100;
      return Math.round(discount);
    }
    return 0;
  };

  const discount = calculateDiscount();

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
        
        {/* Wishlist Button */}
        <WishlistButton product={product} size="small" />
        
        <span className="retailer-badge">{product.retailerName}</span>
        
        {!product.inStock && (
          <span className="stock-badge">Out of Stock</span>
        )}
        
        {product.special && product.inStock && (
          <span className="special-badge">{product.special}</span>
        )}
      </div>
      
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-brand">{product.brand}</p>
        
        <span className="product-category">{product.category}</span>
        
        <div className="price-container">
          <div className="product-price">R{product.price.toFixed(2)}</div>
          
          {product.originalPrice && product.originalPrice > product.price && (
            <>
              <div className="product-original-price">R{product.originalPrice.toFixed(2)}</div>
              {discount > 0 && (
                <span className="discount-badge">-{discount}%</span>
              )}
            </>
          )}
        </div>

        {product.inStock ? (
          <button 
            className="add-to-cart-btn"
            onClick={handleAddToCart}
          >
            <span>Add to Cart</span>
          </button>
        ) : (
          <div className="out-of-stock">
            Out of Stock
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;