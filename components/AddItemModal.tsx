
import React, { useState, useRef } from 'react';
import { generateItemDescription, generateItemImage } from '../services/geminiService';
import { Item } from '../types';
import { addItem } from '../services/mockApi';

interface AddItemModalProps {
  onClose: () => void;
  onItemAdded: (item: Item) => void;
  currentUserId: string;
}

const LoadingSpinner: React.FC<{ textColor?: string }> = ({ textColor = "text-white" }) => (
    <svg className={`animate-spin -ml-1 mr-3 h-5 w-5 ${textColor}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);

const ImageLoadingSpinner: React.FC = () => (
    <svg className="animate-spin h-8 w-8 text-indigo-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);


const AddItemModal: React.FC<AddItemModalProps> = ({ onClose, onItemAdded, currentUserId }) => {
  const [itemName, setItemName] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [replacementCost, setReplacementCost] = useState('');
  const [dailyRentalCost, setDailyRentalCost] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [isGeneratingDesc, setIsGeneratingDesc] = useState(false);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file (e.g., JPG, PNG, GIF).');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleGenerateDesc = async () => {
    if (!itemName) {
      alert("Please enter an item name first.");
      return;
    }
    setIsGeneratingDesc(true);
    try {
      const generatedDesc = await generateItemDescription(itemName);
      setDescription(generatedDesc);
    } catch (error) {
      console.error(error);
    } finally {
      setIsGeneratingDesc(false);
    }
  };
  
  const handleGenerateImage = async () => {
    if (!itemName) {
      alert("Please enter an item name first to generate an image.");
      return;
    }
    setIsGeneratingImage(true);
    setImageUrl(''); // Clear previous image
    try {
      const generatedImageUrl = await generateItemImage(itemName);
      setImageUrl(generatedImageUrl);
    } catch (error) {
      console.error("Failed to generate image", error);
    } finally {
      setIsGeneratingImage(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageUrl) {
        alert("Please add an image for the item.");
        return;
    }
    setIsSubmitting(true);
    const newItemData = {
        name: itemName,
        category,
        description,
        replacementCost: parseFloat(replacementCost) || 0,
        dailyRentalCost: parseFloat(dailyRentalCost) || 0,
        ownerId: currentUserId,
        imageUrl,
    };
    try {
        const addedItem = await addItem(newItemData);
        onItemAdded(addedItem);
        onClose();
    } catch (error) {
        console.error("Failed to add item", error);
    } finally {
        setIsSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md m-4">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Add a New Item</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="itemName" className="block text-sm font-medium text-gray-700">Item Name</label>
            <input type="text" id="itemName" value={itemName} onChange={(e) => setItemName(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-gray-900" required />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Item Image</label>
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileSelect}
                className="hidden"
                accept="image/*"
              />
             <div
                className="mt-1 w-full h-48 bg-gray-100 rounded-md flex items-center justify-center border-2 border-dashed relative group cursor-pointer hover:border-indigo-500 transition-colors"
                onClick={triggerFileSelect}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && triggerFileSelect()}
                role="button"
                tabIndex={0}
                aria-label="Upload item image"
            >
                {isGeneratingImage && (
                    <div className="absolute inset-0 bg-white bg-opacity-80 flex flex-col items-center justify-center rounded-md z-10">
                        <ImageLoadingSpinner />
                        <span className="mt-2 text-sm text-gray-600">Generating image...</span>
                    </div>
                )}
                {imageUrl && !isGeneratingImage ? (
                  <>
                    <img src={imageUrl} alt={itemName || 'Item preview'} className="w-full h-full object-cover rounded-md" />
                     <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all flex items-center justify-center">
                        <p className="text-white font-bold opacity-0 group-hover:opacity-100">Click to change image</p>
                    </div>
                  </>
                ) : !isGeneratingImage && (
                    <div className="text-center text-gray-500 p-4">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                        <p className="text-sm mt-2 font-semibold text-gray-700">Click to upload an image</p>
                        <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                    </div>
                )}
            </div>
             <button 
                  type="button" 
                  onClick={handleGenerateImage} 
                  disabled={!itemName || isGeneratingImage} 
                  className="mt-2 w-full flex items-center justify-center gap-1.5 bg-gray-200 text-gray-800 text-sm font-semibold py-2 px-3 rounded-md hover:bg-indigo-100 transition-all disabled:bg-gray-100 disabled:text-gray-500 disabled:cursor-not-allowed"
              >
                  {isGeneratingImage ? <LoadingSpinner textColor="text-gray-800"/> : 
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
                  }
                  <span>
                      {isGeneratingImage ? 'Generating...' : 'Or Generate with AI'}
                  </span>
              </button>
          </div>
          
          <div className="mb-4">
            <label htmlFor="category" className="block text-sm font-medium text-gray-700">Category</label>
            <input type="text" id="category" value={category} onChange={(e) => setCategory(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-gray-900" placeholder="e.g., Tools, Kitchen, Outdoor" required/>
          </div>
          <div className="mb-4">
            <div className="flex justify-between items-center">
                <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
                <button type="button" onClick={handleGenerateDesc} disabled={isGeneratingDesc || !itemName} className="flex items-center text-xs bg-gray-200 text-indigo-600 px-2 py-1 rounded-md hover:bg-indigo-200 disabled:opacity-50">
                    {isGeneratingDesc ? <LoadingSpinner textColor="text-indigo-600"/> : '✨'} Generate with AI
                </button>
            </div>
            <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} rows={3} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-gray-900" required></textarea>
          </div>
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <label htmlFor="dailyRentalCost" className="block text-sm font-medium text-gray-700">Daily Rental Cost (₹)</label>
              <input type="number" id="dailyRentalCost" value={dailyRentalCost} onChange={(e) => setDailyRentalCost(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-gray-900" placeholder="e.g., 500" required />
            </div>
            <div>
              <label htmlFor="replacementCost" className="block text-sm font-medium text-gray-700">Replacement Deposit (₹)</label>
              <input type="number" id="replacementCost" value={replacementCost} onChange={(e) => setReplacementCost(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-gray-900" placeholder="e.g., 5000" required />
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">Cancel</button>
            <button type="submit" disabled={isSubmitting || isGeneratingImage} className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:bg-indigo-400 flex items-center">
                {isSubmitting && <LoadingSpinner />}
                Add Item
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddItemModal;