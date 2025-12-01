import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const BottomNav = () => {
    const location = useLocation();

    const navItems = [
        { path: '/', icon: '🏠', label: '홈' },
        { path: '/golf-courses', icon: '⛳', label: '골프장' },
        { path: '/restaurants', icon: '🍴', label: '맛집' },
        { path: '/my-page', icon: '👤', label: '마이' }
    ];

    const isActive = (path) => {
        if (path === '/') return location.pathname === '/';
        return location.pathname.startsWith(path);
    };

    return (
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
            <div className="max-w-md mx-auto flex justify-around items-center h-16">
                {navItems.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`flex flex-col items-center justify-center flex-1 h-full transition-colors ${isActive(item.path)
                                ? 'text-primary'
                                : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        <span className="text-2xl mb-1">{item.icon}</span>
                        <span className="text-xs font-medium">{item.label}</span>
                    </Link>
                ))}
            </div>
        </nav>
    );
};

export default BottomNav;
