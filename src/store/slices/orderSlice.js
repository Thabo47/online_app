import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { processPayment } from '../../services/payment/payfastService';

// Mock order service
const orderService = {
  createOrder: async (orderData) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return {
      id: `ORD_${Date.now()}`,
      ...orderData,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
  },
  
  getOrders: async (userId) => {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Mock orders data
    return [
      {
        id: 'ORD_123456',
        userId,
        items: [
          {
            id: 'shoprite_1',
            name: 'Fresh Full Cream Milk 2L',
            price: 35.99,
            quantity: 2,
            image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=300&h=300&fit=crop',
            retailer: 'shoprite'
          }
        ],
        total: 71.98,
        status: 'delivered',
        shippingAddress: {
          street: '123 Main St',
          city: 'Johannesburg',
          province: 'Gauteng',
          postalCode: '2000',
          country: 'South Africa'
        },
        paymentMethod: 'card',
        paymentStatus: 'paid',
        createdAt: '2024-01-15T10:30:00Z',
        deliveredAt: '2024-01-17T14:20:00Z'
      },
      {
        id: 'ORD_123457',
        userId,
        items: [
          {
            id: 'picknpay_2',
            name: 'Pure Orange Juice 1L',
            price: 28.99,
            quantity: 1,
            image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=300&h=300&fit=crop',
            retailer: 'picknpay'
          },
          {
            id: 'checkers_2',
            name: 'Potatoes 2kg Bag',
            price: 32.50,
            quantity: 1,
            image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=300&h=300&fit=crop',
            retailer: 'checkers'
          }
        ],
        total: 61.49,
        status: 'processing',
        shippingAddress: {
          street: '123 Main St',
          city: 'Johannesburg',
          province: 'Gauteng',
          postalCode: '2000',
          country: 'South Africa'
        },
        paymentMethod: 'payfast',
        paymentStatus: 'paid',
        createdAt: '2024-01-18T09:15:00Z'
      }
    ];
  }
};

// Async thunks
export const createOrder = createAsyncThunk(
  'orders/createOrder',
  async (orderData, { rejectWithValue }) => {
    try {
      const order = await orderService.createOrder(orderData);
      return order;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const processOrderPayment = createAsyncThunk(
  'orders/processPayment',
  async ({ order, user, paymentMethod }, { rejectWithValue }) => {
    try {
      const paymentResult = await processPayment(order, user, paymentMethod);
      
      // Update order with payment info
      const updatedOrder = {
        ...order,
        paymentStatus: 'paid',
        paymentId: paymentResult.paymentId,
        status: 'confirmed',
        updatedAt: new Date().toISOString()
      };
      
      return updatedOrder;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchUserOrders = createAsyncThunk(
  'orders/fetchUserOrders',
  async (userId, { rejectWithValue }) => {
    try {
      const orders = await orderService.getOrders(userId);
      return orders;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const orderSlice = createSlice({
  name: 'orders',
  initialState: {
    currentOrder: null,
    userOrders: [],
    loading: false,
    error: null,
    paymentLoading: false
  },
  reducers: {
    clearCurrentOrder: (state) => {
      state.currentOrder = null;
    },
    clearOrderError: (state) => {
      state.error = null;
    },
    updateOrderStatus: (state, action) => {
      const { orderId, status } = action.payload;
      const order = state.userOrders.find(order => order.id === orderId);
      if (order) {
        order.status = status;
        order.updatedAt = new Date().toISOString();
      }
    }
  },
  extraReducers: (builder) => {
    builder
      // Create Order
      .addCase(createOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.currentOrder = action.payload;
        state.userOrders.unshift(action.payload);
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Process Payment
      .addCase(processOrderPayment.pending, (state) => {
        state.paymentLoading = true;
        state.error = null;
      })
      .addCase(processOrderPayment.fulfilled, (state, action) => {
        state.paymentLoading = false;
        state.currentOrder = action.payload;
        // Update in user orders
        const index = state.userOrders.findIndex(order => order.id === action.payload.id);
        if (index !== -1) {
          state.userOrders[index] = action.payload;
        }
      })
      .addCase(processOrderPayment.rejected, (state, action) => {
        state.paymentLoading = false;
        state.error = action.payload;
      })
      // Fetch User Orders
      .addCase(fetchUserOrders.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUserOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.userOrders = action.payload;
      })
      .addCase(fetchUserOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { clearCurrentOrder, clearOrderError, updateOrderStatus } = orderSlice.actions;
export default orderSlice.reducer;