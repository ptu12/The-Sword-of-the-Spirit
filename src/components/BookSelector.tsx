import React from 'react';
import { BIBLES_BOOKS, BOOK_CHAPTERS } from '../services/bibleService';
import { X } from 'lucide-react';
import { motion } from 'motion/react';

interface BookSelectorProps {
  onSelect: (ref: string) => void;
  onClose: () => void;
}

export default function BookSelector({ onSelect, onClose }: BookSelectorProps) {
  const [selectedBook, setSelectedBook] = React.useState<string | null>(null);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-parchment z-[100] overflow-hidden flex flex-col"
    >
      <header className="h-16 px-6 flex items-center justify-between border-b border-ink/5">
        <h2 className="font-serif text-xl font-bold">
          {selectedBook ? selectedBook : 'Select a Book'}
        </h2>
        <button onClick={onClose} className="p-2 -mr-2">
          <X className="w-6 h-6" />
        </button>
      </header>

      <div className="flex-1 overflow-y-auto p-6">
        {!selectedBook ? (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {BIBLES_BOOKS.map((book) => (
              <button
                key={book}
                onClick={() => setSelectedBook(book)}
                className="p-4 bg-white border border-ink/5 rounded-2xl text-left hover:border-gold transition-colors group"
              >
                <p className="font-serif text-lg font-bold group-hover:text-gold transition-colors">{book}</p>
                <p className="text-[10px] uppercase font-bold tracking-widest text-ink/40">
                  {BOOK_CHAPTERS[book]} Chapters
                </p>
              </button>
            ))}
          </div>
        ) : (
          <div className="space-y-6">
             <button 
                onClick={() => setSelectedBook(null)}
                className="text-xs uppercase font-bold tracking-widest text-gold mb-4"
              >
                ← Back to Books
              </button>
            <div className="grid grid-cols-5 gap-3">
              {Array.from({ length: BOOK_CHAPTERS[selectedBook] }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => onSelect(`${selectedBook} ${i + 1}`)}
                  className="aspect-square flex items-center justify-center bg-white border border-ink/5 rounded-xl font-bold hover:border-gold hover:text-gold transition-all"
                >
                  {i + 1}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
