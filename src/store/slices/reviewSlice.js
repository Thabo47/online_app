import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Mock review service
const reviewService = {
  getProductReviews: async (productId) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Mock reviews data
    const mockReviews = [
      {
        id: 'rev_1',
        productId,
        userId: 'user_1',
        userName: 'Sarah Johnson',
        userAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
        rating: 5,
        title: 'Excellent quality!',
        comment: 'This product exceeded my expectations. The quality is amazing and it arrived quickly.',
        createdAt: '2024-01-10T14:30:00Z',
        verified: true
      },
      {
        id: 'rev_2',
        productId,
        userId: 'user_2',
        userName: 'Mike Chen',
        userAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
        rating: 4,
        title: 'Good value for money',
        comment: 'Solid product at a reasonable price. Would recommend to others.',
        createdAt: '2024-01-08T09:15:00Z',
        verified: true
      },
      {
        id: 'rev_3',
        productId,
        userId: 'user_3',
        userName: 'Emma Davis',
        userAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
        rating: 3,
        title: 'Average product',
        comment: 'It\'s okay for the price, but there are better options available.',
        createdAt: '2024-01-05T16:45:00Z',
        verified: false
      }
    ];
    
    return mockReviews.filter(review => review.productId === productId);
  },
  
  submitReview: async (reviewData) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return {
      id: `rev_${Date.now()}`,
      ...reviewData,
      createdAt: new Date().toISOString(),
      verified: false
    };
  }
};

// Async thunks
export const fetchProductReviews = createAsyncThunk(
  'reviews/fetchProductReviews',
  async (productId, { rejectWithValue }) => {
    try {
      const reviews = await reviewService.getProductReviews(productId);
      return { productId, reviews };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const submitProductReview = createAsyncThunk(
  'reviews/submitReview',
  async (reviewData, { rejectWithValue }) => {
    try {
      const review = await reviewService.submitReview(reviewData);
      return review;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const reviewSlice = createSlice({
  name: 'reviews',
  initialState: {
    productReviews: {},
    loading: false,
    error: null,
    submitLoading: false
  },
  reducers: {
    clearReviewError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch reviews
      .addCase(fetchProductReviews.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProductReviews.fulfilled, (state, action) => {
        state.loading = false;
        state.productReviews[action.payload.productId] = action.payload.reviews;
      })
      .addCase(fetchProductReviews.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Submit review
      .addCase(submitProductReview.pending, (state) => {
        state.submitLoading = true;
        state.error = null;
      })
      .addCase(submitProductReview.fulfilled, (state, action) => {
        state.submitLoading = false;
        const productId = action.payload.productId;
        if (!state.productReviews[productId]) {
          state.productReviews[productId] = [];
        }
        state.productReviews[productId].unshift(action.payload);
      })
      .addCase(submitProductReview.rejected, (state, action) => {
        state.submitLoading = false;
        state.error = action.payload;
      });
  }
});

export const { clearReviewError } = reviewSlice.actions;
export default reviewSlice.reducer;