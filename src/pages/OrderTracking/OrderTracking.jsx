import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { 
  fetchOrderTracking, 
  fetchLiveLocation, 
  startLiveTracking, 
  stopLiveTracking,
  clearRefreshInterval 
} from '../../store/slices/trackingSlice';
import OrderMap from '../../components/Tracking/OrderMap';
import TrackingTimeline from '../../components/Tracking/TrackingTimeline';
import './OrderTracking.css';

const OrderTracking = () => {
  const { orderId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentOrder, loading, error, liveTracking } = useSelector(state => state.tracking);
  const { user } = useSelector(state => state.auth);
  const [refreshInterval, setRefreshInterval] = useState(null);

  useEffect(() => {
    if (orderId) {
      console.log('Loading tracking for order:', orderId);
      dispatch(fetchOrderTracking(orderId));
    }

    // Cleanup on unmount
    return () => {
      if (refreshInterval) {
        clearInterval(refreshInterval);
      }
      dispatch(stopLiveTracking());
      dispatch(clearRefreshInterval());
    };
  }, [dispatch, orderId]);

  useEffect(() => {
    // Set up live tracking if order is out for delivery
    if (currentOrder && currentOrder.status === 'out_for_delivery' && !liveTracking) {
      console.log('Starting live tracking for order:', currentOrder.orderId);
      dispatch(startLiveTracking());
      
      // Start live location updates
      const interval = setInterval(() => {
        dispatch(fetchLiveLocation(currentOrder.orderId));
      }, 10000); // Update every 10 seconds
      
      setRefreshInterval(interval);
      
      // Initial location fetch
      dispatch(fetchLiveLocation(currentOrder.orderId));
    }

    // Cleanup live tracking when order is delivered or component unmounts
    return () => {
      if (refreshInterval) {
        clearInterval(refreshInterval);
        setRefreshInterval(null);
      }
    };
  }, [currentOrder, liveTracking, dispatch]);

  const handleRetry = () => {
    if (orderId) {
      dispatch(fetchOrderTracking(orderId));
    }
  };

  const getStatusDisplay = (status) => {
    const statusMap = {
      'ordered': { text: 'Order Placed', color: '#3498db', icon: '📝' },
      'confirmed': { text: 'Confirmed', color: '#2ecc71', icon: '✅' },
      'processing': { text: 'Processing', color: '#f39c12', icon: '🏭' },
      'shipped': { text: 'Shipped', color: '#9b59b6', icon: '🚚' },
      'out_for_delivery': { text: 'Out for Delivery', color: '#e74c3c', icon: '📦' },
      'delivered': { text: 'Delivered', color: '#27ae60', icon: '🏠' }
    };

    return statusMap[status] || { text: status, color: '#bdc3c7', icon: '●' };
  };

  const getEstimatedDelivery = () => {
    if (!currentOrder?.estimatedDelivery) return null;
    
    const deliveryDate = new Date(currentOrder.estimatedDelivery);
    const now = new Date();
    const diffTime = deliveryDate - now;
    const diffHours = Math.ceil(diffTime / (1000 * 60 * 60));
    
    if (diffHours <= 0) {
      return 'Today';
    } else if (diffHours <= 24) {
      return 'Tomorrow';
    } else {
      const diffDays = Math.ceil(diffHours / 24);
      return `In ${diffDays} days`;
    }
  };

  // Redirect if not authenticated
  if (!user) {
    return (
      <div className="order-tracking">
        <div className="container">
          <div className="auth-required">
            <div className="auth-icon">🔒</div>
            <h2>Sign In Required</h2>
            <p>Please sign in to track your orders.</p>
            <Link to="/auth" className="sign-in-btn">Sign In</Link>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="order-tracking">
        <div className="container">
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <h2>Loading Order Tracking...</h2>
            <p>Getting the latest delivery information for order #{orderId}</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !currentOrder) {
    return (
      <div className="order-tracking">
        <div className="container">
          <div className="error-state">
            <div className="error-icon">❌</div>
            <h2>Unable to Load Tracking</h2>
            <p>{error || `Order tracking information not available for order #${orderId}.`}</p>
            <div className="error-actions">
              <button onClick={handleRetry} className="retry-btn">
                Try Again
              </button>
              <Link to="/orders" className="back-to-orders-btn">
                Back to Orders
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const statusInfo = getStatusDisplay(currentOrder.status);
  const estimatedDelivery = getEstimatedDelivery();

  return (
    <div className="order-tracking">
      <div className="container">
        <div className="tracking-header">
          <div className="header-content">
            <Link to="/orders" className="back-link">← Back to Orders</Link>
            <h1>Order Tracking</h1>
            <p className="order-number">Order #{currentOrder.orderId}</p>
          </div>
          
          <div className="status-overview">
            <div 
              className="status-badge"
              style={{ backgroundColor: statusInfo.color }}
            >
              <span className="status-icon">{statusInfo.icon}</span>
              <span className="status-text">{statusInfo.text}</span>
            </div>
            
            {estimatedDelivery && (
              <div className="delivery-estimate">
                <span className="estimate-label">Estimated Delivery:</span>
                <span className="estimate-value">{estimatedDelivery}</span>
              </div>
            )}
          </div>
        </div>

        <div className="tracking-content">
          {/* Delivery Map */}
          <div className="tracking-section">
            <h2>Delivery Location</h2>
            <OrderMap 
              currentLocation={currentOrder.currentLocation}
              destination={{
                lat: -26.2041,
                lng: 28.0473,
                address: '123 Main St, Johannesburg, 2000'
              }}
              height="300px"
            />
            
            {liveTracking && (
              <div className="live-tracking-indicator">
                <span className="live-dot"></span>
                Live Tracking Active - Updating every 10 seconds
              </div>
            )}
          </div>

          {/* Tracking Information */}
          <div className="tracking-details">
            <div className="detail-card">
              <h3>Delivery Information</h3>
              <div className="detail-grid">
                <div className="detail-item">
                  <span className="detail-label">Tracking Number:</span>
                  <span className="detail-value">{currentOrder.trackingNumber}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Carrier:</span>
                  <span className="detail-value">{currentOrder.carrier}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Contact:</span>
                  <span className="detail-value">{currentOrder.phone}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Current Location:</span>
                  <span className="detail-value">{currentOrder.currentLocation?.address}</span>
                </div>
              </div>
            </div>

            {/* Tracking Timeline */}
            <TrackingTimeline 
              timeline={currentOrder.timeline}
              currentStatus={currentOrder.status}
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="tracking-actions">
          <button className="contact-driver-btn">
            📞 Contact Driver
          </button>
          <button className="update-delivery-btn">
            ✏️ Update Delivery Instructions
          </button>
          <button className="share-tracking-btn">
            🔗 Share Tracking
          </button>
        </div>

        {/* Help Section */}
        <div className="help-section">
          <h3>Need Help with Your Delivery?</h3>
          <div className="help-options">
            <div className="help-option">
              <span className="help-icon">📞</span>
              <div>
                <strong>Call Support</strong>
                <p>+27 11 123 4567</p>
              </div>
            </div>
            <div className="help-option">
              <span className="help-icon">💬</span>
              <div>
                <strong>Live Chat</strong>
                <p>Available 24/7</p>
              </div>
            </div>
            <div className="help-option">
              <span className="help-icon">📧</span>
              <div>
                <strong>Email Support</strong>
                <p>support@multiretailer.co.za</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderTracking;