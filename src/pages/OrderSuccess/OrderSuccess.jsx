import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import './OrderSuccess.css';

const OrderSuccess = () => {
  const location = useLocation();
  const { currentOrder } = useSelector(state => state.orders);
  const orderId = location.state?.orderId || currentOrder?.id;

  return (
    <div className="order-success">
      <div className="container">
        <div className="success-card">
          <div className="success-icon">🎉</div>
          <h1>Order Confirmed!</h1>
          <p className="success-message">
            Thank you for your purchase. Your order has been confirmed and is being processed.
          </p>
          
          {orderId && (
            <div className="order-details">
              <h3>Order Details</h3>
              <div className="detail-row">
                <span>Order Number:</span>
                <strong>{orderId}</strong>
              </div>
              <div className="detail-row">
                <span>Status:</span>
                <span className="status confirmed">Confirmed</span>
              </div>
              <div className="detail-row">
                <span>Estimated Delivery:</span>
                <span>2-3 business days</span>
              </div>
            </div>
          )}

          <div className="success-actions">
            <Link to="/products" className="continue-shopping">
              Continue Shopping
            </Link>
            <Link to="/orders" className="view-orders">
              View My Orders
            </Link>
          </div>

          <div className="support-info">
            <p>
              Need help? <Link to="/contact">Contact our support team</Link> or 
              call us at <strong>0861 123 456</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;