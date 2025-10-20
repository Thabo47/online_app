import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchOrderDetails, reorderItems, setReorderLoading } from '../../store/slices/orderSlice';
import { addToCart } from '../../store/slices/cartSlice';
import './OrderDetails.css';

const OrderDetails = () => {
  const { orderId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { orderDetails, loading, error, reorderLoading } = useSelector(state => state.orders);
  const { user } = useSelector(state => state.auth);
  const [showReorderSuccess, setShowReorderSuccess] = useState(false);

  useEffect(() => {
    if (orderId) {
      dispatch(fetchOrderDetails(orderId));
    }
  }, [dispatch, orderId]);

  const handleReorder = async () => {
    if (orderDetails) {
      dispatch(setReorderLoading(true));
      
      // Add all items to cart
      orderDetails.items.forEach(item => {
        dispatch(addToCart({
          id: item.id,
          name: item.name,
          price: item.price,
          image: item.image,
          retailer: item.retailer,
          retailerName: item.retailerName,
          quantity: item.quantity
        }));
      });
      
      // Show success message
      dispatch(setReorderLoading(false));
      setShowReorderSuccess(true);
      
      // Hide success message after 3 seconds
      setTimeout(() => {
        setShowReorderSuccess(false);
      }, 3000);
    }
  };

  const handleReorderAndCheckout = () => {
    handleReorder();
    setTimeout(() => {
      navigate('/cart');
    }, 1000);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-ZA', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered': return '#27ae60';
      case 'shipped': return '#3498db';
      case 'processing': return '#f39c12';
      case 'pending': return '#95a5a6';
      case 'cancelled': return '#e74c3c';
      default: return '#95a5a6';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'delivered': return '✅';
      case 'shipped': return '🚚';
      case 'processing': return '🏭';
      case 'pending': return '⏳';
      case 'cancelled': return '❌';
      default: return '●';
    }
  };

  if (!user) {
    return (
      <div className="order-details">
        <div className="container">
          <div className="auth-required">
            <div className="auth-icon">🔒</div>
            <h2>Sign In Required</h2>
            <p>Please sign in to view order details.</p>
            <Link to="/auth" className="sign-in-btn">Sign In</Link>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="order-details">
        <div className="container">
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <h2>Loading Order Details...</h2>
            <p>Fetching information for order #{orderId}</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !orderDetails) {
    return (
      <div className="order-details">
        <div className="container">
          <div className="error-state">
            <div className="error-icon">❌</div>
            <h2>Order Not Found</h2>
            <p>{error || `Unable to find order #${orderId}.`}</p>
            <Link to="/orders" className="back-to-orders-btn">
              Back to Orders
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="order-details">
      <div className="container">
        {/* Header */}
        <div className="order-header">
          <div className="header-content">
            <Link to="/orders" className="back-link">← Back to Orders</Link>
            <h1>Order Details</h1>
            <p className="order-number">Order #{orderDetails.id}</p>
          </div>
          
          <div className="order-status-section">
            <div 
              className="status-badge"
              style={{ backgroundColor: getStatusColor(orderDetails.status) }}
            >
              <span className="status-icon">{getStatusIcon(orderDetails.status)}</span>
              <span className="status-text">
                {orderDetails.status.charAt(0).toUpperCase() + orderDetails.status.slice(1)}
              </span>
            </div>
            
            <p className="order-date">Placed on {formatDate(orderDetails.createdAt)}</p>
            
            {orderDetails.deliveredAt && (
              <p className="delivery-date">
                Delivered on {formatDate(orderDetails.deliveredAt)}
              </p>
            )}
          </div>
        </div>

        {/* Success Message */}
        {showReorderSuccess && (
          <div className="success-message">
            <span className="success-icon">✅</span>
            All items added to cart successfully!
          </div>
        )}

        <div className="order-content">
          {/* Order Items */}
          <div className="order-items-section">
            <h2>Order Items ({orderDetails.items.length})</h2>
            <div className="items-list">
              {orderDetails.items.map(item => (
                <div key={item.id} className="order-item-detail">
                  <img src={item.image} alt={item.name} className="item-image" />
                  
                  <div className="item-info">
                    <h3 className="item-name">{item.name}</h3>
                    <p className="item-retailer">{item.retailerName}</p>
                    {item.description && (
                      <p className="item-description">{item.description}</p>
                    )}
                    <div className="item-meta">
                      <span className="item-price">R{item.price.toFixed(2)} each</span>
                      <span className="item-quantity">Quantity: {item.quantity}</span>
                    </div>
                  </div>
                  
                  <div className="item-total">
                    R{(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="order-summary-section">
            <div className="summary-card">
              <h3>Order Summary</h3>
              
              <div className="summary-row">
                <span>Subtotal</span>
                <span>R{orderDetails.subtotal.toFixed(2)}</span>
              </div>
              
              <div className="summary-row">
                <span>Shipping</span>
                <span>{orderDetails.shipping === 0 ? 'FREE' : `R${orderDetails.shipping.toFixed(2)}`}</span>
              </div>
              
              <div className="summary-row total">
                <span>Total</span>
                <span>R{orderDetails.total.toFixed(2)}</span>
              </div>
            </div>

            {/* Shipping Address */}
            <div className="address-card">
              <h3>Shipping Address</h3>
              <div className="address-details">
                <p><strong>{orderDetails.shippingAddress.firstName} {orderDetails.shippingAddress.lastName}</strong></p>
                <p>{orderDetails.shippingAddress.street}</p>
                <p>{orderDetails.shippingAddress.city}, {orderDetails.shippingAddress.province}</p>
                <p>{orderDetails.shippingAddress.postalCode}</p>
                <p>{orderDetails.shippingAddress.country}</p>
                <p className="phone">📞 {orderDetails.shippingAddress.phone}</p>
              </div>
            </div>

            {/* Payment Information */}
            <div className="payment-card">
              <h3>Payment Information</h3>
              <div className="payment-details">
                <p><strong>Payment Method:</strong> {orderDetails.paymentMethod}</p>
                <p><strong>Status:</strong> 
                  <span className={`payment-status ${orderDetails.paymentStatus}`}>
                    {orderDetails.paymentStatus}
                  </span>
                </p>
                {orderDetails.paymentDetails && (
                  <>
                    <p><strong>Card:</strong> {orderDetails.paymentDetails.cardType} •••• {orderDetails.paymentDetails.lastFour}</p>
                    <p><strong>Transaction ID:</strong> {orderDetails.paymentDetails.transactionId}</p>
                  </>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="action-buttons">
              <button 
                onClick={handleReorder}
                disabled={reorderLoading}
                className="reorder-btn"
              >
                {reorderLoading ? 'Adding to Cart...' : '🔄 Add to Cart'}
              </button>
              
              <button 
                onClick={handleReorderAndCheckout}
                disabled={reorderLoading}
                className="reorder-checkout-btn"
              >
                {reorderLoading ? 'Adding...' : '🛒 Add & Checkout'}
              </button>
              
              <Link 
                to={`/tracking/${orderDetails.id}`}
                className="track-order-btn"
              >
                📍 Track Order
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;