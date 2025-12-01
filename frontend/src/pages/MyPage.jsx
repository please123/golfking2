import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const MyPage = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('user');
        setUser(null);
        navigate('/login');
    };

    if (!user) {
        return (
            <div className="bg-gray-50 min-h-screen flex items-center justify-center px-4">
                <div className="text-center">
                    <p className="text-gray-600 mb-4">로그인이 필요합니다</p>
                    <button
                        onClick={() => navigate('/login')}
                        className="px-6 py-2 bg-primary text-white rounded-lg font-medium hover:bg-green-700"
                    >
                        로그인하기
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-gray-50 min-h-screen">
            {/* Profile Section */}
            <div className="bg-white px-4 py-6 mb-2">
                <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gray-200 rounded-full overflow-hidden">
                        <img
                            src={user.profile_image_url || 'https://via.placeholder.com/150'}
                            alt={user.nickname}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-gray-900">{user.nickname}</h2>
                        <p className="text-sm text-gray-500">{user.email || '이메일 없음'}</p>
                    </div>
                </div>
            </div>

            {/* Menu Items */}
            <div className="bg-white px-4 py-2 mb-2">
                <button className="w-full py-4 flex items-center justify-between border-b border-gray-100">
                    <span className="text-gray-900">내 리뷰</span>
                    <span className="text-gray-400">→</span>
                </button>
                <button className="w-full py-4 flex items-center justify-between border-b border-gray-100">
                    <span className="text-gray-900">즐겨찾기</span>
                    <span className="text-gray-400">→</span>
                </button>
                <button className="w-full py-4 flex items-center justify-between">
                    <span className="text-gray-900">설정</span>
                    <span className="text-gray-400">→</span>
                </button>
            </div>

            {/* Logout */}
            <div className="px-4 py-4">
                <button
                    onClick={handleLogout}
                    className="w-full py-3 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300"
                >
                    로그아웃
                </button>
            </div>
        </div>
    );
};

export default MyPage;
