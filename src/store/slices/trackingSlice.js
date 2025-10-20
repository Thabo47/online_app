import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Mock tracking service with better data
const trackingService = {
  getOrderTracking: async (orderId) => {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Enhanced mock tracking data
    const trackingStages = {
      'ORD_123456': {
        orderId: 'ORD_123456',
        status: 'delivered',
        estimatedDelivery: '2024-01-17T14:20:00Z',
        currentLocation: {
          lat: -26.2041,
          lng: 28.0473,
          address: '123 Main St, Johannesburg, 2000'
        },
        trackingNumber: 'TRK789012345',
        carrier: 'Fast Delivery SA',
        phone: '+27 11 123 4567',
        timeline: [
          {
            status: 'ordered',
            description: 'Order placed successfully',
            timestamp: '2024-01-15T10:30:00Z',
            location: 'Online Store'
          },
          {
            status: 'confirmed',
            description: 'Order confirmed and payment processed',
            timestamp: '2024-01-15T11:45:00Z',
            location: 'Distribution Center'
          },
          {
            status: 'processing',
            description: 'Preparing your items for shipment',
            timestamp: '2024-01-15T14:20:00Z',
            location: 'Warehouse'
          },
          {
            status: 'shipped',
            description: 'Shipped with Fast Delivery SA',
            timestamp: '2024-01-16T09:15:00Z',
            location: 'Johannesburg Hub'
          },
          {
            status: 'out_for_delivery',
            description: 'Out for delivery in your area',
            timestamp: '2024-01-17T08:30:00Z',
            location: 'Your Area'
          },
          {
            status: 'delivered',
            description: 'Delivered successfully',
            timestamp: '2024-01-17T14:20:00Z',
            location: 'Your Address'
          }
        ]
      },
      'ORD_123457': {
        orderId: 'ORD_123457',
        status: 'out_for_delivery',
        estimatedDelivery: '2024-01-19T16:00:00Z',
        currentLocation: {
          lat: -26.1950,
          lng: 28.0346,
          address: '45 Commissioner St, Johannesburg, 2000'
        },
        trackingNumber: 'TRK789012346',
        carrier: 'Quick Ship ZA',
        phone: '+27 11 234 5678',
        timeline: [
          {
            status: 'ordered',
            description: 'Order placed successfully',
            timestamp: '2024-01-18T09:15:00Z',
            location: 'Online Store'
          },
          {
            status: 'confirmed',
            description: 'Order confirmed and payment processed',
            timestamp: '2024-01-18T10:30:00Z',
            location: 'Distribution Center'
          },
          {
            status: 'processing',
            description: 'Preparing your items for shipment',
            timestamp: '2024-01-18T13:45:00Z',
            location: 'Warehouse'
          },
          {
            status: 'shipped',
            description: 'Shipped with Quick Ship ZA',
            timestamp: '2024-01-19T07:20:00Z',
            location: 'Johannesburg Hub'
          },
          {
            status: 'out_for_delivery',
            description: 'Out for delivery in your area',
            timestamp: '2024-01-19T11:00:00Z',
            location: 'Your Area'
          }
        ]
      }
    };
    
    const tracking = trackingStages[orderId];
    if (!tracking) {
      throw new Error(`Order ${orderId} not found`);
    }
    
    return tracking;
  },
  
  getLiveLocation: async (orderId) => {
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Simulate moving delivery locations
    const locations = {
      'ORD_123457': {
        lat: -26.1950 + (Math.random() - 0.5) * 0.01,
        lng: 28.0346 + (Math.random() - 0.5) * 0.01,
        address: 'Moving through delivery route...',
        timestamp: new Date().toISOString()
      }
    };
    
    return locations[orderId] || null;
  }
};

// Async thunks
export const fetchOrderTracking = createAsyncThunk(
  'tracking/fetchOrderTracking',
  async (orderId, { rejectWithValue }) => {
    try {
      console.log('Fetching tracking for order:', orderId);
      const tracking = await trackingService.getOrderTracking(orderId);
      console.log('Tracking data received:', tracking);
      return tracking;
    } catch (error) {
      console.error('Error fetching tracking:', error);
      return rejectWithValue(error.message);
    }
  }
);

export const fetchLiveLocation = createAsyncThunk(
  'tracking/fetchLiveLocation',
  async (orderId, { rejectWithValue }) => {
    try {
      const location = await trackingService.getLiveLocation(orderId);
      return { orderId, location };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const trackingSlice = createSlice({
  name: 'tracking',
  initialState: {
    currentOrder: null,
    liveLocations: {},
    loading: false,
    error: null,
    liveTracking: false,
    refreshInterval: null
  },
  reducers: {
    clearTracking: (state) => {
      state.currentOrder = null;
      state.error = null;
      state.loading = false;
    },
    startLiveTracking: (state) => {
      state.liveTracking = true;
    },
    stopLiveTracking: (state) => {
      state.liveTracking = false;
    },
    updateDeliveryLocation: (state, action) => {
      const { orderId, location } = action.payload;
      if (state.currentOrder && state.currentOrder.orderId === orderId) {
        state.currentOrder.currentLocation = location;
      }
    },
    setRefreshInterval: (state, action) => {
      state.refreshInterval = action.payload;
    },
    clearRefreshInterval: (state) => {
      if (state.refreshInterval) {
        clearInterval(state.refreshInterval);
        state.refreshInterval = null;
      }
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch order tracking
      .addCase(fetchOrderTracking.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrderTracking.fulfilled, (state, action) => {
        state.loading = false;
        state.currentOrder = action.payload;
        state.error = null;
      })
      .addCase(fetchOrderTracking.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.currentOrder = null;
      })
      // Fetch live location
      .addCase(fetchLiveLocation.fulfilled, (state, action) => {
        const { orderId, location } = action.payload;
        state.liveLocations[orderId] = location;
        
        // Update current order if it matches
        if (state.currentOrder && state.currentOrder.orderId === orderId) {
          state.currentOrder.currentLocation = location;
        }
      });
  }
});

export const { 
  clearTracking, 
  startLiveTracking, 
  stopLiveTracking, 
  updateDeliveryLocation,
  setRefreshInterval,
  clearRefreshInterval
} = trackingSlice.actions;

export default trackingSlice.reducer;