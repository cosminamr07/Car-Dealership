import React, { useState } from 'react';

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('');

  const handleSearch = () => {
    const trimmed = query.trim();
    if (trimmed) {
      onSearch(trimmed);
      setQuery('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSearch();
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="flex items-center bg-white border border-gray-300 rounded-xl shadow-sm overflow-hidden">
        {/*  lupă */}
        <div className="px-4 text-blue-600 text-xl">🔎</div>
        <input
          type="text"
          value={query}
          placeholder="Ce anume cauți?"
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-grow px-4 py-3 text-sm text-gray-700 focus:outline-none"
        />
        <button
          onClick={handleSearch}
          className="bg-green-900 text-white px-6 py-3 text-sm font-semibold hover:bg-green-800 transition"
        >
          Căutare
        </button>
      </div>
    </div>
  );
}

export default SearchBar;
