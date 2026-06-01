
import React from 'react';

const SplashScreen: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center animate-pulse">
        <h1 className="text-6xl font-bold text-indigo-600 tracking-wider">
          P2P
        </h1>
        <p className="text-gray-600 mt-2">loading your community...</p>
      </div>
    </div>
  );
};

export default SplashScreen;