import React from 'react';
import { Outlet } from 'react-router-dom';
import BottomNav from './BottomNav';
import TopBar from './TopBar';

const Layout = ({ showTopBar = true, topBarProps = {} }) => {
    return (
        <div className="min-h-screen flex flex-col bg-gray-50 pb-16">
            {showTopBar && <TopBar {...topBarProps} />}

            <main className="flex-grow max-w-md mx-auto w-full">
                <Outlet />
            </main>

            <BottomNav />
        </div>
    );
};

export default Layout;
