import React from 'react';
import { Quote, Sparkles } from 'lucide-react';
import { Devotional } from '../types';
import { motion } from 'motion/react';

interface DevotionalCardProps {
  devotional: Devotional;
}

export default function DevotionalCard({ devotional }: DevotionalCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-10"
    >
      <div className="space-y-2">
        <h3 className="font-serif text-3xl font-light italic leading-tight text-ink">{devotional.title}</h3>
        <p className="ui-label text-[10px] text-muted">{devotional.passage}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-1 border-r border-line pr-6">
          <span className="ui-label text-[9px] mb-4 block">Key Verse</span>
          <p className="font-serif italic text-lg text-ink/70">
            {devotional.passage}
          </p>
        </div>
        <div className="md:col-span-3 space-y-6">
          <div className="space-y-6 text-ink/90 leading-relaxed font-serif text-lg first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1">
            {devotional.reflection.split('\n\n').map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="pt-8 border-t border-line space-y-3 bg-sidebar/30 -mx-4 px-4 py-6">
            <span className="ui-label text-[9px]">A Closing Prayer</span>
            <p className="italic font-serif text-lg text-ink/70">
              {devotional.prayer}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
