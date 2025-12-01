import React from 'react';
import { useParams } from 'react-router-dom';

const RestaurantDetail = () => {
    const { id } = useParams();

    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="h-56 bg-gray-200">
                <img
                    src="https://via.placeholder.com/400x300?text=Restaurant"
                    alt="Restaurant"
                    className="w-full h-full object-cover"
                />
            </div>

            <div className="px-4 py-6">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">골프장 근처 한식당</h1>
                <p className="text-gray-600 mb-4">📍 인천 중구</p>

                <div className="bg-white rounded-xl p-4 shadow-sm mb-4">
                    <h2 className="font-bold text-lg mb-2">영업 정보</h2>
                    <p className="text-sm text-gray-600">⏰ 11:00 - 21:00</p>
                    <p className="text-sm text-gray-600">📞 02-1234-5678</p>
                </div>

                <div className="bg-white rounded-xl p-4 shadow-sm">
                    <h2 className="font-bold text-lg mb-2">메뉴</h2>
                    <div className="space-y-2">
                        <div className="flex justify-between">
                            <span className="text-sm">불고기</span>
                            <span className="text-sm font-medium">15,000원</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-sm">김치찌개</span>
                            <span className="text-sm font-medium">8,000원</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RestaurantDetail;
