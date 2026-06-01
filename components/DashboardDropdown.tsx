
import React from 'react';
import { User, Item, Loan } from '../types';
import TrustScore from './TrustScore';
import LoanCard from './LoanCard';

interface DashboardDropdownProps {
  currentUser: User;
  userItems: Item[];
  userLoans: Loan[];
  onClose: () => void;
  onSignOut: () => void;
  onOpenChat: (loan: Loan) => void;
}

const DashboardDropdown: React.FC<DashboardDropdownProps> = ({
  currentUser,
  userItems,
  userLoans,
  onClose,
  onSignOut,
  onOpenChat,
}) => {
  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-25 z-40" onClick={onClose} aria-hidden="true"></div>
      <div className="absolute top-14 right-0 w-full max-w-sm sm:w-96 bg-white rounded-xl shadow-2xl z-50 border border-gray-200 overflow-hidden animate-fade-in-up">
        {/* Header */}
        <div className="p-4 bg-gray-50 border-b border-gray-200">
            <div className="flex items-center">
                <img src={currentUser.avatarUrl} alt={currentUser.name} className="w-16 h-16 rounded-full border-4 border-white shadow-sm"/>
                <div className="ml-4">
                    <h3 className="text-xl font-bold text-gray-900">{currentUser.name}</h3>
                    <p className="text-sm text-gray-600">{currentUser.fuzzyLocation}</p>
                </div>
            </div>
            <div className="mt-4">
                <TrustScore score={currentUser.trustScore} />
            </div>
        </div>

        {/* Content */}
        <div className="p-4 max-h-[60vh] overflow-y-auto">
            {/* Your Items */}
            <div>
                <h4 className="text-lg font-bold text-gray-800 mb-3">Your Items</h4>
                <div className="space-y-3">
                    {userItems.length > 0 ? (
                        userItems.slice(0, 3).map(item => (
                            <div key={item.id} className="flex items-center p-2 rounded-lg hover:bg-gray-100 transition-colors">
                                <img src={item.imageUrl} alt={item.name} className="w-12 h-12 rounded-md object-cover mr-3" />
                                <div>
                                    <p className="font-semibold text-gray-800">{item.name}</p>
                                    <p className="text-xs text-gray-600">{item.category}</p>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-gray-600 text-sm p-2">You haven't added any items yet.</p>
                    )}
                    {userItems.length > 3 && <a href="#/dashboard" onClick={onClose} className="block text-center text-sm text-indigo-600 font-semibold mt-2 hover:underline">View all {userItems.length} items</a>}
                </div>
            </div>

            <hr className="my-4" />

            {/* Loan Activity */}
            <div>
                <h4 className="text-lg font-bold text-gray-800 mb-3">Loan Activity</h4>
                <div className="space-y-4">
                    {userLoans.length > 0 ? (
                        userLoans.slice(0, 3).map(loan => (
                            <LoanCard key={loan.id} loan={loan} currentUserId={currentUser.id} onOpenChat={onOpenChat} />
                        ))
                    ) : (
                        <p className="text-gray-600 text-sm">No active loans.</p>
                    )}
                </div>
            </div>
        </div>
        
        {/* Footer */}
        <div className="p-2 bg-gray-50 border-t border-gray-200">
            <a href="#/dashboard" onClick={onClose} className="block w-full text-left px-4 py-2 text-sm text-indigo-600 rounded-md hover:bg-indigo-50 font-semibold">View Full Dashboard</a>
            <button 
                onClick={onSignOut}
                className="w-full text-left px-4 py-2 text-sm text-red-700 rounded-md hover:bg-red-50 font-semibold"
            >
                Sign Out
            </button>
        </div>
      </div>
    </>
  );
};

export default DashboardDropdown;