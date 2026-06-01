import React from 'react';
import { Item, User } from '../types';

interface NotificationProps {
  item: Item;
  user: User;
  message: string;
  onClick: () => void;
  onClose: () => void;
}

const Notification: React.FC<NotificationProps> = ({ item, user, message, onClick, onClose }) => {
  const handleCloseClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onClose();
  };
  
  return (
    <div 
      className="fixed top-4 right-4 w-full max-w-sm bg-white rounded-xl shadow-2xl p-4 cursor-pointer animate-slide-in-from-right z-50 border"
      onClick={onClick}
      role="alert"
    >
      <div className="flex items-start">
        <img src={user.avatarUrl} alt={user.name} className="w-10 h-10 rounded-full mr-3 flex-shrink-0" />
        <div className="flex-grow">
          <p className="font-bold text-gray-800">{user.name}</p>
          <p className="text-sm text-gray-600 mt-1 line-clamp-2">
            <span className="font-semibold">re: {item.name}</span> &mdash; "{message}"
          </p>
        </div>
        <img src={item.imageUrl} alt={item.name} className="w-12 h-12 rounded-md object-cover ml-3 flex-shrink-0" />
      </div>
      <button onClick={handleCloseClick} className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 p-1 rounded-full transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
};

export default Notification;
