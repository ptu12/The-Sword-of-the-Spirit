import React from 'react';
import { Heart, ArrowRight } from 'lucide-react';

interface FavoritesViewProps {
  favorites: string[];
  onNavigateToReader: (ref: string) => void;
}

export default function FavoritesView({ favorites, onNavigateToReader }: FavoritesViewProps) {
  return (
    <div className="space-y-12">
      <section>
        <h2 className="font-serif text-4xl font-bold tracking-tight mb-2">Life in the Word</h2>
        <p className="text-sm text-ink/60">Your saved passages and spiritual milestones.</p>
      </section>

      {favorites.length === 0 ? (
        <div className="text-center py-24 space-y-6">
          <div className="w-20 h-20 bg-ink/5 rounded-full flex items-center justify-center mx-auto text-ink/20">
            <Heart className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <h3 className="font-serif text-xl font-bold tracking-tight">No Favorites Yet</h3>
            <p className="text-sm text-ink/40 max-w-xs mx-auto">
              Save your favorite chapters to quickly revisit them and reflect on God's promises.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {favorites.map((ref) => (
            <button 
              key={ref}
              onClick={() => onNavigateToReader(ref)}
              className="group bg-white border border-ink/5 p-6 rounded-3xl flex items-center justify-between hover:border-gold/30 transition-all text-left"
            >
              <div className="flex items-center gap-4">
                <div className="bg-gold/10 p-3 rounded-2xl">
                  <Heart className="w-5 h-5 text-gold fill-gold" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-serif text-xl font-bold">{ref}</h3>
                  <p className="text-[10px] uppercase font-bold tracking-widest text-ink/40">Saved Chapter</p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-ink/20 group-hover:text-gold group-hover:translate-x-1 transition-all" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
