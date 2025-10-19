import { createSlice } from '@reduxjs/toolkit';

// Load wishlist from localStorage
const loadWishlistFromStorage = () => {
  try {
    const wishlist = localStorage.getItem('wishlist');
    return wishlist ? JSON.parse(wishlist) : [];
  } catch (error) {
    console.error('Error loading wishlist from storage:', error);
    return [];
  }
};

// Save wishlist to localStorage
const saveWishlistToStorage = (wishlist) => {
  try {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  } catch (error) {
    console.error('Error saving wishlist to storage:', error);
  }
};

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: {
    items: loadWishlistFromStorage(),
    recentlyAdded: null
  },
  reducers: {
    addToWishlist: (state, action) => {
      const product = action.payload;
      const existingItem = state.items.find(item => item.id === product.id);
      
      if (!existingItem) {
        state.items.push({
          ...product,
          addedAt: new Date().toISOString()
        });
        state.recentlyAdded = product.id;
        saveWishlistToStorage(state.items);
      }
    },
    
    removeFromWishlist: (state, action) => {
      const productId = action.payload;
      state.items = state.items.filter(item => item.id !== productId);
      if (state.recentlyAdded === productId) {
        state.recentlyAdded = null;
      }
      saveWishlistToStorage(state.items);
    },
    
    clearWishlist: (state) => {
      state.items = [];
      state.recentlyAdded = null;
      saveWishlistToStorage(state.items);
    },
    
    moveToCart: (state, action) => {
      const productId = action.payload;
      state.items = state.items.filter(item => item.id !== productId);
      saveWishlistToStorage(state.items);
    },
    
    clearRecentlyAdded: (state) => {
      state.recentlyAdded = null;
    }
  }
});

export const {
  addToWishlist,
  removeFromWishlist,
  clearWishlist,
  moveToCart,
  clearRecentlyAdded
} = wishlistSlice.actions;

export default wishlistSlice.reducer;