import axios from 'axios';
import { RETAILER_CONFIGS, MOCK_PRODUCTS } from './apiConfig';

class RetailerAPI {
  constructor() {
    this.retailers = RETAILER_CONFIGS;
    this.useMockData = process.env.REACT_APP_USE_MOCK_DATA === 'true' || true; // Default to mock for now
  }

  // Generic API call method with error handling
  async makeRequest(retailer, endpoint, params = {}) {
    // If using mock data or no API key, return mock data
    if (this.useMockData || !this.retailers[retailer]?.apiKey) {
      return this.getMockData(retailer, params);
    }

    try {
      const config = this.retailers[retailer];
      const response = await axios.get(`${config.baseURL}${endpoint}`, {
        headers: {
          'Authorization': `Bearer ${config.apiKey}`,
          'Content-Type': 'application/json'
        },
        params,
        timeout: 10000 // 10 second timeout
      });
      return this.normalizeData(retailer, response.data);
    } catch (error) {
      console.error(`Error fetching from ${retailer}:`, error);
      // Fallback to mock data on error
      return this.getMockData(retailer, params);
    }
  }

  // Normalize data from different retailers to common format
  normalizeData(retailer, data) {
    switch (retailer) {
      case 'shoprite':
        return data.products?.map(product => ({
          id: `shoprite_${product.id}`,
          name: product.name,
          price: product.price,
          originalPrice: product.originalPrice,
          image: product.imageUrl,
          brand: product.brand,
          retailer: 'shoprite',
          retailerName: 'Shoprite',
          category: product.category,
          inStock: product.inStock,
          special: product.promotion
        })) || [];
      
      case 'picknpay':
        return data.items?.map(item => ({
          id: `picknpay_${item.sku}`,
          name: item.name,
          price: item.price,
          originalPrice: item.originalPrice,
          image: item.image,
          brand: item.brand,
          retailer: 'picknpay',
          retailerName: 'Pick n Pay',
          category: item.department,
          inStock: item.available,
          special: item.special
        })) || [];
      
      case 'checkers':
        return data.products?.map(product => ({
          id: `checkers_${product.id}`,
          name: product.title,
          price: product.price,
          originalPrice: product.compareAtPrice,
          image: product.image,
          brand: product.vendor,
          retailer: 'checkers',
          retailerName: 'Checkers',
          category: product.category,
          inStock: product.available,
          special: product.tags?.includes('special') ? 'Special' : ''
        })) || [];
      
      default:
        return [];
    }
  }

  // Get mock data for development
  getMockData(retailer, params = {}) {
    let filteredProducts = MOCK_PRODUCTS.filter(product => product.retailer === retailer);
    
    // Apply search filter
    if (params.search) {
      const searchTerm = params.search.toLowerCase();
      filteredProducts = filteredProducts.filter(product =>
        product.name.toLowerCase().includes(searchTerm) ||
        product.brand.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
      );
    }
    
    // Apply category filter
    if (params.category) {
      filteredProducts = filteredProducts.filter(product =>
        product.category === params.category
      );
    }

    // Simulate API delay
    return new Promise(resolve => {
      setTimeout(() => resolve(filteredProducts), 300);
    });
  }

  // Get products from all retailers
  async getAllProducts(searchParams = {}) {
    if (this.useMockData) {
      let allProducts = MOCK_PRODUCTS;
      
      // Apply search filter
      if (searchParams.search) {
        const searchTerm = searchParams.search.toLowerCase();
        allProducts = allProducts.filter(product =>
          product.name.toLowerCase().includes(searchTerm) ||
          product.brand.toLowerCase().includes(searchTerm) ||
          product.category.toLowerCase().includes(searchTerm)
        );
      }
      
      return allProducts;
    }

    const promises = Object.keys(this.retailers).map(retailer =>
      this.getProducts(retailer, searchParams)
    );

    try {
      const results = await Promise.allSettled(promises);
      const allProducts = [];

      results.forEach((result, index) => {
        if (result.status === 'fulfilled' && result.value) {
          allProducts.push(...result.value);
        }
      });

      return allProducts;
    } catch (error) {
      console.error('Error fetching all products:', error);
      return MOCK_PRODUCTS; // Fallback to mock data
    }
  }

  // Get products from specific retailer
  async getProducts(retailer, params = {}) {
    const config = this.retailers[retailer];
    if (!config) return [];

    const endpoint = config.endpoints.products;
    return this.makeRequest(retailer, endpoint, params);
  }

  // Get product categories
  async getCategories() {
    const categories = [
      'dairy', 'bakery', 'fruits', 'vegetables', 'meat', 'beverages', 'pantry',
      'frozen', 'snacks', 'health', 'household', 'baby', 'pet'
    ];
    
    return categories.map(category => ({
      id: category,
      name: category.charAt(0).toUpperCase() + category.slice(1),
      count: MOCK_PRODUCTS.filter(p => p.category === category).length
    }));
  }
}

export default new RetailerAPI();