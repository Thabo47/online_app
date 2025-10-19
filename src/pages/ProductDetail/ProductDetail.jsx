import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProductDetails } from '../../store/slices/productSlice';
import { addToCart } from '../../store/slices/cartSlice';
import WishlistButton from '../../components/Wishlist/WishlistButton';
import ReviewSection from '../../components/Reviews/ReviewSection';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  // Extract retailer and product ID from the combined ID
  const [retailer, productId] = id.split('_');
  
  // This would normally fetch product details based on ID
  // For now, using mock data
  const product = useSelector(state => 
    state.products.items.find(p => p.id === id) || 
    state.products.featured.find(p => p.id === id)
  );

  useEffect(() => {
    if (!product && retailer && productId) {
      dispatch(fetchProductDetails({ retailer, productId }));
    }
  }, [dispatch, product, retailer, productId]);

  const handleAddToCart = () => {
    if (product) {
      dispatch(addToCart({
        ...product,
        quantity
      }));
    }
  };

  if (!product) {
    return (
      <div className="product-detail">
        <div className="container">
          <div className="loading">Loading product details...</div>
        </div>
      </div>
    );
  }

  const images = [
    product.image,
    'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&h=500&fit=crop',
    'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500&h=500&fit=crop'
  ];

  return (
    <div className="product-detail">
      <div className="container">
        <div className="product-detail-content">
          {/* Product Images */}
          <div className="product-images">
            <div className="main-image">
              <img src={images[selectedImage]} alt={product.name} />
            </div>
            <div className="image-thumbnails">
              {images.map((image, index) => (
                <button
                  key={index}
                  className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                  onClick={() => setSelectedImage(index)}
                >
                  <img src={image} alt={`${product.name} view ${index + 1}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="product-info">
            <div className="product-header">
              <div className="header-top">
                <span className="retailer-badge">{product.retailerName}</span>
                <WishlistButton product={product} size="medium" showText={true} />
              </div>
              
              <h1>{product.name}</h1>
              <p className="product-brand">{product.brand}</p>
              
              <div className="product-rating">
                <div className="rating-stars">
                  {'★'.repeat(4)}
                  {'☆'.repeat(1)}
                </div>
                <span className="rating-text">4.0 (128 reviews)</span>
              </div>
            </div>

            <div className="product-pricing">
              <div className="price-container">
                <span className="current-price">R{product.price.toFixed(2)}</span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="original-price">R{product.originalPrice.toFixed(2)}</span>
                )}
              </div>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="discount-badge">
                  Save {((product.originalPrice - product.price) / product.originalPrice * 100).toFixed(0)}%
                </span>
              )}
            </div>

            <div className="product-description">
              <h3>Description</h3>
              <p>
                High-quality {product.name.toLowerCase()} from {product.brand}. 
                {product.category && ` Perfect for your ${product.category} needs.`}
                Fresh and carefully sourced to ensure the best quality for our customers.
              </p>
            </div>

            <div className="product-specs">
              <h3>Product Details</h3>
              <div className="specs-grid">
                <div className="spec">
                  <span className="spec-label">Brand</span>
                  <span className="spec-value">{product.brand}</span>
                </div>
                <div className="spec">
                  <span className="spec-label">Category</span>
                  <span className="spec-value">{product.category}</span>
                </div>
                <div className="spec">
                  <span className="spec-label">Retailer</span>
                  <span className="spec-value">{product.retailerName}</span>
                </div>
                <div className="spec">
                  <span className="spec-label">Stock</span>
                  <span className="spec-value in-stock">
                    {product.inStock ? 'In Stock' : 'Out of Stock'}
                  </span>
                </div>
              </div>
            </div>

            <div className="purchase-section">
              <div className="quantity-selector">
                <label htmlFor="quantity">Quantity:</label>
                <div className="quantity-controls">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                  >
                    -
                  </button>
                  <span>{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    disabled={!product.inStock}
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="action-buttons">
                <button 
                  className="add-to-cart-btn"
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                >
                  {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                </button>
                <button className="buy-now-btn" disabled={!product.inStock}>
                  Buy Now
                </button>
              </div>
            </div>

            <div className="delivery-info">
              <div className="delivery-option">
                <span className="icon">🚚</span>
                <div>
                  <strong>Free Delivery</strong>
                  <p>On orders over R200. Delivery in 2-3 business days.</p>
                </div>
              </div>
              <div className="delivery-option">
                <span className="icon">↩️</span>
                <div>
                  <strong>Easy Returns</strong>
                  <p>30-day return policy. No questions asked.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <ReviewSection productId={id} />
      </div>
    </div>
  );
};

export default ProductDetail;