import React, { useEffect, useRef } from 'react';
import './OrderMap.css';

// Mock Google Maps implementation (in real app, you'd use Google Maps API)
const OrderMap = ({ 
  currentLocation, 
  destination, 
  stops = [],
  height = '400px',
  zoom = 12 
}) => {
  const mapRef = useRef(null);

  useEffect(() => {
    // In a real implementation, this would initialize Google Maps
    // For now, we'll create a mock map visualization
    initializeMockMap();
  }, [currentLocation, destination, stops]);

  const initializeMockMap = () => {
    if (mapRef.current) {
      // Clear previous content
      mapRef.current.innerHTML = '';
      
      // Create mock map visualization
      const mapContent = document.createElement('div');
      mapContent.className = 'mock-map';
      
      // Add current location marker
      if (currentLocation) {
        const currentMarker = document.createElement('div');
        currentMarker.className = 'map-marker current-location';
        currentMarker.innerHTML = '🚚';
        currentMarker.title = `Current Location: ${currentLocation.address}`;
        mapContent.appendChild(currentMarker);
      }
      
      // Add destination marker
      if (destination) {
        const destMarker = document.createElement('div');
        destMarker.className = 'map-marker destination';
        destMarker.innerHTML = '🏠';
        destMarker.title = `Delivery Address: ${destination.address}`;
        mapContent.appendChild(destMarker);
      }
      
      // Add route line
      const routeLine = document.createElement('div');
      routeLine.className = 'route-line';
      mapContent.appendChild(routeLine);
      
      // Add estimated time
      const eta = document.createElement('div');
      eta.className = 'eta-display';
      eta.textContent = 'ETA: 15-30 min';
      mapContent.appendChild(eta);
      
      mapRef.current.appendChild(mapContent);
    }
  };

  const getMapCenter = () => {
    if (currentLocation && destination) {
      return {
        lat: (currentLocation.lat + destination.lat) / 2,
        lng: (currentLocation.lng + destination.lng) / 2
      };
    }
    return currentLocation || destination || { lat: -26.2041, lng: 28.0473 };
  };

  return (
    <div className="order-map-container">
      <div 
        ref={mapRef}
        className="order-map"
        style={{ height }}
      >
        <div className="map-loading">Loading map...</div>
      </div>
      
      <div className="map-legend">
        <div className="legend-item">
          <span className="legend-marker current">🚚</span>
          <span>Delivery Vehicle</span>
        </div>
        <div className="legend-item">
          <span className="legend-marker destination">🏠</span>
          <span>Delivery Address</span>
        </div>
        <div className="legend-item">
          <span className="legend-marker route">⎯</span>
          <span>Delivery Route</span>
        </div>
      </div>
    </div>
  );
};

export default OrderMap;