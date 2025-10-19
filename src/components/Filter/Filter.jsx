import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setFilters } from '../../store/slices/productSlice';
import './Filter.css';

const Filter = () => {
  const dispatch = useDispatch();
  const { filters } = useSelector(state => state.products);

  const handleFilterChange = (filterType, value) => {
    dispatch(setFilters({ [filterType]: value }));
  };

  return (
    <div className="filter">
      <h3>Filters</h3>
      <div className="filter-group">
        <label>Retailer:</label>
        <select 
          value={filters.retailer} 
          onChange={(e) => handleFilterChange('retailer', e.target.value)}
        >
          <option value="">All Retailers</option>
          <option value="shoprite">Shoprite</option>
          <option value="picknpay">Pick n Pay</option>
          <option value="checkers">Checkers</option>
        </select>
      </div>
      
      <div className="filter-group">
        <label>Price Range:</label>
        <div className="price-range">
          <input 
            type="number" 
            placeholder="Min" 
            value={filters.priceRange.min}
            onChange={(e) => handleFilterChange('priceRange', { 
              ...filters.priceRange, 
              min: parseInt(e.target.value) || 0 
            })}
          />
          <span>to</span>
          <input 
            type="number" 
            placeholder="Max" 
            value={filters.priceRange.max}
            onChange={(e) => handleFilterChange('priceRange', { 
              ...filters.priceRange, 
              max: parseInt(e.target.value) || 1000 
            })}
          />
        </div>
      </div>
    </div>
  );
};

export default Filter;