
import React, { useState, useEffect } from 'react';
import { Loan, Item, User, LoanStatus } from '../types';
import { getItemById, getUserById } from '../services/mockApi';

interface LoanCardProps {
  loan: Loan;
  currentUserId: string;
  isNew?: boolean;
  onOpenChat: (loan: Loan) => void;
}

const ChatIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
);

const statusStyles: { [key in LoanStatus]: { bg: string; text: string; border: string } } = {
  [LoanStatus.InUse]: { bg: 'bg-blue-100', text: 'text-blue-800', border: 'border-blue-500' },
  [LoanStatus.Overdue]: { bg: 'bg-red-100', text: 'text-red-800', border: 'border-red-500' },
  [LoanStatus.Returned]: { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-500' },
  [LoanStatus.Dispute]: { bg: 'bg-yellow-100', text: 'text-yellow-800', border: 'border-yellow-500' },
  [LoanStatus.Requested]: { bg: 'bg-purple-100', text: 'text-purple-800', border: 'border-purple-500' },
};

const LoanCard: React.FC<LoanCardProps> = ({ loan, currentUserId, isNew, onOpenChat }) => {
  const [item, setItem] = useState<Item | null>(null);
  const [otherParty, setOtherParty] = useState<User | null>(null);

  const isLender = loan.lenderId === currentUserId;

  useEffect(() => {
    const fetchData = async () => {
      const fetchedItem = await getItemById(loan.itemId);
      if (fetchedItem) setItem(fetchedItem);

      const otherPartyId = isLender ? loan.borrowerId : loan.lenderId;
      const fetchedUser = await getUserById(otherPartyId);
      if (fetchedUser) setOtherParty(fetchedUser);
    };
    fetchData();
  }, [loan, isLender, currentUserId]);

  if (!item || !otherParty) {
    return <div className="bg-white p-3 rounded-lg border-l-4 border-gray-200 animate-pulse h-20"></div>;
  }

  const { bg, text, border } = statusStyles[loan.status];

  const roleText = isLender
    ? (loan.status === LoanStatus.Requested ? 'Request from' : 'Lent to')
    : (loan.status === LoanStatus.Requested ? 'You requested' : 'Borrowed from');
  
  return (
    <div className={`bg-white p-3 rounded-lg border-l-4 ${border} shadow-sm transition-all duration-300 ${isNew ? 'ring-2 ring-indigo-500' : ''}`}>
        <div className="flex justify-between items-start">
            <div>
                <h4 className="font-bold text-base text-gray-800 truncate">{item.name}</h4>
                <p className="text-xs text-gray-600">
                    {roleText} <span className="font-semibold">{otherParty.name}</span>
                </p>
            </div>
            <span className={`px-2 py-0.5 text-xs font-bold rounded-full ${bg} ${text} flex-shrink-0`}>{loan.status}</span>
        </div>
        <div className="mt-2 flex gap-2 items-center">
            {loan.status === LoanStatus.Requested && isLender && (
              <>
                  <button className="text-xs bg-green-500 text-white font-semibold py-1 px-2 rounded-md hover:bg-green-600">
                      Approve
                  </button>
                  <button className="text-xs bg-gray-500 text-white font-semibold py-1 px-2 rounded-md hover:bg-gray-600">
                      Decline
                  </button>
              </>
            )}
            <button
                onClick={() => onOpenChat(loan)}
                className="ml-auto text-xs bg-gray-200 text-gray-700 font-semibold py-1 px-2 rounded-md hover:bg-gray-300 flex items-center gap-1 transition-colors"
            >
                <ChatIcon />
                <span>Chat</span>
            </button>
        </div>
    </div>
  );
};

export default LoanCard;