import React from 'react';
import './TrackingTimeline.css';

const TrackingTimeline = ({ timeline, currentStatus }) => {
  const getStatusIcon = (status) => {
    switch (status) {
      case 'ordered': return '📝';
      case 'confirmed': return '✅';
      case 'processing': return '🏭';
      case 'shipped': return '🚚';
      case 'out_for_delivery': return '📦';
      case 'delivered': return '🏠';
      default: return '●';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'ordered': return '#3498db';
      case 'confirmed': return '#2ecc71';
      case 'processing': return '#f39c12';
      case 'shipped': return '#9b59b6';
      case 'out_for_delivery': return '#e74c3c';
      case 'delivered': return '#27ae60';
      default: return '#bdc3c7';
    }
  };

  const isCompleted = (status) => {
    const statusOrder = ['ordered', 'confirmed', 'processing', 'shipped', 'out_for_delivery', 'delivered'];
    const currentIndex = statusOrder.indexOf(currentStatus);
    const statusIndex = statusOrder.indexOf(status);
    return statusIndex <= currentIndex;
  };

  const isCurrent = (status) => {
    return status === currentStatus;
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-ZA', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="tracking-timeline">
      <h3>Delivery Timeline</h3>
      <div className="timeline">
        {timeline.map((event, index) => (
          <div 
            key={event.timestamp} 
            className={`timeline-event ${isCompleted(event.status) ? 'completed' : ''} ${isCurrent(event.status) ? 'current' : ''}`}
          >
            <div className="timeline-marker">
              <div 
                className="marker-icon"
                style={{ 
                  backgroundColor: isCompleted(event.status) ? getStatusColor(event.status) : '#ecf0f1',
                  color: isCompleted(event.status) ? 'white' : '#bdc3c7'
                }}
              >
                {getStatusIcon(event.status)}
              </div>
              {index < timeline.length - 1 && (
                <div 
                  className="timeline-connector"
                  style={{ 
                    backgroundColor: isCompleted(timeline[index + 1].status) ? getStatusColor(event.status) : '#ecf0f1'
                  }}
                />
              )}
            </div>
            
            <div className="timeline-content">
              <div className="event-header">
                <h4 className="event-description">{event.description}</h4>
                <span className="event-time">{formatTimestamp(event.timestamp)}</span>
              </div>
              <p className="event-location">{event.location}</p>
              
              {isCurrent(event.status) && (
                <div className="current-status-badge">
                  Current Status
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrackingTimeline;