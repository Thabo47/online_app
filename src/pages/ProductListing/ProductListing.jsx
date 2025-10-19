import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, setFilters } from '../../store/slices/productSlice';
import ProductCard from '../../components/ProductCard/ProductCard';
import SearchBar from '../../components/SearchBar/SearchBar';
import Filter from '../../components/Filter/Filter';
import './ProductListing.css';

const ProductListing = () => {
  const dispatch = useDispatch();
  const { items, loading, error, searchQuery, filters } = useSelector(state => state.products);
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    dispatch(fetchProducts({ search: searchQuery }));
  }, [dispatch, searchQuery]);

  useEffect(() => {
    // Apply filters
    let filtered = items;
    
    if (filters.category) {
      filtered = filtered.filter(product => 
        product.category === filters.category
      );
    }
    
    if (filters.retailer) {
      filtered = filtered.filter(product => 
        product.retailer === filters.retailer
      );
    }
    
    if (filters.priceRange) {
      filtered = filtered.filter(product => 
        product.price >= filters.priceRange.min && 
        product.price <= filters.priceRange.max
      );
    }

    setFilteredProducts(filtered);
  }, [items, filters]);

  if (loading) return <div className="loading">Loading products...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="product-listing">
      <div className="listing-header">
        <SearchBar />
        <Filter />
      </div>
      
      <div className="products-grid">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      
      {filteredProducts.length === 0 && (
        <div className="no-products">
          No products found. Try adjusting your search or filters.
        </div>
      )}
    </div>
  );
};

export default ProductListing;