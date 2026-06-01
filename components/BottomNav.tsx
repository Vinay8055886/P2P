
import React from 'react';

const HomeIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l9-9 9 9M5 10v10a1 1 0 001 1h3V16a1 1 0 011-1h2a1 1 0 011 1v5h3a1 1 0 001-1V10L12 3l-7 7z" />
    </svg>
);

const DashboardIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
    </svg>
);

interface BottomNavProps {
    currentPage: string;
}

const BottomNav: React.FC<BottomNavProps> = ({ currentPage }) => {
    const isHome = currentPage === '#/' || currentPage === '';
    const isDashboard = currentPage === '#/dashboard';

    return (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-t-md z-40">
            <div className="flex justify-around items-center h-16">
                <a href="#/" className={`flex flex-col items-center justify-center w-full h-full transition-colors duration-200 ${isHome ? 'text-indigo-600 font-bold' : 'text-gray-500 hover:text-indigo-600'}`}>
                    <HomeIcon className="h-6 w-6 mb-1" />
                    <span className="text-xs font-medium">Browse</span>
                </a>
                <a href="#/dashboard" className={`flex flex-col items-center justify-center w-full h-full transition-colors duration-200 ${isDashboard ? 'text-indigo-600 font-bold' : 'text-gray-500 hover:text-indigo-600'}`}>
                    <DashboardIcon className="h-6 w-6 mb-1" />
                    <span className="text-xs font-medium">Dashboard</span>
                </a>
            </div>
        </div>
    );
};

export default BottomNav;