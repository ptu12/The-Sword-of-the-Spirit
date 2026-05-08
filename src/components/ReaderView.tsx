import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Bookmark, BookmarkCheck, Loader2, Library } from 'lucide-react';
import { getChapter, BIBLES_BOOKS, BOOK_CHAPTERS } from '../services/bibleService';
import { BibleChapter } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import BookSelector from './BookSelector';

interface ReaderViewProps {
  initialReference: string;
  onReferenceChange: (ref: string) => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

export default function ReaderView({ 
  initialReference, 
  onReferenceChange,
  isFavorite,
  onToggleFavorite
}: ReaderViewProps) {
  const [chapter, setChapter] = useState<BibleChapter | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showSelector, setShowSelector] = useState(false);

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await getChapter(initialReference);
        setChapter(data);
      } catch (err) {
        setError('Failed to load scripture. Please try again.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [initialReference]);

  const handleNext = () => {
    if (!chapter) return;
    const parts = initialReference.split(' ');
    const chStr = parts.pop()!;
    const book = parts.join(' ');
    const ch = parseInt(chStr);
    const maxChapters = BOOK_CHAPTERS[book] || 1;
    
    if (ch < maxChapters) {
      onReferenceChange(`${book} ${ch + 1}`);
    } else {
      const bookIndex = BIBLES_BOOKS.indexOf(book);
      if (bookIndex < BIBLES_BOOKS.length - 1) {
        onReferenceChange(`${BIBLES_BOOKS[bookIndex + 1]} 1`);
      }
    }
  };

  const handlePrev = () => {
    if (!chapter) return;
    const parts = initialReference.split(' ');
    const chStr = parts.pop()!;
    const book = parts.join(' ');
    const ch = parseInt(chStr);
    
    if (ch > 1) {
      onReferenceChange(`${book} ${ch - 1}`);
    } else {
      const bookIndex = BIBLES_BOOKS.indexOf(book);
      if (bookIndex > 0) {
        const prevBook = BIBLES_BOOKS[bookIndex - 1];
        onReferenceChange(`${prevBook} ${BOOK_CHAPTERS[prevBook]}`);
      }
    }
  };

  const handleSelectReference = (ref: string) => {
    onReferenceChange(ref);
    setShowSelector(false);
  };

  if (loading && !showSelector) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4">
        <Loader2 className="w-8 h-8 animate-spin text-ink/20" />
        <p className="text-sm font-medium text-ink/40 uppercase tracking-widest">Opening the scroll...</p>
      </div>
    );
  }

  return (
    <div className="max-w-screen-md mx-auto">
      {showSelector && (
        <BookSelector 
          onSelect={handleSelectReference} 
          onClose={() => setShowSelector(false)} 
        />
      )}

      <div className="flex flex-col items-center mb-16 border-b border-line pb-8">
        <div 
          className="text-center cursor-pointer hover:bg-sidebar/50 px-8 py-4 transition-colors group"
          onClick={() => setShowSelector(true)}
        >
          <p className="ui-label text-muted mb-2 group-hover:text-ink transition-colors">Select Scripture — KJV</p>
          <h2 className="editorial-header text-4xl lg:text-6xl flex items-center justify-center gap-4">
            {chapter?.reference} <Library className="w-6 h-6 text-line group-hover:text-ink transition-colors" />
          </h2>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={chapter?.reference}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="scripture-text leading-[2.2] text-xl lg:text-2xl text-ink/90"
        >
          {chapter?.verses.map((v, i) => (
            <span key={`${v.chapter}-${v.verse}`} className={`mb-6 inline group relative ${i === 0 ? 'first-letter:text-7xl first-letter:font-bold first-letter:float-left first-letter:mr-4 first-letter:mt-2 first-letter:text-ink' : ''}`}>
              <sup className="text-[11px] ui-label text-muted/40 mr-2 group-hover:text-ink transition-colors font-sans">
                {v.verse}
              </sup>
              <span className="selection:bg-ink selection:text-parchment">
                {v.text}
              </span>
              {" "}
            </span>
          ))}
        </motion.div>
      </AnimatePresence>

      <div className="mt-24 pt-12 border-t border-line flex justify-between items-center bg-sidebar/30 -mx-8 px-8 py-8">
         <button onClick={handlePrev} className="ui-label text-muted hover:text-ink transition-colors flex items-center gap-3">
           <ChevronLeft className="w-4 h-4" /> Previous
         </button>
         <div className="flex-1 text-center hidden sm:block">
           <span className="ui-label text-[9px] opacity-40 italic font-normal">Selah — Pause and Consider</span>
         </div>
         <button onClick={handleNext} className="ui-label text-muted hover:text-ink transition-colors flex items-center gap-3">
           Next <ChevronRight className="w-4 h-4" />
         </button>
      </div>
    </div>
  );
}
