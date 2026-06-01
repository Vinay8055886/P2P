
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { User, Item, Loan, Conversation, NotificationData } from './types';
import * as mockApi from './services/mockApi';
import AddItemModal from './components/AddItemModal';
import EditItemModal from './components/EditItemModal';
import HomePage from './components/HomePage';
import SplashScreen from './components/SplashScreen';
import LoginPage from './components/LoginPage';
import BorrowRequestModal from './components/BorrowRequestModal';
import DashboardDropdown from './components/DashboardDropdown';
import ChatModal from './components/ChatModal';
import DashboardPage from './components/DashboardPage';
import BottomNav from './components/BottomNav';
import Notification from './components/Notification';
import NotificationDropdown from './components/NotificationDropdown';

const PlusIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
);

const BellIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
    </svg>
);

const ChevronDownIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" {...props}>
        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
);


const App: React.FC = () => {
  const [appState, setAppState] = useState<'splash' | 'login' | 'main'>('splash');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [userItems, setUserItems] = useState<Item[]>([]);
  const [userLoans, setUserLoans] = useState<Loan[]>([]);
  const [searchResults, setSearchResults] = useState<Item[]>([]);
  const [isDataLoading, setIsDataLoading] = useState(true);
  const [isSearching, setIsSearching] = useState(false);
  
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);
  const dashboardRef = useRef<HTMLDivElement>(null);
  
  // State for borrow request
  const [itemToBorrow, setItemToBorrow] = useState<Item | null>(null);
  const [ownerOfItemToBorrow, setOwnerOfItemToBorrow] = useState<User | null>(null);
  const [isSubmittingLoanRequest, setIsSubmittingLoanRequest] = useState(false);

  // State for editing an item
  const [itemToEdit, setItemToEdit] = useState<Item | null>(null);

  // State for chat
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [activeLoan, setActiveLoan] = useState<Loan | null>(null);
  const [activeConversation, setActiveConversation] = useState<Conversation | null>(null);
  const [chatPartner, setChatPartner] = useState<User | null>(null);

  // State for notifications
  const [notifications, setNotifications] = useState<NotificationData[]>([]);
  const [toastNotification, setToastNotification] = useState<NotificationData | null>(null);
  const [isNotificationDropdownOpen, setNotificationDropdownOpen] = useState(false);
  const notificationDropdownRef = useRef<HTMLDivElement>(null);
  const toastTimeoutRef = useRef<number | null>(null);

  // Routing state
  const [currentPage, setCurrentPage] = useState(window.location.hash || '#/');

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(window.location.hash || '#/');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);


  // Splash screen effect
  useEffect(() => {
    if (appState === 'splash') {
      const timer = setTimeout(() => setAppState('login'), 2000);
      return () => clearTimeout(timer);
    }
  }, [appState]);

  // Effect to close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
        if (dashboardRef.current && !dashboardRef.current.contains(event.target as Node)) {
            setIsDashboardOpen(false);
        }
        if (notificationDropdownRef.current && !notificationDropdownRef.current.contains(event.target as Node)) {
            setNotificationDropdownOpen(false);
        }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
        document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);


  const fetchUserLoans = useCallback(async () => {
    if (currentUser) {
        const loans = await mockApi.getLoansForUser(currentUser.id);
        setUserLoans(loans);
    }
  }, [currentUser]);


  // Fetch data after login
  useEffect(() => {
    if (appState === 'main' && currentUser) {
      const fetchInitialData = async () => {
        setIsDataLoading(true);
        try {
          const [items, initialSearch, loans] = await Promise.all([
            mockApi.getItemsByOwnerId(currentUser.id),
            mockApi.searchItems(currentUser, ''),
            mockApi.getLoansForUser(currentUser.id)
          ]);
          setUserItems(items);
          setSearchResults(initialSearch);
          setUserLoans(loans);
        } catch (err) {
          console.error("Failed to fetch initial data", err);
        } finally {
          setIsDataLoading(false);
        }
      };
      
      fetchInitialData();
    }
  }, [appState, currentUser]);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setIsAdmin(user.email === 'alice@p2p.com');
    setAppState('main');
  };
  
  const handleSignOut = () => {
      setCurrentUser(null);
      setIsAdmin(false);
      setAppState('login');
      setIsDashboardOpen(false);
      setNotificationDropdownOpen(false);
  };

  const handleSearch = useCallback(async () => {
    if (!currentUser) return;
    setIsSearching(true);
    const results = await mockApi.searchItems(currentUser, searchTerm);
    setSearchResults(results);
    setIsSearching(false);
  }, [currentUser, searchTerm]);
  
  const handleItemAdded = (newItem: Item) => {
    setUserItems(prev => [newItem, ...prev]);
    setSearchResults(prev => [newItem, ...prev]);
  }

  const handleOpenEditModal = (item: Item) => {
    setItemToEdit(item);
  };

  const handleCloseEditModal = () => {
    setItemToEdit(null);
  };

  const handleItemUpdated = (updatedItem: Item) => {
    setUserItems(prev => prev.map(item => item.id === updatedItem.id ? updatedItem : item));
    setSearchResults(prev => prev.map(item => item.id === updatedItem.id ? updatedItem : item));
    handleCloseEditModal();
  };
  
  // Handlers for borrow request flow
  const handleRequestBorrow = async (item: Item) => {
      if (currentUser?.id === item.ownerId) {
        handleOpenEditModal(item);
        return;
      }
      const owner = await mockApi.getUserById(item.ownerId);
      if (owner) {
          setItemToBorrow(item);
          setOwnerOfItemToBorrow(owner);
      } else {
          console.error("Could not find the owner for the item.");
      }
  };

  const handleCloseBorrowModal = () => {
      setItemToBorrow(null);
      setOwnerOfItemToBorrow(null);
  };

  const handleSubmitBorrowRequest = async (returnDate: string, message: string) => {
      if (!itemToBorrow || !currentUser) return;
      setIsSubmittingLoanRequest(true);
      try {
          const newLoan = await mockApi.requestLoan(
              itemToBorrow.id,
              currentUser.id,
              itemToBorrow.ownerId,
              returnDate,
              message
          );
          setUserLoans(prev => [newLoan, ...prev]);
          handleCloseBorrowModal();
      } catch (error) {
          console.error("Failed to submit loan request", error);
      } finally {
          setIsSubmittingLoanRequest(false);
      }
  };

  // Handlers for chat flow
  const handleOpenChat = async (loan: Loan) => {
    if (!currentUser) return;
    
    const otherPartyId = loan.lenderId === currentUser.id ? loan.borrowerId : loan.lenderId;
    
    try {
      const [convo, partner] = await Promise.all([
        mockApi.getConversationByLoanId(loan.id),
        mockApi.getUserById(otherPartyId),
      ]);

      if (convo && partner) {
        setActiveLoan(loan);
        setActiveConversation(convo);
        setChatPartner(partner);
        setIsChatOpen(true);
        setIsDashboardOpen(false);
        setNotificationDropdownOpen(false);
      } else {
        console.error("Failed to fetch chat details.");
      }
    } catch (error) {
      console.error("Error opening chat:", error);
    }
  };

  const handleCloseChat = () => {
    setIsChatOpen(false);
    setActiveLoan(null);
    setActiveConversation(null);
    setChatPartner(null);
  };

  const handleSendMessage = async (text: string) => {
    if (!activeLoan || !currentUser || !activeConversation) return;

    try {
      const newMessage = await mockApi.addMessageToConversation(activeLoan.id, currentUser.id, text);
      setActiveConversation(prev => {
        if (!prev) return null;
        return {
          ...prev,
          messages: [...prev.messages, newMessage]
        };
      });
    } catch (error) {
      console.error("Failed to send message:", error);
    }
  };

  // Handlers for notification flow
  const handleShowNotification = useCallback((data: Omit<NotificationData, 'isRead'>) => {
    if (toastTimeoutRef.current) {
        clearTimeout(toastTimeoutRef.current);
    }
    const newNotification: NotificationData = { ...data, isRead: false };
    
    setNotifications(prev => [newNotification, ...prev]);
    setToastNotification(newNotification);

    toastTimeoutRef.current = window.setTimeout(() => {
        setToastNotification(null);
    }, 6000);
  }, []);

  const handleCloseToastNotification = useCallback(() => {
    setToastNotification(null);
    if (toastTimeoutRef.current) {
        clearTimeout(toastTimeoutRef.current);
    }
  }, []);
  
  const handleToastNotificationClick = useCallback((notification: NotificationData) => {
    handleOpenChat(notification.loan);
    handleCloseToastNotification();
  }, [handleCloseToastNotification]);
  
  const handleToggleNotificationDropdown = () => {
    setNotificationDropdownOpen(prev => {
        const isOpening = !prev;
        if (isOpening) {
            setNotifications(currentNotifications => 
                currentNotifications.map(n => ({ ...n, isRead: true }))
            );
        }
        return isOpening;
    });
  };

  const handleNotificationItemClick = (notification: NotificationData) => {
    handleOpenChat(notification.loan);
  };

  const hasUnreadNotifications = notifications.some(n => !n.isRead);

  const renderPage = () => {
    if (isDataLoading) {
      return (
        <div className="flex items-center justify-center p-10">
            <svg aria-hidden="true" className="w-8 h-8 text-gray-200 animate-spin fill-indigo-600" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor"/><path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0492C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill"/></svg>
        </div>
      );
    }
    switch(currentPage) {
        case '#/dash':
            return <DashboardPage 
                        currentUser={currentUser!} 
                        userItems={userItems} 
                        userLoans={userLoans}
                        onLoanUpdate={fetchUserLoans}
                        onOpenChat={handleOpenChat}
                        onShowNotification={handleShowNotification}
                        onEditItem={handleOpenEditModal}
                    />;
        case '#/':
        default:
            return <HomePage 
                searchResults={searchResults}
                isSearching={isSearching}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                onSearch={handleSearch}
                onRequestBorrow={handleRequestBorrow}
                currentUser={currentUser}
                onEditItem={handleOpenEditModal}
            />;
    }
  };

  if (appState === 'splash') {
    return <SplashScreen />;
  }

  if (appState === 'login') {
    return <LoginPage onLogin={handleLogin} />;
  }

  if (!currentUser) {
    return <div className="min-h-screen flex items-center justify-center bg-gray-100 text-gray-800">Something went wrong. Please refresh the page.</div>;
  }
  
  const chatItem = userItems.find(item => item.id === activeLoan?.itemId) || searchResults.find(item => item.id === activeLoan?.itemId);

  return (
    <div className="min-h-screen bg-gray-50">
        {isModalOpen && <AddItemModal onClose={() => setIsModalOpen(false)} onItemAdded={handleItemAdded} currentUserId={currentUser.id}/>}
        
        {itemToEdit && (
            <EditItemModal 
                itemToEdit={itemToEdit}
                onClose={handleCloseEditModal}
                onItemUpdated={handleItemUpdated}
            />
        )}

        {itemToBorrow && ownerOfItemToBorrow && (
            <BorrowRequestModal 
                item={itemToBorrow}
                owner={ownerOfItemToBorrow}
                onClose={handleCloseBorrowModal}
                onSubmit={handleSubmitBorrowRequest}
                isSubmitting={isSubmittingLoanRequest}
            />
        )}

        {isChatOpen && (
            <ChatModal
                conversation={activeConversation}
                currentUser={currentUser}
                otherUser={chatPartner}
                item={chatItem || null}
                onClose={handleCloseChat}
                onSendMessage={handleSendMessage}
            />
        )}
        
        {toastNotification && (
          <Notification
            item={toastNotification.item}
            user={toastNotification.user}
            message={toastNotification.messageText}
            onClick={() => handleToastNotificationClick(toastNotification)}
            onClose={handleCloseToastNotification}
          />
        )}


        <header className="bg-white shadow-md sticky top-0 z-30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center py-3">
                    {/* Left Side: Logo */}
                    <h1 className="text-2xl font-bold text-indigo-600">
                        P2P
                    </h1>

                    {/* Right Side: Actions */}
                    <div className="flex items-center space-x-2 sm:space-x-4">
                        <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 bg-indigo-600 text-white font-bold py-2 px-3 sm:px-4 rounded-lg hover:bg-indigo-700 transition-colors duration-300">
                            <PlusIcon /> <span className="hidden sm:inline">Add Item</span>
                        </button>
                        
                        {/* Notification Bell */}
                        <div className="relative" ref={notificationDropdownRef}>
                            <button 
                                onClick={handleToggleNotificationDropdown} 
                                className="relative p-2 rounded-full hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors"
                                aria-label="Notifications"
                            >
                                <BellIcon />
                                {hasUnreadNotifications && (
                                    <span className="absolute top-1.5 right-1.5 block h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white"></span>
                                )}
                            </button>
                             {isNotificationDropdownOpen && (
                                <NotificationDropdown 
                                    notifications={notifications} 
                                    onNotificationClick={handleNotificationItemClick}
                                    onClose={() => setNotificationDropdownOpen(false)}
                                />
                             )}
                        </div>

                        {/* Dashboard Dropdown Trigger */}
                        <div className="relative" ref={dashboardRef}>
                            <button 
                                onClick={() => setIsDashboardOpen(prev => !prev)} 
                                className="flex items-center space-x-2 p-1 rounded-full hover:bg-gray-100 transition-colors"
                                aria-expanded={isDashboardOpen}
                                aria-haspopup="true"
                            >
                                <img src={currentUser.avatarUrl} alt={currentUser.name} className="w-10 h-10 rounded-full border-2 border-transparent group-hover:border-indigo-200" />
                                <ChevronDownIcon className={`h-5 w-5 text-gray-500 transition-transform hidden sm:block ${isDashboardOpen ? 'rotate-180' : ''}`} />
                            </button>
                            {isDashboardOpen && (
                                <DashboardDropdown 
                                    currentUser={currentUser}
                                    userItems={userItems}
                                    userLoans={userLoans}
                                    onClose={() => setIsDashboardOpen(false)}
                                    onSignOut={handleSignOut}
                                    onOpenChat={handleOpenChat}
                                />
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </header>
        
        {renderPage()}

        <BottomNav currentPage={currentPage} />
    </div>
  );
};

export default App;
