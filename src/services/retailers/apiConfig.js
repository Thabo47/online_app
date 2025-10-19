// API configuration for different retailers
export const RETAILER_CONFIGS = {
  shoprite: {
    name: 'Shoprite',
    baseURL: process.env.REACT_APP_SHOPRITE_BASE_URL || 'https://api.shoprite.com/v1',
    apiKey: process.env.REACT_APP_SHOPRITE_API_KEY,
    endpoints: {
      products: '/products/search',
      categories: '/categories',
      productDetail: '/products'
    }
  },
  picknpay: {
    name: 'Pick n Pay',
    baseURL: process.env.REACT_APP_PICKNPAY_BASE_URL || 'https://api.picknpay.co.za/v1',
    apiKey: process.env.REACT_APP_PICKNPAY_API_KEY,
    endpoints: {
      products: '/products',
      categories: '/departments',
      productDetail: '/items'
    }
  },
  checkers: {
    name: 'Checkers',
    baseURL: process.env.REACT_APP_CHECKERS_BASE_URL || 'https://api.checkers.co.za/v1',
    apiKey: process.env.REACT_APP_CHECKERS_API_KEY,
    endpoints: {
      products: '/products',
      categories: '/categories',
      productDetail: '/products'
    }
  }
};

// Fallback mock data for development
export const MOCK_PRODUCTS = [
  {
    id: 'shoprite_1',
    name: 'Fresh Full Cream Milk 2L',
    price: 35.99,
    originalPrice: 39.99,
    image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=300&h=300&fit=crop',
    brand: 'Shoprite Brand',
    retailer: 'shoprite',
    retailerName: 'Shoprite',
    category: 'dairy',
    inStock: true,
    special: 'On Sale'
  },
  {
    id: 'picknpay_1',
    name: 'Whole Wheat Bread 700g',
    price: 18.50,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=300&h=300&fit=crop',
    brand: 'Pick n Pay',
    retailer: 'picknpay',
    retailerName: 'Pick n Pay',
    category: 'bakery',
    inStock: true
  },
  {
    id: 'checkers_1',
    name: 'Fresh Red Apples 1kg',
    price: 25.75,
    image: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=300&h=300&fit=crop',
    brand: 'Checkers',
    retailer: 'checkers',
    retailerName: 'Checkers',
    category: 'fruits',
    inStock: true
  },
  {
    id: 'shoprite_2',
    name: 'Chicken Breast Fillets 500g',
    price: 65.99,
    image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=300&h=300&fit=crop',
    brand: 'Shoprite Brand',
    retailer: 'shoprite',
    retailerName: 'Shoprite',
    category: 'meat',
    inStock: true
  },
  {
    id: 'picknpay_2',
    name: 'Pure Orange Juice 1L',
    price: 28.99,
    originalPrice: 32.99,
    image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=300&h=300&fit=crop',
    brand: 'Pick n Pay',
    retailer: 'picknpay',
    retailerName: 'Pick n Pay',
    category: 'beverages',
    inStock: true,
    special: 'Special'
  },
  {
    id: 'checkers_2',
    name: 'Potatoes 2kg Bag',
    price: 32.50,
    image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=300&h=300&fit=crop',
    brand: 'Checkers',
    retailer: 'checkers',
    retailerName: 'Checkers',
    category: 'vegetables',
    inStock: true
  },
  {
    id: 'shoprite_3',
    name: 'Basmati Rice 5kg',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=300&fit=crop',
    brand: 'Shoprite Brand',
    retailer: 'shoprite',
    retailerName: 'Shoprite',
    category: 'pantry',
    inStock: true
  },
  {
    id: 'picknpay_3',
    name: 'Greek Yogurt 500g',
    price: 24.75,
    image: 'https://images.unsplash.com/photo-1567337710282-00832a0c07d4?w=300&h=300&fit=crop',
    brand: 'Pick n Pay',
    retailer: 'picknpay',
    retailerName: 'Pick n Pay',
    category: 'dairy',
    inStock: false,
    special: 'Out of Stock'
  }
];