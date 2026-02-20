import React from 'react'
import { Sparkles } from 'lucide-react';
const Header = () => {
  let progress = 50;
  let activeTodos = 4;

  return (
    <div className="backdrop-blur-2xl bg-white/5 rounded-3xl border border-white/10 mb-4 shadow-2xl">
      
      <div className="flex items-center justify-between mb-4">
        
        {/* left side */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-12 h-12 bg-linear-to-br from-violet-500 via-purple-500 to-fuchsia-500 rounded-2xl flex items-center justify-center shadow-lg">
              <Sparkles className="text-white" size={24} />
            </div>
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full animate-ping"></div>
          </div>

          <div>
            <h1 className="text-3xl font-black text-white tracking-tight">
              TaskFlow
            </h1>
            <p className="text-purple-300 text-xs font-medium">
              Productivity Reimagined
            </p>
          </div>
        </div>

        {/* right */}
        <div className="flex items-center gap-2 px-4 py-2 bg-linear-to-br from-violet-500/20 to-fuchsia-500/20 rounded-full border border-violet-400">
          <TrendingUp size={16} className="text-emerald-400" />
          <span className="text-white font-bold text-sm">
            {activeTodos} Active
          </span>
        </div>
      </div>

      {/* progress bar */}
      <div className="relative">
        <div className="flex justify-between items-center mb-2">
          <span className="text-white/70 text-xs font-semibold">
            Progress
          </span>
          <span className="text-white font-bold text-sm">
            {Math.round(progress)}%
          </span>
        </div>

        <div>
          {/* progress bar content here */}
        </div>

      </div>

    </div>
  );
};

export default Header;
