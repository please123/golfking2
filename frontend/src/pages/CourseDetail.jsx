import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const CourseDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [course, setCourse] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null);
    const [activeTab, setActiveTab] = useState('info');

    // Review form state
    const [rating, setRating] = useState(5);
    const [content, setContent] = useState('');
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }

        const fetchData = async () => {
            try {
                const [courseRes, reviewsRes] = await Promise.all([
                    axios.get(`http://localhost:3000/api/v1/courses/${id}`),
                    axios.get(`http://localhost:3000/api/v1/courses/${id}/reviews`)
                ]);

                if (courseRes.data.success) setCourse(courseRes.data.data);
                if (reviewsRes.data.success) setReviews(reviewsRes.data.data);
            } catch (error) {
                console.error('Error fetching data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [id]);

    const handleSubmitReview = async (e) => {
        e.preventDefault();
        if (!user) {
            alert('Please login to write a review');
            navigate('/login');
            return;
        }

        setSubmitting(true);
        try {
            const response = await axios.post('http://localhost:3000/api/v1/reviews', {
                user_id: user.user_id,
                course_id: id,
                rating: parseFloat(rating),
                content
            });

            if (response.data.success) {
                const reviewsRes = await axios.get(`http://localhost:3000/api/v1/courses/${id}/reviews`);
                if (reviewsRes.data.success) setReviews(reviewsRes.data.data);
                setContent('');
                setRating(5);
                alert('Review submitted!');
            }
        } catch (error) {
            console.error('Error submitting review:', error);
            alert('Failed to submit review');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return <div className="text-center py-10">Loading...</div>;
    if (!course) return <div className="text-center py-10">Course not found</div>;

    return (
        <div className="bg-gray-50 min-h-screen pb-6">
            {/* Course Header Image */}
            <div className="h-56 bg-gray-200 relative">
                <img
                    src={course.image_url}
                    alt={course.name}
                    className="w-full h-full object-cover"
                    onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300?text=Golf+Course'; }}
                />
                <button
                    onClick={() => navigate(-1)}
                    className="absolute top-4 left-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg"
                >
                    ←
                </button>
            </div>

            {/* Course Info */}
            <div className="bg-white px-4 py-5 border-b border-gray-200">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">{course.name}</h1>
                <p className="text-gray-600 mb-3 flex items-center">
                    <span className="mr-1">📍</span>
                    {course.location}
                </p>
                <div className="flex items-center space-x-4">
                    <button className="flex-1 py-2 bg-primary text-white rounded-lg font-medium">
                        📞 전화하기
                    </button>
                    <button className="flex-1 py-2 bg-gray-200 text-gray-700 rounded-lg font-medium">
                        🗺️ 길찾기
                    </button>
                    <button className="w-12 h-10 bg-gray-200 rounded-lg flex items-center justify-center">
                        ⭐
                    </button>
                </div>
            </div>

            {/* Tabs */}
            <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
                <div className="flex">
                    <button
                        onClick={() => setActiveTab('info')}
                        className={`flex-1 py-3 text-center font-medium ${activeTab === 'info'
                                ? 'text-primary border-b-2 border-primary'
                                : 'text-gray-500'
                            }`}
                    >
                        정보
                    </button>
                    <button
                        onClick={() => setActiveTab('restaurants')}
                        className={`flex-1 py-3 text-center font-medium ${activeTab === 'restaurants'
                                ? 'text-primary border-b-2 border-primary'
                                : 'text-gray-500'
                            }`}
                    >
                        주변 맛집
                    </button>
                    <button
                        onClick={() => setActiveTab('reviews')}
                        className={`flex-1 py-3 text-center font-medium ${activeTab === 'reviews'
                                ? 'text-primary border-b-2 border-primary'
                                : 'text-gray-500'
                            }`}
                    >
                        리뷰 ({reviews.length})
                    </button>
                </div>
            </div>

            {/* Tab Content */}
            <div className="px-4 py-6">
                {activeTab === 'info' && (
                    <div className="bg-white rounded-xl p-5 shadow-sm">
                        <h2 className="font-bold text-lg mb-3">골프장 소개</h2>
                        <p className="text-gray-700 leading-relaxed">{course.description}</p>
                    </div>
                )}

                {activeTab === 'restaurants' && (
                    <div className="space-y-4">
                        <p className="text-gray-500 text-center py-8">주변 맛집 정보가 곧 제공됩니다</p>
                    </div>
                )}

                {activeTab === 'reviews' && (
                    <div className="space-y-6">
                        {/* Review List */}
                        <div className="space-y-4">
                            {reviews.length === 0 ? (
                                <p className="text-gray-500 italic text-center py-8">첫 리뷰를 작성해보세요!</p>
                            ) : (
                                reviews.map(review => (
                                    <div key={review.id} className="bg-white p-4 rounded-lg shadow-sm">
                                        <div className="flex items-center justify-between mb-2">
                                            <div className="flex items-center space-x-2">
                                                <div className="w-8 h-8 bg-gray-200 rounded-full overflow-hidden">
                                                    <img src={review.profile_image_url || 'https://via.placeholder.com/150'} alt={review.nickname} />
                                                </div>
                                                <span className="font-medium text-sm">{review.nickname}</span>
                                            </div>
                                            <div className="flex items-center text-yellow-500">
                                                <span className="font-bold mr-1">{review.rating}</span>
                                                <span>★</span>
                                            </div>
                                        </div>
                                        <p className="text-gray-700 text-sm">{review.content}</p>
                                        <p className="text-xs text-gray-400 mt-2">{new Date(review.created_at).toLocaleDateString()}</p>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Write Review Form */}
                        <div className="bg-white p-5 rounded-xl shadow-sm">
                            <h3 className="font-bold text-lg mb-4">리뷰 작성</h3>
                            {user ? (
                                <form onSubmit={handleSubmitReview} className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">평점</label>
                                        <select
                                            value={rating}
                                            onChange={(e) => setRating(e.target.value)}
                                            className="w-full p-2 border border-gray-300 rounded-md"
                                        >
                                            <option value="5">5 - 최고예요</option>
                                            <option value="4">4 - 좋아요</option>
                                            <option value="3">3 - 보통이에요</option>
                                            <option value="2">2 - 별로예요</option>
                                            <option value="1">1 - 최악이에요</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">리뷰</label>
                                        <textarea
                                            value={content}
                                            onChange={(e) => setContent(e.target.value)}
                                            className="w-full p-2 border border-gray-300 rounded-md h-24"
                                            placeholder="골프장에 대한 경험을 공유해주세요..."
                                            required
                                        ></textarea>
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={submitting}
                                        className="w-full py-2 bg-primary text-white rounded-md font-medium hover:bg-green-700 transition-colors disabled:opacity-50"
                                    >
                                        {submitting ? '작성 중...' : '리뷰 작성'}
                                    </button>
                                </form>
                            ) : (
                                <div className="text-center py-4 bg-gray-50 rounded-lg">
                                    <p className="text-gray-600 mb-2">리뷰를 작성하려면 로그인하세요</p>
                                    <button
                                        onClick={() => navigate('/login')}
                                        className="text-primary font-medium hover:underline"
                                    >
                                        로그인하기
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CourseDetail;
