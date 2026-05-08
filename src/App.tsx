/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Book, 
  Home, 
  Calendar, 
  Heart, 
  Search, 
  Settings as SettingsIcon,
  ChevronLeft,
  Menu
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import HomeView from './components/HomeView';
import ReaderView from './components/ReaderView';
import PlansView from './components/PlansView';
import FavoritesView from './components/FavoritesView';
import { UserProgress } from './types';

type View = 'home' | 'reader' | 'plans' | 'favorites' | 'settings';

export default function App() {
  const [activeView, setActiveView] = useState<View>('home');
  const [currentReference, setCurrentReference] = useState<string>('John 1');
  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem('scripture_daily_progress');
    return saved ? JSON.parse(saved) : {
      completedChapters: [],
      planProgress: {},
      favorites: []
    };
  });

  useEffect(() => {
    localStorage.setItem('scripture_daily_progress', JSON.stringify(progress));
  }, [progress]);

  const navigateToReader = (ref: string) => {
    setCurrentReference(ref);
    setActiveView('reader');
  };

  const toggleFavorite = (ref: string) => {
    setProgress(prev => {
      const isFav = prev.favorites.includes(ref);
      return {
        ...prev,
        favorites: isFav 
          ? prev.favorites.filter(f => f !== ref) 
          : [...prev.favorites, ref]
      };
    });
  };

  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'reader', icon: Book, label: 'Bible' },
    { id: 'plans', icon: Calendar, label: 'Plans' },
    { id: 'favorites', icon: Heart, label: 'Life' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-parchment text-ink selection:bg-gold/30">
      {/* Top Header */}
      <header className="h-20 px-8 flex items-center justify-between border-b border-line sticky top-0 bg-parchment/90 backdrop-blur-md z-40">
        <div className="flex flex-col">
          <span className="ui-label mb-1">Volume II — Issue 124</span>
          <h1 className="editorial-header text-2xl tracking-tighter">Scripture Daily</h1>
        </div>
        <div className="flex items-center gap-6">
          <button className="p-2 hover:bg-ink/5 rounded-full transition-colors">
            <Search className="w-5 h-5 text-muted" />
          </button>
          <div className="w-[1px] h-4 bg-line" />
          <button className="p-2 hover:bg-ink/5 rounded-full transition-colors">
            <Menu className="w-5 h-5 text-muted" />
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 pb-32 overflow-x-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeView}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-4xl mx-auto px-8 py-12"
          >
            {activeView === 'home' && (
              <HomeView 
                onNavigateToReader={navigateToReader} 
                progress={progress} 
              />
            )}
            {activeView === 'reader' && (
              <ReaderView 
                initialReference={currentReference} 
                onReferenceChange={setCurrentReference}
                isFavorite={progress.favorites.includes(currentReference)}
                onToggleFavorite={() => toggleFavorite(currentReference)}
              />
            )}
            {activeView === 'plans' && (
              <PlansView 
                progress={progress} 
                onNavigateToReader={navigateToReader}
              />
            )}
            {activeView === 'favorites' && (
              <FavoritesView 
                favorites={progress.favorites} 
                onNavigateToReader={navigateToReader}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <nav className="h-16 border-t border-line bg-parchment/95 backdrop-blur-md px-12 fixed bottom-0 left-0 right-0 z-50">
        <div className="max-w-md mx-auto h-full flex items-center justify-between">
          {navItems.map((item) => (
            <button
              id={`nav-${item.id}`}
              key={item.id}
              onClick={() => setActiveView(item.id as View)}
              className={`relative transition-all ${
                activeView === item.id ? 'text-ink' : 'text-muted hover:text-ink'
              }`}
            >
              <span className={`ui-label text-[9px] ${activeView === item.id ? 'text-ink border-b-2 border-ink pb-1' : ''}`}>
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
