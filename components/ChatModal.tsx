import React, { useState, useRef, useEffect } from 'react';
import { Conversation, User, Item } from '../types';

interface ChatModalProps {
  conversation: Conversation | null;
  currentUser: User;
  otherUser: User | null;
  item: Item | null;
  onClose: () => void;
  onSendMessage: (text: string) => void;
}

const ChatModal: React.FC<ChatModalProps> = ({ conversation, currentUser, otherUser, item, onClose, onSendMessage }) => {
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [conversation?.messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim()) {
      onSendMessage(newMessage.trim());
      setNewMessage('');
    }
  };

  if (!otherUser || !item) {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center">
            <div className="bg-white rounded-lg p-6">
                 <svg aria-hidden="true" className="w-8 h-8 text-gray-200 animate-spin fill-indigo-600" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor"/><path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0492C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill"/></svg>
            </div>
        </div>
    );
  }
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-end sm:items-center">
      <div className="bg-white rounded-t-lg sm:rounded-lg shadow-xl w-full max-w-lg h-[80vh] sm:h-[70vh] flex flex-col animate-fade-in-up">
        {/* Header */}
        <div className="flex items-center p-3 border-b border-gray-200 flex-shrink-0">
          <img src={item.imageUrl} alt={item.name} className="w-12 h-12 rounded-md object-cover mr-3" />
          <div className="flex-grow">
            <h3 className="font-bold text-gray-800">{item.name}</h3>
            <p className="text-sm text-gray-600">Chat with <span className="font-semibold">{otherUser.name}</span></p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-2 rounded-full transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Messages */}
        <div className="flex-grow p-4 overflow-y-auto bg-gray-50">
          {conversation?.messages.length === 0 && (
              <div className="text-center text-sm text-gray-500 mt-4">
                  No messages yet. Start the conversation!
              </div>
          )}
          {conversation?.messages.map((message) => {
            const isCurrentUser = message.senderId === currentUser.id;
            return (
              <div key={message.id} className={`flex items-end mb-3 ${isCurrentUser ? 'justify-end' : 'justify-start'}`}>
                {!isCurrentUser && (
                   <img src={otherUser.avatarUrl} alt={otherUser.name} className="w-8 h-8 rounded-full mr-2 self-start" />
                )}
                <div className={`px-4 py-2 rounded-2xl max-w-xs md:max-w-md ${isCurrentUser ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-gray-200 text-gray-800 rounded-bl-none'}`}>
                  <p className="text-sm">{message.text}</p>
                </div>
                 {isCurrentUser && (
                   <img src={currentUser.avatarUrl} alt={currentUser.name} className="w-8 h-8 rounded-full ml-2 self-start" />
                )}
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-3 border-t border-gray-200 bg-white">
          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type your message..."
              className="flex-grow px-4 py-2 bg-gray-100 border border-transparent text-gray-900 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              autoFocus
            />
            <button type="submit" className="bg-indigo-600 text-white rounded-full p-2 hover:bg-indigo-700 transition-colors flex-shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 transform rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChatModal;