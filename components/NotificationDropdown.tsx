
import React from 'react';
import { NotificationData } from '../types';

interface NotificationDropdownProps {
  notifications: NotificationData[];
  onNotificationClick: (notification: NotificationData) => void;
  onClose: () => void;
}

const NotificationDropdown: React.FC<NotificationDropdownProps> = ({ notifications, onNotificationClick, onClose }) => {
  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-25 z-40" onClick={onClose} aria-hidden="true"></div>
      <div className="absolute top-14 right-0 w-full max-w-sm sm:w-96 bg-white rounded-xl shadow-2xl z-50 border border-gray-200 overflow-hidden animate-fade-in-up">
        <div className="p-4 bg-gray-50 border-b border-gray-200">
          <h3 className="text-lg font-bold text-gray-800">Notifications</h3>
        </div>
        
        <div className="max-h-[60vh] overflow-y-auto">
          {notifications.length > 0 ? (
            <ul>
              {notifications.map((notification) => (
                <li key={notification.id} className="border-b border-gray-100 last:border-b-0">
                  <button 
                    onClick={() => onNotificationClick(notification)} 
                    className="w-full text-left p-4 hover:bg-gray-50 transition-colors flex items-start gap-3"
                  >
                    <img src={notification.user.avatarUrl} alt={notification.user.name} className="w-10 h-10 rounded-full flex-shrink-0" />
                    <div className="flex-grow">
                      <p className="text-sm text-gray-700">
                        <span className="font-bold text-gray-900">{notification.user.name}</span> re: <span className="font-semibold text-gray-800">{notification.item.name}</span>
                      </p>
                      <p className="text-sm text-gray-500 mt-1 line-clamp-2">"{notification.messageText}"</p>
                    </div>
                    {!notification.isRead && (
                        <span className="w-2.5 h-2.5 bg-indigo-500 rounded-full flex-shrink-0 mt-1" title="Unread"></span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="p-8 text-center text-sm text-gray-500">You have no new notifications.</p>
          )}
        </div>
      </div>
    </>
  );
};

export default NotificationDropdown;