import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { setSearchQuery, fetchProducts } from '../../store/slices/productSlice';
import './SearchBar.css';

const SearchBar = () => {
  const [localQuery, setLocalQuery] = useState('');
  const dispatch = useDispatch();

  const handleSearch = (e) => {
    e.preventDefault();
    dispatch(setSearchQuery(localQuery));
    dispatch(fetchProducts({ search: localQuery }));
  };

  const handleChange = (e) => {
    setLocalQuery(e.target.value);
    // Optional: Implement debounced search
  };

  return (
    <form className="search-bar" onSubmit={handleSearch}>
      <input
        type="text"
        placeholder="Search across all retailers..."
        value={localQuery}
        onChange={handleChange}
        className="search-input"
      />
      <button type="submit" className="search-button">
        Search
      </button>
    </form>
  );
};

export default SearchBar;