import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Home = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const response = await axios.get('http://localhost:3000/api/v1/courses');
                if (response.data.success) {
                    setCourses(response.data.data);
                }
            } catch (error) {
                console.error('Error fetching courses:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchCourses();
    }, []);

    return (
        <div className="bg-gray-50">
            {/* Hero Banner */}
            <div className="bg-gradient-to-br from-primary to-secondary text-white px-4 py-8">
                <h1 className="text-2xl font-bold mb-2">골프왕에 오신 것을 환영합니다!</h1>
                <p className="text-sm opacity-90">최고의 골프장과 맛집을 찾아보세요</p>
            </div>

            {/* Promotional Banner */}
            <div className="px-4 py-4">
                <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-xl p-6 text-center shadow-lg">
                    <h2 className="text-xl font-bold text-gray-900 mb-2">🎉 2025 골프 페스티벌 🎉</h2>
                    <p className="text-sm text-gray-800">라운드마다 성공이 쌓인다!</p>
                </div>
            </div>

            {/* Nearby Golf Courses Section */}
            <div className="px-4 py-6">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-bold text-gray-900">주변 골프장</h2>
                    <Link to="/golf-courses" className="text-sm text-primary font-medium hover:underline">
                        전체보기 →
                    </Link>
                </div>

                {loading ? (
                    <div className="text-center py-8 text-gray-500">로딩 중...</div>
                ) : (
                    <div className="flex overflow-x-auto space-x-4 pb-4 -mx-4 px-4 scrollbar-hide">
                        {courses.slice(0, 5).map(course => (
                            <Link
                                key={course.id}
                                to={`/courses/${course.id}`}
                                className="flex-shrink-0 w-64 bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 hover:shadow-md transition-shadow"
                            >
                                <div className="h-36 bg-gray-200 relative">
                                    <img
                                        src={course.image_url}
                                        alt={course.company_name}
                                        className="w-full h-full object-cover"
                                        onError={(e) => { e.target.src = 'https://via.placeholder.com/400x200?text=Golf+Course'; }}
                                    />
                                </div>
                                <div className="p-4">
                                    <h3 className="font-bold text-gray-900 mb-1 truncate">{course.company_name}</h3>
                                    <p className="text-xs text-gray-500 mb-2 flex items-center">
                                        <span className="mr-1">📍</span>
                                        {course.address}
                                    </p>
                                    <p className="text-sm text-gray-600 line-clamp-2">{${course.type} - 홀}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>

            {/* Quick Links Section */}
            <div className="px-4 py-6 bg-white">
                <h2 className="text-lg font-bold text-gray-900 mb-4">빠른 메뉴</h2>
                <div className="grid grid-cols-4 gap-4">
                    <Link to="/golf-courses" className="flex flex-col items-center">
                        <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mb-2">
                            <span className="text-2xl">⛳</span>
                        </div>
                        <span className="text-xs text-gray-700 text-center">골프장</span>
                    </Link>
                    <Link to="/restaurants" className="flex flex-col items-center">
                        <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center mb-2">
                            <span className="text-2xl">🍴</span>
                        </div>
                        <span className="text-xs text-gray-700 text-center">맛집</span>
                    </Link>
                    <Link to="/my-page" className="flex flex-col items-center">
                        <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-2">
                            <span className="text-2xl">⭐</span>
                        </div>
                        <span className="text-xs text-gray-700 text-center">즐겨찾기</span>
                    </Link>
                    <Link to="/my-page" className="flex flex-col items-center">
                        <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mb-2">
                            <span className="text-2xl">📝</span>
                        </div>
                        <span className="text-xs text-gray-700 text-center">내 리뷰</span>
                    </Link>
                </div>
            </div>

            {/* Recent Reviews Section */}
            <div className="px-4 py-6">
                <h2 className="text-lg font-bold text-gray-900 mb-4">최근 리뷰</h2>
                <div className="space-y-3">
                    <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
                        <div className="flex items-center justify-between mb-2">
                            <span className="font-medium text-sm">Sky 72 Golf Club</span>
                            <div className="flex items-center text-yellow-500">
                                <span className="font-bold mr-1">5</span>
                                <span>★</span>
                            </div>
                        </div>
                        <p className="text-sm text-gray-600">정말 좋은 골프장이에요! 시설도 깨끗하고...</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;

