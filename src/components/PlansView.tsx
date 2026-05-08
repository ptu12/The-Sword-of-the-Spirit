import React from 'react';
import { Calendar, ChevronRight, CheckCircle2, ArrowRight } from 'lucide-react';
import { INITIAL_PLANS } from '../constants';
import { UserProgress } from '../types';

interface PlansViewProps {
  progress: UserProgress;
  onNavigateToReader: (ref: string) => void;
}

export default function PlansView({ progress, onNavigateToReader }: PlansViewProps) {
  return (
    <div className="space-y-20">
      <section className="flex items-center gap-6">
        <span className="text-8xl font-serif font-bold text-line/40">02</span>
        <div className="flex-1 space-y-1">
          <p className="ui-label text-muted">Reading Plans</p>
          <h1 className="editorial-header text-5xl text-ink">Paths of Wisdom</h1>
        </div>
      </section>

      <div className="space-y-12 border-t border-line pt-12">
        {INITIAL_PLANS.map((plan) => {
          const currentDay = progress.planProgress[plan.id] || 1;
          const todayTask = plan.tasks.find(t => t.day === currentDay);
          const percent = Math.round((currentDay / plan.durationDays) * 100);

          return (
            <div 
              key={plan.id}
              className="group grid grid-cols-1 md:grid-cols-4 gap-8 cursor-pointer"
              onClick={() => todayTask && onNavigateToReader(todayTask.reference)}
            >
              <div className="md:col-span-1 space-y-4">
                <div className="bg-sidebar p-6 aspect-square flex flex-col justify-between">
                  <Calendar className="w-6 h-6 text-muted" />
                  <div className="space-y-1">
                    <p className="ui-label text-[9px]">Duration</p>
                    <p className="font-serif italic font-bold">{plan.durationDays} Days</p>
                  </div>
                </div>
              </div>

              <div className="md:col-span-3 space-y-6">
                <div className="flex justify-between items-start">
                  <div className="space-y-2">
                    <h3 className="font-serif text-3xl font-bold tracking-tight group-hover:italic transition-all">{plan.title}</h3>
                    <p className="text-sm text-muted font-serif italic max-w-sm">{plan.description}</p>
                  </div>
                  <span className="ui-label text-[9px] bg-ink text-parchment px-2 py-1">{percent}%</span>
                </div>

                <div className="grid grid-cols-2 gap-8 border-t border-line py-4">
                  <div className="space-y-1">
                    <p className="ui-label text-[8px]">Next Reading</p>
                    <p className="font-serif italic text-lg">{todayTask?.reference || "Complete"}</p>
                  </div>
                  <div className="space-y-1 text-right">
                    <p className="ui-label text-[8px]">Current Day</p>
                    <p className="font-serif italic text-lg">{currentDay} of {plan.durationDays}</p>
                  </div>
                </div>

                <div className="w-full h-[1px] bg-line relative overflow-hidden">
                  <div 
                    className="absolute left-0 top-0 h-full bg-ink transition-all duration-1000"
                    style={{ width: `${percent}%` }}
                  />
                </div>

                <button className="flex items-center gap-2 ui-label text-ink hover:text-muted transition-colors pt-2">
                  {currentDay === 1 ? 'Begin Journey' : 'Resume Study'} <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
