import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Search = () => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);

    const handleSearch = (e) => {
        setQuery(e.target.value);
        // TODO: Implement actual search
    };

    return (
        <div className="bg-gray-50 min-h-screen">
            {/* Search Bar */}
            <div className="bg-white px-4 py-4 border-b border-gray-200 sticky top-0">
                <div className="flex items-center space-x-2">
                    <Link to="/" className="text-gray-600">←</Link>
                    <input
                        type="text"
                        value={query}
                        onChange={handleSearch}
                        placeholder="골프장, 맛집 검색"
                        className="flex-1 px-4 py-2 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        autoFocus
                    />
                </div>
            </div>

            {/* Search Results */}
            <div className="px-4 py-6">
                {query === '' ? (
                    <div className="text-center py-10 text-gray-500">
                        검색어를 입력하세요
                    </div>
                ) : results.length === 0 ? (
                    <div className="text-center py-10 text-gray-500">
                        검색 결과가 없습니다
                    </div>
                ) : (
                    <div className="space-y-4">
                        {/* Results will be displayed here */}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Search;
