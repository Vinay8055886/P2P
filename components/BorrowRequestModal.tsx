
import React, { useState, useEffect } from 'react';
import { Item, User } from '../types';

interface BorrowRequestModalProps {
  item: Item;
  owner: User;
  onClose: () => void;
  onSubmit: (returnDate: string, message: string) => void;
  isSubmitting: boolean;
}

const LoadingSpinner: React.FC = () => (
    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);


const BorrowRequestModal: React.FC<BorrowRequestModalProps> = ({ item, owner, onClose, onSubmit, isSubmitting }) => {
  const getDefaultReturnDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  const [returnDate, setReturnDate] = useState(getDefaultReturnDate());
  const [message, setMessage] = useState('');
  const [duration, setDuration] = useState(1);
  const [totalCost, setTotalCost] = useState(item.dailyRentalCost);
  
  const minReturnDate = getDefaultReturnDate();

  useEffect(() => {
    if (returnDate) {
      const startDate = new Date();
      startDate.setHours(0, 0, 0, 0); // Normalize to the beginning of today
      const endDate = new Date(returnDate);
      endDate.setHours(0, 0, 0, 0); // Normalize to the beginning of the return day

      if (endDate < startDate) {
        setDuration(0);
        setTotalCost(0);
        return;
      }

      const differenceInTime = endDate.getTime() - startDate.getTime();
      // Calculate days inclusively. e.g., borrowing today and returning tomorrow is 2 days.
      const differenceInDays = Math.ceil(differenceInTime / (1000 * 3600 * 24)) + 1;
      const calculatedDuration = Math.max(1, differenceInDays);

      setDuration(calculatedDuration);
      setTotalCost(calculatedDuration * item.dailyRentalCost);
    }
  }, [returnDate, item.dailyRentalCost]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(returnDate, message);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md m-4 transform transition-all animate-fade-in-up">
        <div className="flex justify-between items-center mb-4">
             <h2 className="text-2xl font-bold text-gray-900">Request to Borrow</h2>
             <button onClick={onClose} className="text-gray-400 hover:text-gray-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
             </button>
        </div>
        
        <div className="flex items-start p-3 mb-4 bg-gray-50 rounded-lg">
            <img src={item.imageUrl} alt={item.name} className="w-20 h-20 rounded-md object-cover mr-4 flex-shrink-0" />
            <div className="flex-grow">
                <div className="flex justify-between items-start gap-2">
                    <h3 className="text-lg font-bold text-gray-900 flex-grow">{item.name}</h3>
                    <div className="text-right">
                        <span className="text-lg font-bold text-gray-800 flex-shrink-0 whitespace-nowrap">₹{item.dailyRentalCost}</span>
                        <p className="text-xs text-gray-500 -mt-1">/ day</p>
                    </div>
                </div>
                <p className="text-sm text-gray-600">from <span className="font-semibold">{owner.name}</span></p>
            </div>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="returnDate" className="block text-sm font-medium text-gray-700">Proposed Return Date</label>
            <input 
              type="date" 
              id="returnDate" 
              value={returnDate} 
              onChange={(e) => setReturnDate(e.target.value)} 
              min={minReturnDate}
              className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-gray-900" 
              required 
            />
          </div>
          
          <div className="p-3 mb-4 bg-indigo-50 rounded-lg">
            <h4 className="text-sm font-semibold text-gray-800 mb-2">Cost Summary</h4>
            <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                    <span className="text-gray-600">Daily Rate</span>
                    <span className="font-medium text-gray-900">₹{item.dailyRentalCost.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-gray-600">Duration</span>
                    <span className="font-medium text-gray-900">{duration} {duration > 1 ? 'days' : 'day'}</span>
                </div>
                <div className="flex justify-between border-t border-indigo-200 pt-1 mt-1">
                    <span className="font-semibold text-gray-800">Total Rental Cost</span>
                    <span className="font-bold text-indigo-600 text-base">₹{totalCost.toFixed(2)}</span>
                </div>
            </div>
            <p className="text-xs text-gray-500 mt-3">
                A refundable deposit of <span className="font-semibold">₹{item.replacementCost}</span> will be held.
            </p>
          </div>

          <div className="mb-6">
             <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message to {owner.name} (Optional)</label>
             <textarea 
                id="message" 
                value={message} 
                onChange={(e) => setMessage(e.target.value)} 
                rows={3} 
                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-gray-900" 
                placeholder={`e.g., "Hi ${owner.name}, I'd love to borrow this for a weekend project!"`}
             ></textarea>
          </div>

          <div className="flex justify-end gap-3">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">Cancel</button>
            <button type="submit" disabled={isSubmitting} className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:bg-indigo-400 flex items-center">
                {isSubmitting && <LoadingSpinner />}
                Send Request
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BorrowRequestModal;