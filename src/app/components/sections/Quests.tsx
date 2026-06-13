import React from 'react';
import { SectionLabel } from '../ui/SectionLabel';
import { Button } from '../ui/Button';
import { Trophy, Clock, Target, Play, ShieldAlert, CheckCircle2 } from 'lucide-react';

const quests = [
  {
    title: "Publish 3 LinkedIn Threads",
    desc: "Use the AI generator to create and post 3 threads this week.",
    reward: 500,
    progress: 1,
    total: 3,
    timeLeft: "2d 14h",
    completed: false,
    icon: Target
  },
  {
    title: "Generate First AI Video",
    desc: "Create a 60-second short using the video generation tool.",
    reward: 1000,
    progress: 1,
    total: 1,
    timeLeft: "Ended",
    completed: true,
    icon: Play
  },
  {
    title: "Connect Twitter & Insta",
    desc: "Link both accounts to unlock cross-platform scheduling.",
    reward: 300,
    progress: 0,
    total: 1,
    timeLeft: "4d 02h",
    completed: false,
    icon: ShieldAlert
  }
];

export function Quests() {
  return (
    <section className="py-32 bg-[#0A0F1A] border-t border-white/5 relative overflow-hidden" id="rewards">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#F97316]/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Left Column - Info & Balance */}
          <div className="lg:w-1/3 flex flex-col gap-8">
            <div>
              <SectionLabel variant="coral" className="mb-6">Weekly Creator Quests</SectionLabel>
              <h2 className="text-4xl lg:text-5xl font-display font-bold text-white mb-6">
                Earn credits. <br />
                <span className="text-gradient-warm">Unlock Pro.</span>
              </h2>
              <p className="text-gray-400 text-lg">
                Complete weekly tasks to earn ShareOn Credits. Spend them to unlock premium features, extra generation minutes, or custom models.
              </p>
            </div>
            
            <div className="glass-card rounded-3xl p-8 border-[#F97316]/20 bg-gradient-to-br from-[#111827] to-[#F97316]/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#F97316]/20 blur-[40px] rounded-full pointer-events-none" />
              <p className="text-sm text-[#F97316] font-mono mb-2 uppercase tracking-widest relative z-10">Your Balance</p>
              <div className="flex items-center gap-3 relative z-10 mb-6">
                <Trophy className="w-8 h-8 text-white fill-[#F97316]/20" />
                <span className="text-5xl font-display font-bold text-white tracking-tight">2,450</span>
              </div>
              <Button variant="outline" className="w-full relative z-10 border-[#F97316]/30 text-white hover:bg-[#F97316]/10">
                View Rewards Store
              </Button>
            </div>
          </div>

          {/* Right Column - Quest List */}
          <div className="lg:w-2/3 flex flex-col gap-4">
            {quests.map((quest, i) => {
              const Icon = quest.icon;
              return (
                <div 
                  key={i} 
                  className={`glass-card rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-6 transition-all duration-300 ${
                    quest.completed ? 'opacity-60 border-white/5' : 'border-white/10 hover:border-[#F97316]/30 hover:-translate-y-1'
                  }`}
                >
                  {/* Icon */}
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                    quest.completed ? 'bg-white/5 text-gray-500' : 'bg-[#F97316]/10 text-[#F97316]'
                  }`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 w-full">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className={`text-lg font-bold ${quest.completed ? 'text-gray-400 line-through' : 'text-white'}`}>
                        {quest.title}
                      </h3>
                      {!quest.completed && (
                        <div className="flex items-center gap-1 text-xs text-gray-500 font-mono sm:hidden">
                          <Clock className="w-3 h-3" /> {quest.timeLeft}
                        </div>
                      )}
                    </div>
                    <p className="text-sm text-gray-400 mb-4">{quest.desc}</p>
                    
                    {/* Progress Bar */}
                    <div className="flex items-center gap-4">
                      <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${quest.completed ? 'bg-gray-500' : 'bg-gradient-to-r from-[#F43F5E] to-[#F97316]'}`}
                          style={{ width: `${(quest.progress / quest.total) * 100}%` }}
                        />
                      </div>
                      <span className="text-xs font-mono text-gray-500 min-w-[40px] text-right">
                        {quest.progress}/{quest.total}
                      </span>
                    </div>
                  </div>
                  
                  {/* Actions / Status */}
                  <div className="w-full sm:w-auto flex sm:flex-col items-center sm:items-end justify-between gap-4 border-t sm:border-t-0 border-white/5 pt-4 sm:pt-0">
                    <div className={`px-3 py-1 rounded-full text-xs font-mono font-bold ${
                      quest.completed ? 'bg-white/5 text-gray-400' : 'bg-[#F97316]/20 text-[#F97316]'
                    }`}>
                      +{quest.reward} CR
                    </div>
                    
                    {quest.completed ? (
                      <div className="flex items-center gap-1.5 text-sm text-[#14B8A6] font-medium">
                        <CheckCircle2 className="w-4 h-4" /> Done
                      </div>
                    ) : (
                      <div className="flex items-center gap-3">
                        <div className="hidden sm:flex items-center gap-1 text-xs text-gray-500 font-mono">
                          <Clock className="w-3 h-3" /> {quest.timeLeft}
                        </div>
                        <Button size="sm" variant="secondary" className="px-4 text-xs font-semibold hover:bg-white/20">
                          Start
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
