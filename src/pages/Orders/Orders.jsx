import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchUserOrders } from '../../store/slices/orderSlice';
import './Orders.css';

const Orders = () => {
  const dispatch = useDispatch();
  const { user } = useSelector(state => state.auth);
  const { userOrders, loading, error } = useSelector(state => state.orders);

  useEffect(() => {
    if (user) {
      console.log('Fetching orders for user:', user.id);
      dispatch(fetchUserOrders(user.id));
    }
  }, [dispatch, user]);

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
      <div className="orders">
        <div className="container">
          <div className="auth-required">
            <h2>Please Sign In</h2>
            <p>You need to be signed in to view your orders.</p>
            <Link to="/auth" className="sign-in-btn">Sign In</Link>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="orders">
        <div className="container">
          <div className="loading">Loading your orders...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="orders">
        <div className="container">
          <div className="error">Error loading orders: {error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="orders">
      <div className="container">
        <div className="orders-header">
          <h1>My Orders</h1>
          <p>Track and manage your purchases</p>
        </div>

        {userOrders.length === 0 ? (
          <div className="no-orders">
            <div className="no-orders-icon">📦</div>
            <h2>No Orders Yet</h2>
            <p>You haven't placed any orders. Start shopping to see your orders here.</p>
            <Link to="/products" className="start-shopping-btn">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="orders-list">
            {userOrders.map(order => (
              <div key={order.id} className="order-card">
                <div className="order-header">
                  <div className="order-info">
                    <h3>Order #{order.id}</h3>
                    <p className="order-date">
                      Placed on {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                    {order.deliveredAt && (
                      <p className="order-delivered">
                        Delivered on {new Date(order.deliveredAt).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                  <div className="order-status">
                    <span 
                      className="status-badge"
                      style={{ backgroundColor: getStatusColor(order.status) }}
                    >
                      <span className="status-icon">{getStatusIcon(order.status)}</span>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                    <p className="order-total">R{order.total.toFixed(2)}</p>
                  </div>
                </div>

                <div className="order-items-preview">
                  <h4>Items ({order.items.length})</h4>
                  <div className="items-preview-grid">
                    {order.items.slice(0, 3).map(item => (
                      <div key={item.id} className="preview-item">
                        <img src={item.image} alt={item.name} />
                        <span className="item-name">{item.name}</span>
                        <span className="item-quantity">x{item.quantity}</span>
                      </div>
                    ))}
                    {order.items.length > 3 && (
                      <div className="more-items">
                        +{order.items.length - 3} more items
                      </div>
                    )}
                  </div>
                </div>

                <div className="order-actions">
                  <Link 
                    to={`/tracking/${order.id}`} 
                    className="track-package-btn"
                  >
                    📍 Track Package
                  </Link>
                  <button className="reorder-btn">
                    🔄 Reorder
                  </button>
                  <Link to={`/order/${order.id}`} className="view-details-btn">
                    👁️ View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;