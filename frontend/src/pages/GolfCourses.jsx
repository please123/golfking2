import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const GolfCourses = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [sortBy, setSortBy] = useState('name');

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

    if (loading) {
        return <div className="text-center py-10">Loading courses...</div>;
    }

    return (
        <div className="bg-gray-50 min-h-screen px-4 py-6">
            {/* Filters and Sort */}
            <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-gray-900">골프장 목록</h2>
                    <span className="text-sm text-gray-500">{courses.length}개</span>
                </div>

                <div className="flex space-x-2 overflow-x-auto pb-2">
                    <button className="px-4 py-2 bg-primary text-white rounded-full text-sm font-medium whitespace-nowrap">
                        전체
                    </button>
                    <button className="px-4 py-2 bg-white text-gray-700 rounded-full text-sm font-medium whitespace-nowrap border border-gray-200">
                        서울
                    </button>
                    <button className="px-4 py-2 bg-white text-gray-700 rounded-full text-sm font-medium whitespace-nowrap border border-gray-200">
                        경기
                    </button>
                    <button className="px-4 py-2 bg-white text-gray-700 rounded-full text-sm font-medium whitespace-nowrap border border-gray-200">
                        강원
                    </button>
                </div>
            </div>

            {/* Course List */}
            <div className="space-y-4">
                {courses.map(course => (
                    <Link
                        to={`/courses/${course.id}`}
                        key={course.id}
                        className="block bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 hover:shadow-md transition-shadow"
                    >
                        <div className="flex">
                            <div className="w-32 h-32 bg-gray-200 flex-shrink-0">
                                <img
                                    src={course.image_url}
                                    alt={course.name}
                                    className="w-full h-full object-cover"
                                    onError={(e) => { e.target.src = 'https://via.placeholder.com/200x200?text=Golf'; }}
                                />
                            </div>
                            <div className="flex-1 p-4">
                                <h3 className="font-bold text-gray-900 mb-1">{course.name}</h3>
                                <p className="text-xs text-gray-500 mb-2 flex items-center">
                                    <span className="mr-1">📍</span>
                                    {course.location}
                                </p>
                                <p className="text-sm text-gray-600 line-clamp-2 mb-2">{course.description}</p>
                                <div className="flex items-center text-yellow-500 text-sm">
                                    <span className="mr-1">★★★★★</span>
                                    <span className="text-gray-500">(0)</span>
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default GolfCourses;
