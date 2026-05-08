import React, { useState, useEffect } from 'react';
import { Sparkles, Calendar, ArrowRight, Loader2, Play } from 'lucide-react';
import { getRandomVerse } from '../services/bibleService';
import { generateDevotional, generateVerseImage } from '../services/geminiService';
import { BibleChapter, Devotional, UserProgress } from '../types';
import { motion } from 'motion/react';
import DevotionalCard from './DevotionalCard';

interface HomeViewProps {
  onNavigateToReader: (ref: string) => void;
  progress: UserProgress;
}

export default function HomeView({ onNavigateToReader, progress }: HomeViewProps) {
  const [dailyVerse, setDailyVerse] = useState<BibleChapter | null>(null);
  const [verseImage, setVerseImage] = useState<string | undefined>(undefined);
  const [devotional, setDevotional] = useState<Devotional | null>(null);
  const [loadingDevotional, setLoadingDevotional] = useState(false);

  useEffect(() => {
    async function init() {
      try {
        const verse = await getRandomVerse();
        setDailyVerse(verse);
        
        // Load image in background
        generateVerseImage(verse.reference).then(setVerseImage);
      } catch (err) {
        console.error("Failed to load daily verse", err);
      }
    }
    init();
  }, []);

  const handleGenerateDevotional = async () => {
    if (!dailyVerse) return;
    setLoadingDevotional(true);
    try {
      const dev = await generateDevotional(dailyVerse.reference, dailyVerse.text);
      setDevotional(dev);
    } catch (err) {
      console.error("Failed to generate devotional", err);
    } finally {
      setLoadingDevotional(false);
    }
  };

  return (
    <div className="space-y-20">
      {/* Welcome Section */}
      <section className="flex items-center gap-6">
        <span className="text-8xl font-serif font-bold text-line/40">01</span>
        <div className="flex-1 space-y-1">
          <p className="ui-label text-muted">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </p>
          <h1 className="editorial-header text-5xl text-ink">The Quietness of Grace</h1>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 border-t border-line pt-12">
        {/* Daily Verse Section */}
        <section className="md:col-span-12 lg:col-span-5 space-y-8">
          <div className="flex items-center gap-4">
             <span className="ui-label">Daily Verse</span>
             <div className="flex-1 h-[1px] bg-line" />
          </div>
          
          <div className="relative group overflow-hidden rounded-sm bg-sidebar p-8">
            {verseImage && (
              <img 
                src={verseImage} 
                alt="Atmospheric" 
                className="absolute inset-0 w-full h-full object-cover opacity-20 grayscale group-hover:scale-105 transition-transform duration-1000"
              />
            )}
            <div className="relative z-10 space-y-6">
              <blockquote className="space-y-6">
                <p className="font-serif text-2xl font-light italic leading-snug text-ink/90">
                  "{dailyVerse?.text.trim()}"
                </p>
                <cite className="block ui-label text-muted not-italic">
                  — {dailyVerse?.reference}
                </cite>
              </blockquote>

              <button 
                onClick={() => dailyVerse && onNavigateToReader(dailyVerse.reference)}
                className="w-full bg-ink text-parchment ui-label text-[10px] py-4 hover:bg-ink/80 transition-all"
              >
                Open Scripture
              </button>
            </div>
          </div>
        </section>

        {/* Reflection Pillar */}
        <div className="md:col-span-12 lg:col-span-7 space-y-8">
          <div className="flex items-center gap-4">
             <span className="ui-label">Reflection</span>
             <div className="flex-1 h-[1px] bg-line" />
          </div>

          {devotional ? (
            <DevotionalCard devotional={devotional} />
          ) : (
            <div className="space-y-6">
              <p className="font-serif text-xl leading-relaxed text-ink/80">
                Reflection is the practice of stopping long enough to realize we cannot lead ourselves to the places of refreshment we truly need.
              </p>
              <button 
                onClick={handleGenerateDevotional}
                disabled={loadingDevotional || !dailyVerse}
                className="flex items-center gap-3 ui-label text-ink hover:text-muted transition-colors group"
              >
                {loadingDevotional ? (
                  <> <Loader2 className="w-4 h-4 animate-spin" /> Preparing study... </>
                ) : (
                  <> <Sparkles className="w-4 h-4 text-muted group-hover:text-ink transition-colors" /> Generate Devotional <ArrowRight className="w-3 h-3" /> </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Stats / Issues Row */}
      <footer className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-line pt-8">
        <div className="space-y-1">
          <p className="ui-label text-[9px] text-muted">Chapters Read</p>
          <p className="font-serif text-xl font-bold italic">{progress.completedChapters.length} Chapters</p>
        </div>
        <div className="space-y-1">
          <p className="ui-label text-[9px] text-muted">Study Streak</p>
          <p className="font-serif text-xl font-bold italic">12 Days</p>
        </div>
        <div className="space-y-1 md:text-right">
          <p className="ui-label text-[9px] text-muted">Translation</p>
          <p className="font-serif text-xl font-bold italic">KJV — Word of God</p>
        </div>
      </footer>
    </div>
  );
}
