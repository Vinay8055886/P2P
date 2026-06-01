
import React, { useState, useEffect } from 'react';
import { Item, User } from '../types';
import { getUserById } from '../services/mockApi';
import TrustScore from './TrustScore';

interface ItemCardProps {
  item: Item;
  onRequestBorrow: (item: Item) => void;
  currentUser: User | null;
  onEditItem: (item: Item) => void;
}

const LocationIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 inline-block text-gray-400" viewBox="0 0 20 20" fill="currentColor" {...props}>
        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
    </svg>
);

const PencilIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" {...props}>
        <path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" />
        <path fillRule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clipRule="evenodd" />
    </svg>
);


const ItemCard: React.FC<ItemCardProps> = ({ item, onRequestBorrow, currentUser, onEditItem }) => {
  const [owner, setOwner] = useState<User | null>(null);
  const isAdmin = currentUser?.email === 'alice@p2p.com';
  const isOwner = currentUser?.id === item.ownerId;

  useEffect(() => {
    const fetchOwner = async () => {
      const user = await getUserById(item.ownerId);
      if (user) setOwner(user);
    };
    fetchOwner();
  }, [item.ownerId]);

  if (!owner) {
    return (
        <div className="bg-white rounded-lg shadow-md animate-pulse">
            <div className="h-56 bg-gray-200 rounded-t-lg"></div>
            <div className="p-4">
                <div className="h-6 mt-2 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 mt-2 bg-gray-200 rounded w-1/2"></div>
                <div className="h-20 mt-4 bg-gray-200 rounded"></div>
            </div>
        </div>
    );
  }
  
  const handleBorrowClick = () => {
    if (isOwner) {
        onEditItem(item);
    } else {
        onRequestBorrow(item);
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col group transition-shadow duration-300 hover:shadow-2xl">
      <div className="relative group">
        <img src={item.imageUrl} alt={item.name} className="w-full h-56 object-cover" />
        <span className="absolute top-2 right-2 inline-block bg-indigo-100 text-indigo-600 text-xs font-semibold px-2.5 py-1 rounded-full">{item.category}</span>
        {(isAdmin || isOwner) && (
            <button
                onClick={() => onEditItem(item)}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-3 rounded-full bg-black bg-opacity-50 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
                aria-label={`Edit ${item.name}`}
            >
                <PencilIcon className="h-6 w-6" />
            </button>
        )}
      </div>
      
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-start gap-2">
            <h3 className="text-xl font-bold text-gray-900 truncate flex-grow">{item.name}</h3>
            <div className="text-right">
              <span className="text-lg font-bold text-gray-800 flex-shrink-0">₹{item.dailyRentalCost}</span>
              <p className="text-xs text-gray-500 -mt-1">/ day</p>
            </div>
        </div>
        <p className="text-gray-700 text-sm mt-1 h-16 overflow-hidden flex-grow">{item.description}</p>
        
        <div className="mt-4 pt-4 border-t border-gray-200">
             <div className="flex items-center mb-3">
                <img src={owner.avatarUrl} alt={owner.name} className="w-10 h-10 rounded-full mr-3"/>
                <div>
                    <p className="font-semibold text-gray-800">{owner.name}</p>
                    <p className="text-xs text-gray-500 flex items-center"><LocationIcon /> {owner.fuzzyLocation}</p>
                </div>
            </div>
            <TrustScore score={owner.trustScore} />
        </div>
      </div>
       <div className="p-4 bg-gray-50 border-t border-gray-200">
         <button 
            onClick={handleBorrowClick}
            className={`w-full text-white font-bold py-2.5 px-4 rounded-lg transition-all duration-300 transform group-hover:scale-105 ${isOwner ? 'bg-gray-600 hover:bg-gray-700' : 'bg-indigo-600 hover:bg-indigo-700'}`}>
            {isOwner ? 'Edit Your Item' : 'Request to Borrow'}
        </button>
       </div>
    </div>
  );
};

export default React.memo(ItemCard);