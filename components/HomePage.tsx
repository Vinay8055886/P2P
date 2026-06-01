
import React, { useMemo } from 'react';
import { Item, User } from '../types';
import ItemCard from './ItemCard';

interface HomePageProps {
  searchResults: Item[];
  isSearching: boolean;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  onSearch: () => void;
  onRequestBorrow: (item: Item) => void;
  currentUser: User | null;
  onEditItem: (item: Item) => void;
}

const SearchIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
);

const HomePage: React.FC<HomePageProps> = ({
  searchResults,
  isSearching,
  searchTerm,
  setSearchTerm,
  onSearch,
  onRequestBorrow,
  currentUser,
  onEditItem,
}) => {
  const hasActiveSearch = searchTerm.trim() !== '';

  const groupedItems = useMemo(() => {
    if (hasActiveSearch) return null;
    
    return searchResults.reduce((acc, item) => {
      const category = item.category || 'Uncategorized';
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(item);
      return acc;
    }, {} as Record<string, Item[]>);
  }, [searchResults, hasActiveSearch]);

  const renderContent = () => {
    if (isSearching) {
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="h-[450px] bg-white rounded-xl shadow-lg animate-pulse"
            ></div>
          ))}
        </div>
      );
    }

    if (searchResults.length === 0) {
      return (
        <div className="text-center py-16 bg-white rounded-xl shadow-lg">
          <h3 className="text-xl font-semibold text-gray-800">No Items Found</h3>
          <p className="text-gray-600 mt-2">
            Try adjusting your search terms or browse the categories.
          </p>
        </div>
      );
    }

    if (hasActiveSearch) {
      return (
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Search Results for "{searchTerm}"
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {searchResults.map((item) => (
              <ItemCard key={item.id} item={item} onRequestBorrow={onRequestBorrow} currentUser={currentUser} onEditItem={onEditItem} />
            ))}
          </div>
        </section>
      );
    }

    return (
      <div className="space-y-12">
        {groupedItems &&
          Object.keys(groupedItems)
            .sort()
            .map((category) => (
              <section key={category}>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  {category}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {groupedItems[category].map((item) => (
                    <ItemCard key={item.id} item={item} onRequestBorrow={onRequestBorrow} currentUser={currentUser} onEditItem={onEditItem} />
                  ))}
                </div>
              </section>
            ))}
      </div>
    );
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24 lg:py-8">
      {/* Search Bar section */}
      <section className="mb-8">
        <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <SearchIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input
                type="text"
                placeholder="Search for tools, outdoor gear, electronics..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && onSearch()}
                className="block w-full pl-12 pr-4 py-3 bg-white border border-gray-300 rounded-full leading-5 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
        </div>
      </section>
      
      {renderContent()}
    </main>
  );
};

export default HomePage;
