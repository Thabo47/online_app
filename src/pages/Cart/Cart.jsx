import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { removeFromCart, updateQuantity, clearCart } from '../../store/slices/cartSlice';
import './Cart.css';

const Cart = () => {
  const { items, total } = useSelector(state => state.cart);
  const { user } = useSelector(state => state.auth);
  const dispatch = useDispatch();

  const handleQuantityChange = (id, newQuantity) => {
    if (newQuantity < 1) {
      dispatch(removeFromCart(id));
    } else {
      dispatch(updateQuantity({ id, quantity: newQuantity }));
    }
  };

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
  };

  const shippingCost = total > 200 ? 0 : 49;
  const finalTotal = total + shippingCost;

  if (items.length === 0) {
    return (
      <div className="cart">
        <div className="container">
          <div className="empty-cart">
            <h2>Your Cart is Empty</h2>
            <p>Looks like you haven't added any items to your cart yet.</p>
            <Link to="/products" className="continue-shopping">
              Start Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart">
      <div className="container">
        <div className="cart-header">
          <h1>Shopping Cart</h1>
          <span className="item-count">{items.length} items</span>
        </div>

        <div className="cart-content">
          <div className="cart-items">
            {items.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="item-image" />
                
                <div className="item-details">
                  <h3 className="item-name">{item.name}</h3>
                  <p className="item-retailer">{item.retailerName}</p>
                  <p className="item-price">R{item.price.toFixed(2)} each</p>
                </div>

                <div className="quantity-controls">
                  <button 
                    onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                    className="quantity-btn"
                  >
                    -
                  </button>
                  <span className="quantity">{item.quantity}</span>
                  <button 
                    onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                    className="quantity-btn"
                  >
                    +
                  </button>
                </div>

                <div className="item-total">
                  R{(item.price * item.quantity).toFixed(2)}
                </div>

                <button 
                  className="remove-btn"
                  onClick={() => handleRemove(item.id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Order Summary</h3>
            
            <div className="summary-row">
              <span>Subtotal</span>
              <span>R{total.toFixed(2)}</span>
            </div>
            
            <div className="summary-row">
              <span>Shipping</span>
              <span>{shippingCost === 0 ? 'FREE' : `R${shippingCost.toFixed(2)}`}</span>
            </div>
            
            {total <= 200 && (
              <div className="shipping-note">
                <small>Add R{(200 - total).toFixed(2)} more for free shipping!</small>
              </div>
            )}
            
            <div className="summary-row total">
              <span>Total</span>
              <span>R{finalTotal.toFixed(2)}</span>
            </div>

            <div className="cart-actions">
              <Link 
                to={user ? "/checkout" : "/auth"} 
                className="checkout-btn"
              >
                Proceed to Checkout
              </Link>
              
              <button 
                className="clear-cart-btn"
                onClick={() => dispatch(clearCart())}
              >
                Clear Cart
              </button>
              
              <Link to="/products" className="continue-shopping-btn">
                Continue Shopping
              </Link>
            </div>

            {!user && (
              <div className="login-prompt">
                <p>Already have an account? <Link to="/auth">Sign in</Link> for faster checkout.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;