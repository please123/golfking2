import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const TopBar = ({ showSearch = true, showLocation = true, title = null }) => {
    const navigate = useNavigate();
    const [location, setLocation] = useState('서울');

    return (
        <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
            <div className="max-w-md mx-auto px-4 py-3">
                {title ? (
                    <h1 className="text-xl font-bold text-gray-900">{title}</h1>
                ) : (
                    <div className="space-y-2">
                        {showLocation && (
                            <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-2">
                                    <span className="text-sm text-gray-600">📍</span>
                                    <button className="text-sm font-medium text-gray-900 hover:text-primary">
                                        {location} <span className="text-xs">▼</span>
                                    </button>
                                </div>
                                <button className="text-sm text-gray-600 hover:text-primary">
                                    🔔
                                </button>
                            </div>
                        )}
                        {showSearch && (
                            <div
                                onClick={() => navigate('/search')}
                                className="flex items-center bg-gray-100 rounded-lg px-4 py-2 cursor-pointer hover:bg-gray-200 transition-colors"
                            >
                                <span className="text-gray-400 mr-2">🔍</span>
                                <span className="text-sm text-gray-500">골프장, 맛집 검색</span>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default TopBar;
