import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { createOrder, processOrderPayment } from '../../store/slices/orderSlice';
import { clearCart } from '../../store/slices/cartSlice';
import './Checkout.css';

const Checkout = () => {
  const [step, setStep] = useState(1);
  const [shippingAddress, setShippingAddress] = useState({
    firstName: '',
    lastName: '',
    street: '',
    city: '',
    province: '',
    postalCode: '',
    country: 'South Africa',
    phone: ''
  });
  const [paymentMethod, setPaymentMethod] = useState('card');
  
  const { items, total } = useSelector(state => state.cart);
  const { user } = useSelector(state => state.auth);
  const { loading, paymentLoading } = useSelector(state => state.orders);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleAddressSubmit = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    
    if (!user) {
      navigate('/auth');
      return;
    }

    try {
      // Calculate shipping
      const shippingCost = total > 200 ? 0 : 49;
      const finalTotal = total + shippingCost;

      // Create order
      const orderData = {
        userId: user.id,
        items: items.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image,
          retailer: item.retailer,
          retailerName: item.retailerName
        })),
        total: finalTotal,
        subtotal: total,
        shipping: shippingCost,
        shippingAddress,
        paymentMethod,
        status: 'pending',
        paymentStatus: 'pending'
      };

      const orderResult = await dispatch(createOrder(orderData)).unwrap();
      
      // Process payment
      await dispatch(processOrderPayment({
        orderId: orderResult.id,
        amount: finalTotal,
        paymentMethod,
        user: user
      })).unwrap();

      // Clear cart
      dispatch(clearCart());
      
      // Navigate to success page
      navigate('/order/success', { state: { orderId: orderResult.id } });
      
    } catch (error) {
      console.error('Checkout error:', error);
    }
  };

  if (items.length === 0) {
    return (
      <div className="checkout">
        <div className="container">
          <div className="empty-cart">
            <h2>Your cart is empty</h2>
            <p>Add some items to your cart before checking out.</p>
            <button onClick={() => navigate('/products')} className="continue-shopping">
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Calculate shipping and totals
  const shippingCost = total > 200 ? 0 : 49;
  const finalTotal = total + shippingCost;

  return (
    <div className="checkout">
      <div className="container">
        <div className="checkout-header">
          <h1>Checkout</h1>
          <div className="step-indicator">
            <div className={`step ${step >= 1 ? 'active' : ''}`}>
              <span>1</span>
              Shipping
            </div>
            <div className={`step ${step >= 2 ? 'active' : ''}`}>
              <span>2</span>
              Payment
            </div>
            <div className={`step ${step >= 3 ? 'active' : ''}`}>
              <span>3</span>
              Confirmation
            </div>
          </div>
        </div>

        <div className="checkout-content">
          <div className="checkout-form">
            {step === 1 && (
              <form onSubmit={handleAddressSubmit} className="shipping-form">
                <h2>Shipping Address</h2>
                
                <div className="form-row">
                  <div className="form-group">
                    <label>First Name</label>
                    <input
                      type="text"
                      value={shippingAddress.firstName}
                      onChange={(e) => setShippingAddress({
                        ...shippingAddress,
                        firstName: e.target.value
                      })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Last Name</label>
                    <input
                      type="text"
                      value={shippingAddress.lastName}
                      onChange={(e) => setShippingAddress({
                        ...shippingAddress,
                        lastName: e.target.value
                      })}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Street Address</label>
                  <input
                    type="text"
                    value={shippingAddress.street}
                    onChange={(e) => setShippingAddress({
                      ...shippingAddress,
                      street: e.target.value
                    })}
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>City</label>
                    <input
                      type="text"
                      value={shippingAddress.city}
                      onChange={(e) => setShippingAddress({
                        ...shippingAddress,
                        city: e.target.value
                      })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Province</label>
                    <select
                      value={shippingAddress.province}
                      onChange={(e) => setShippingAddress({
                        ...shippingAddress,
                        province: e.target.value
                      })}
                      required
                    >
                      <option value="">Select Province</option>
                      <option value="Gauteng">Gauteng</option>
                      <option value="Western Cape">Western Cape</option>
                      <option value="KwaZulu-Natal">KwaZulu-Natal</option>
                      <option value="Eastern Cape">Eastern Cape</option>
                      <option value="Free State">Free State</option>
                      <option value="Limpopo">Limpopo</option>
                      <option value="Mpumalanga">Mpumalanga</option>
                      <option value="North West">North West</option>
                      <option value="Northern Cape">Northern Cape</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Postal Code</label>
                    <input
                      type="text"
                      value={shippingAddress.postalCode}
                      onChange={(e) => setShippingAddress({
                        ...shippingAddress,
                        postalCode: e.target.value
                      })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Phone</label>
                    <input
                      type="tel"
                      value={shippingAddress.phone}
                      onChange={(e) => setShippingAddress({
                        ...shippingAddress,
                        phone: e.target.value
                      })}
                      required
                    />
                  </div>
                </div>

                <button type="submit" className="continue-button">
                  Continue to Payment
                </button>
              </form>
            )}

            {step === 2 && (
              <form onSubmit={handlePaymentSubmit} className="payment-form">
                <h2>Payment Method</h2>
                
                <div className="payment-methods">
                  <label className="payment-option">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <div className="payment-content">
                      <span className="payment-icon">💳</span>
                      <div>
                        <strong>Credit/Debit Card</strong>
                        <p>Pay securely with your card</p>
                      </div>
                    </div>
                  </label>

                  <label className="payment-option">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="payfast"
                      checked={paymentMethod === 'payfast'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <div className="payment-content">
                      <span className="payment-icon">🔒</span>
                      <div>
                        <strong>PayFast</strong>
                        <p>Secure South African payments</p>
                      </div>
                    </div>
                  </label>

                  <label className="payment-option">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cash"
                      checked={paymentMethod === 'cash'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <div className="payment-content">
                      <span className="payment-icon">💵</span>
                      <div>
                        <strong>Cash on Delivery</strong>
                        <p>Pay when you receive your order</p>
                      </div>
                    </div>
                  </label>
                </div>

                <div className="payment-actions">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="back-button"
                  >
                    Back to Shipping
                  </button>
                  <button 
                    type="submit" 
                    className="pay-now-button"
                    disabled={loading || paymentLoading}
                  >
                    {paymentLoading ? 'Processing Payment...' : `Pay R${finalTotal.toFixed(2)}`}
                  </button>
                </div>
              </form>
            )}
          </div>

          <div className="order-summary">
            <h3>Order Summary</h3>
            <div className="order-items">
              {items.map(item => (
                <div key={item.id} className="order-item">
                  <img src={item.image} alt={item.name} />
                  <div className="item-details">
                    <h4>{item.name}</h4>
                    <p>{item.retailerName}</p>
                    <div className="item-price">
                      R{item.price.toFixed(2)} × {item.quantity}
                    </div>
                  </div>
                  <div className="item-total">
                    R{(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="order-totals">
              <div className="total-row">
                <span>Subtotal</span>
                <span>R{total.toFixed(2)}</span>
              </div>
              <div className="total-row">
                <span>Shipping</span>
                <span>R{shippingCost.toFixed(2)}</span>
              </div>
              {total <= 200 && (
                <div className="shipping-note">
                  <small>Free shipping on orders over R200</small>
                </div>
              )}
              <div className="total-row grand-total">
                <span>Total</span>
                <span>R{finalTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;