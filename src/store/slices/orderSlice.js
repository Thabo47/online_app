import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { addToCart } from './cartSlice';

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
            retailer: 'shoprite',
            retailerName: 'Shoprite',
            category: 'dairy'
          },
          {
            id: 'picknpay_1',
            name: 'Whole Wheat Bread 700g',
            price: 18.50,
            quantity: 1,
            image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=300&h=300&fit=crop',
            retailer: 'picknpay',
            retailerName: 'Pick n Pay',
            category: 'bakery'
          }
        ],
        total: 90.48,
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
            retailer: 'picknpay',
            retailerName: 'Pick n Pay',
            category: 'beverages'
          },
          {
            id: 'checkers_2',
            name: 'Potatoes 2kg Bag',
            price: 32.50,
            quantity: 1,
            image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=300&h=300&fit=crop',
            retailer: 'checkers',
            retailerName: 'Checkers',
            category: 'vegetables'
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
  },
  
  getOrderDetails: async (orderId) => {
    await new Promise(resolve => setTimeout(resolve, 600));
    
    // Mock order details
    const orders = {
      'ORD_123456': {
        id: 'ORD_123456',
        userId: 'user_1',
        items: [
          {
            id: 'shoprite_1',
            name: 'Fresh Full Cream Milk 2L',
            price: 35.99,
            quantity: 2,
            image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=300&h=300&fit=crop',
            retailer: 'shoprite',
            retailerName: 'Shoprite',
            category: 'dairy',
            description: 'Fresh full cream milk, 2L bottle. Perfect for daily consumption.'
          },
          {
            id: 'picknpay_1',
            name: 'Whole Wheat Bread 700g',
            price: 18.50,
            quantity: 1,
            image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=300&h=300&fit=crop',
            retailer: 'picknpay',
            retailerName: 'Pick n Pay',
            category: 'bakery',
            description: 'Fresh whole wheat bread, 700g loaf. High in fiber.'
          }
        ],
        total: 90.48,
        subtotal: 90.48,
        shipping: 0,
        status: 'delivered',
        shippingAddress: {
          firstName: 'John',
          lastName: 'Doe',
          street: '123 Main St',
          city: 'Johannesburg',
          province: 'Gauteng',
          postalCode: '2000',
          country: 'South Africa',
          phone: '+27 11 123 4567'
        },
        billingAddress: {
          firstName: 'John',
          lastName: 'Doe',
          street: '123 Main St',
          city: 'Johannesburg',
          province: 'Gauteng',
          postalCode: '2000',
          country: 'South Africa'
        },
        paymentMethod: 'card',
        paymentStatus: 'paid',
        paymentDetails: {
          cardType: 'Visa',
          lastFour: '4242',
          transactionId: 'txn_789012345'
        },
        createdAt: '2024-01-15T10:30:00Z',
        deliveredAt: '2024-01-17T14:20:00Z',
        trackingNumber: 'TRK789012345'
      }
    };
    
    return orders[orderId] || null;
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
  'orders/processOrderPayment',
  async (paymentData, { rejectWithValue }) => {
    try {
      // Mock payment processing
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Simulate successful payment
      return {
        success: true,
        transactionId: `TXN_${Date.now()}`,
        status: 'paid',
        ...paymentData
      };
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

export const fetchOrderDetails = createAsyncThunk(
  'orders/fetchOrderDetails',
  async (orderId, { rejectWithValue }) => {
    try {
      const order = await orderService.getOrderDetails(orderId);
      return order;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Reorder action (not async since it uses existing cart functionality)
export const reorderItems = (order) => (dispatch) => {
  order.items.forEach(item => {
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
};

const orderSlice = createSlice({
  name: 'orders',
  initialState: {
    currentOrder: null,
    userOrders: [],
    orderDetails: null,
    loading: false,
    error: null,
    reorderLoading: false,
    paymentLoading: false
  },
  reducers: {
    clearCurrentOrder: (state) => {
      state.currentOrder = null;
    },
    clearOrderDetails: (state) => {
      state.orderDetails = null;
    },
    clearOrderError: (state) => {
      state.error = null;
    },
    setReorderLoading: (state, action) => {
      state.reorderLoading = action.payload;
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
        // Update the current order with payment status
        if (state.currentOrder) {
          state.currentOrder.paymentStatus = 'paid';
          state.currentOrder.status = 'processing';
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
      })
      // Fetch Order Details
      .addCase(fetchOrderDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrderDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.orderDetails = action.payload;
      })
      .addCase(fetchOrderDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { 
  clearCurrentOrder, 
  clearOrderDetails, 
  clearOrderError,
  setReorderLoading
} = orderSlice.actions;

export default orderSlice.reducer;