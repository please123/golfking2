import React from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
    const navigate = useNavigate();

    const handleLogin = async (provider) => {
        try {
            // Mock login request
            const response = await axios.post('http://localhost:3000/api/v1/auth/oauth', {
                provider,
                access_token: `mock_${provider}_token`,
                nickname: `GolfKing_${provider}`,
                profile_image_url: 'https://via.placeholder.com/150'
            });

            if (response.data.success) {
                localStorage.setItem('user', JSON.stringify(response.data.data));
                navigate('/');
            }
        } catch (error) {
            console.error('Login failed:', error);
            alert('Login failed. Please try again.');
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-8">
            <h1 className="text-3xl font-bold text-primary">Golf King</h1>
            <p className="text-gray-600">Login to find your best course</p>

            <div className="w-full max-w-xs space-y-4">
                <button
                    onClick={() => handleLogin('kakao')}
                    className="w-full py-3 px-4 bg-[#FEE500] text-[#000000] rounded-lg font-medium hover:opacity-90 transition-opacity flex items-center justify-center"
                >
                    Login with Kakao
                </button>
                <button
                    onClick={() => handleLogin('naver')}
                    className="w-full py-3 px-4 bg-[#03C75A] text-white rounded-lg font-medium hover:opacity-90 transition-opacity flex items-center justify-center"
                >
                    Login with Naver
                </button>
                <button
                    onClick={() => handleLogin('google')}
                    className="w-full py-3 px-4 bg-white border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors flex items-center justify-center"
                >
                    Login with Google
                </button>
            </div>
        </div>
    );
};

export default Login;
