import React from 'react';
import { Link } from 'react-router-dom';

const Restaurants = () => {
    // Mock data for now
    const restaurants = [
        {
            id: 1,
            name: '골프장 근처 한식당',
            location: '인천 중구',
            description: '신선한 재료로 만든 정통 한식',
            image_url: 'https://via.placeholder.com/200x200?text=Restaurant'
        }
    ];

    return (
        <div className="bg-gray-50 min-h-screen px-4 py-6">
            <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-900 mb-2">맛집 목록</h2>
                <p className="text-sm text-gray-600">골프장 주변 추천 맛집</p>
            </div>

            <div className="space-y-4">
                {restaurants.map(restaurant => (
                    <Link
                        to={`/restaurants/${restaurant.id}`}
                        key={restaurant.id}
                        className="block bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 hover:shadow-md transition-shadow"
                    >
                        <div className="flex">
                            <div className="w-32 h-32 bg-gray-200 flex-shrink-0">
                                <img
                                    src={restaurant.image_url}
                                    alt={restaurant.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="flex-1 p-4">
                                <h3 className="font-bold text-gray-900 mb-1">{restaurant.name}</h3>
                                <p className="text-xs text-gray-500 mb-2 flex items-center">
                                    <span className="mr-1">📍</span>
                                    {restaurant.location}
                                </p>
                                <p className="text-sm text-gray-600 line-clamp-2">{restaurant.description}</p>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default Restaurants;
