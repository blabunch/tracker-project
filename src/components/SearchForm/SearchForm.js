import React, { useState } from 'react';
import './SearchForm.scss';

const SearchForm = ({ onSearch, loading, placeholder }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
    }
  };

  return (
    <div className="search-container">
      <form onSubmit={handleSubmit} className="cyber-form">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder || "Enter Player ID..."}
          className="cyber-input"
          disabled={loading}
        />
        <button type="submit" className="cyber-button" disabled={loading}>
          {loading ? <span className="loader"></span> : 'SCAN'}
        </button>
      </form>
    </div>
  );
};

export default SearchForm;