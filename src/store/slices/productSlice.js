import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import retailerAPI from '../../services/retailers/retailerAPI';

// Async thunk for fetching products
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (searchParams, { rejectWithValue }) => {
    try {
      const products = await retailerAPI.getAllProducts(searchParams);
      return products;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchProductDetails = createAsyncThunk(
  'products/fetchProductDetails',
  async ({ retailer, productId }, { rejectWithValue }) => {
    try {
      const product = await retailerAPI.getProductDetails(retailer, productId);
      return { ...product, retailer, id: `${retailer}_${productId}` };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const productSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    featured: [],
    loading: false,
    error: null,
    searchQuery: '',
    filters: {
      category: '',
      retailer: '',
      priceRange: { min: 0, max: 1000 }
    }
  },
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearFilters: (state) => {
      state.filters = {
        category: '',
        retailer: '',
        priceRange: { min: 0, max: 1000 }
      };
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchProductDetails.fulfilled, (state, action) => {
        // Update product in list or add to featured
        const index = state.items.findIndex(item => item.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      });
  }
});

export const { setSearchQuery, setFilters, clearFilters } = productSlice.actions;
export default productSlice.reducer;