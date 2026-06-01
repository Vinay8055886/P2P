
import React, { useState, useEffect } from 'react';
import { User, Item, Loan, NotificationData } from '../types';
import LoanCard from './LoanCard';
import TrustScore from './TrustScore';
import * as mockApi from '../services/mockApi';

interface DashboardPageProps {
    currentUser: User;
    userItems: Item[];
    userLoans: Loan[];
    onLoanUpdate: () => Promise<void>;
    onOpenChat: (loan: Loan) => void;
    onShowNotification: (data: Omit<NotificationData, 'isRead'>) => void;
    onEditItem: (item: Item) => void;
}

const PencilIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" {...props}>
        <path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" />
        <path fillRule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clipRule="evenodd" />
    </svg>
);

const DashboardPage: React.FC<DashboardPageProps> = ({ currentUser, userItems, userLoans, onLoanUpdate, onOpenChat, onShowNotification, onEditItem }) => {
    const [newLoanId, setNewLoanId] = useState<string | null>(null);

    const handleSimulateRequest = async () => {
        const result = await mockApi.simulateIncomingRequest(currentUser.id);
        if (result) {
            setNewLoanId(result.loan.id);
            await onLoanUpdate();
            onShowNotification({ 
                id: result.id,
                loan: result.loan, 
                item: result.item, 
                user: result.user, 
                messageText: result.loan.requestMessage || `New request for ${result.item.name}`
            });
        } else {
            alert("You don't have any items for others to request! Add an item first.");
        }
    };

    const handleSimulateMessage = async () => {
        const result = await mockApi.simulateIncomingMessage(currentUser.id);
        if (result) {
            await onLoanUpdate();
            onShowNotification({
                id: result.id,
                loan: result.loan,
                item: result.item,
                user: result.user,
                messageText: result.message.text
            });
        } else {
            alert("You don't have any active loans to receive a message on!");
        }
    };

    useEffect(() => {
        if (newLoanId) {
            const timer = setTimeout(() => setNewLoanId(null), 1000);
            return () => clearTimeout(timer);
        }
    }, [newLoanId]);
    
    return (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24 lg:py-8">
            <section>
                 <h2 className="text-3xl font-bold text-gray-900 mb-6">Your Dashboard</h2>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                    
                    {/* Left Column: Loan Activity */}
                    <div className="bg-white p-6 rounded-xl shadow-lg lg:col-span-2">
                        <div className="flex justify-between items-center mb-4 gap-2">
                            <h3 className="text-xl font-bold text-gray-800">Your Loan Activity</h3>
                            <div className="flex gap-2">
                                <button 
                                    onClick={handleSimulateRequest}
                                    title="Simulate receiving a borrow request from another user"
                                    className="text-xs bg-indigo-50 text-indigo-600 font-semibold px-2 py-1 rounded-md hover:bg-indigo-100 transition-colors"
                                >
                                    Simulate Request
                                </button>
                                <button 
                                    onClick={handleSimulateMessage}
                                    title="Simulate receiving a new message from another user"
                                    className="text-xs bg-blue-50 text-blue-600 font-semibold px-2 py-1 rounded-md hover:bg-blue-100 transition-colors"
                                >
                                    Simulate Message
                                </button>
                            </div>
                        </div>
                        <div className="space-y-4 max-h-[30rem] overflow-y-auto pr-2">
                            {userLoans.length > 0 ? (
                                userLoans.map(loan => <LoanCard key={loan.id} loan={loan} currentUserId={currentUser.id} isNew={loan.id === newLoanId} onOpenChat={onOpenChat}/>)
                            ) : (
                                <p className="text-gray-600 text-sm">No active loans.</p>
                            )}
                        </div>
                    </div>
                   
                    {/* Right Column: Profile and Items */}
                    <div className="space-y-8">
                        {/* User Profile Snippet */}
                        <div className="bg-white p-6 rounded-xl shadow-lg">
                            <div className="flex flex-col items-center text-center">
                                <img src={currentUser.avatarUrl} alt={currentUser.name} className="w-24 h-24 rounded-full mb-4 border-4 border-indigo-200"/>
                                <h3 className="text-2xl font-bold text-gray-900">{currentUser.name}</h3>
                                <p className="text-sm text-gray-600">{currentUser.fuzzyLocation}</p>
                            </div>
                             <div className="mt-6">
                                <TrustScore score={currentUser.trustScore} />
                            </div>
                        </div>

                        {/* Your Items */}
                        <div className="bg-white p-6 rounded-xl shadow-lg">
                            <h3 className="text-xl font-bold text-gray-800">Your Items</h3>
                             <div className="mt-4 space-y-3 max-h-96 overflow-y-auto pr-2">
                                {userItems.length > 0 ? (
                                    userItems.map(item => (
                                        <div key={item.id} className="group flex items-center p-3 rounded-lg hover:bg-gray-50 relative">
                                            <img src={item.imageUrl} alt={item.name} className="w-14 h-14 rounded-md object-cover mr-4" />
                                            <div>
                                                <p className="font-semibold text-gray-800">{item.name}</p>
                                                <p className="text-sm text-gray-600">{item.category}</p>
                                            </div>
                                            <button 
                                                onClick={() => onEditItem(item)}
                                                className="absolute top-1/2 right-3 -translate-y-1/2 p-2 rounded-full bg-gray-100 text-gray-600 opacity-0 group-hover:opacity-100 transition-all hover:bg-indigo-100 hover:text-indigo-600 focus:opacity-100"
                                                aria-label={`Edit ${item.name}`}
                                            >
                                                <PencilIcon />
                                            </button>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-gray-600 text-sm mt-4">You haven't added any items yet. Click "Add Item" in the header to get started!</p>
                                )}
                            </div>
                        </div>
                    </div>

                </div>
            </section>
        </main>
    );
};

export default DashboardPage;
