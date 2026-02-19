import React from 'react';
import { Idea, IdeaStatus } from '../types';
import { ThumbsUp, Sparkles, User, ArrowUpRight } from 'lucide-react';

interface IdeaCardProps {
  idea: Idea;
  onVote: (id: string) => void;
}

const statusConfig: Record<IdeaStatus, { bg: string; text: string; dot: string }> = {
  [IdeaStatus.NEW]: { bg: 'bg-blue-50', text: 'text-blue-700', dot: 'bg-blue-500' },
  [IdeaStatus.UNDER_REVIEW]: { bg: 'bg-amber-50', text: 'text-amber-700', dot: 'bg-amber-500' },
  [IdeaStatus.APPROVED]: { bg: 'bg-emerald-50', text: 'text-emerald-700', dot: 'bg-emerald-500' },
  [IdeaStatus.REJECTED]: { bg: 'bg-slate-50', text: 'text-slate-600', dot: 'bg-slate-400' },
};

const IdeaCard: React.FC<IdeaCardProps> = ({ idea, onVote }) => {
  const status = statusConfig[idea.status];

  return (
    <div className="group relative bg-white rounded-2xl p-6 border border-slate-100 hover:border-primary-200 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_24px_rgba(0,0,0,0.06)] transition-all duration-300 flex flex-col h-full overflow-hidden">
      
      {/* Decorative gradient blob on hover */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary-100 rounded-full blur-3xl opacity-0 group-hover:opacity-50 transition-opacity duration-500 pointer-events-none"></div>

      <div className="relative z-10 flex flex-col h-full">
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${status.bg} ${status.text} border border-transparent`}>
            <div className={`w-1.5 h-1.5 rounded-full ${status.dot}`}></div>
            {idea.status}
          </div>
          <span className="text-xs font-medium text-slate-400 tracking-wide uppercase">{idea.category}</span>
        </div>

        {/* Content */}
        <h3 className="text-lg font-bold text-slate-900 mb-3 leading-snug group-hover:text-primary-600 transition-colors">
          {idea.title}
        </h3>
        
        <p className="text-slate-600 text-sm mb-5 leading-relaxed line-clamp-3 flex-grow">
          {idea.description}
        </p>

        {/* AI Analysis Section */}
        {idea.aiAnalysis && (
          <div className="mb-5 p-3 rounded-xl bg-gradient-to-br from-slate-50 to-slate-100/50 border border-slate-100">
            <div className="flex items-center gap-2 mb-2">
              <div className="p-1 bg-white rounded-md shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-primary-500" />
              </div>
              <span className="text-xs font-bold text-slate-700">AI Инсайт</span>
              <div className="ml-auto flex items-center gap-1.5">
                <span className="text-[10px] font-bold uppercase text-slate-400">Влияние</span>
                <span className={`text-xs font-bold ${idea.aiAnalysis.impactScore > 80 ? 'text-emerald-600' : 'text-primary-600'}`}>
                  {idea.aiAnalysis.impactScore}/100
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-500 italic leading-relaxed">
              "{idea.aiAnalysis.summary}"
            </p>
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-50 mt-auto">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-slate-100 p-0.5 ring-2 ring-white shadow-sm overflow-hidden">
                <img 
                    src={`https://api.dicebear.com/7.x/notionists/svg?seed=${idea.author}`} 
                    alt="Avatar" 
                    className="w-full h-full object-cover"
                />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-slate-700">{idea.author}</span>
              <span className="text-[10px] text-slate-400">Автор</span>
            </div>
          </div>

          <button 
              onClick={(e) => {
                  e.stopPropagation();
                  onVote(idea.id);
              }}
              className="flex items-center gap-2 bg-slate-50 hover:bg-primary-50 px-3 py-1.5 rounded-full transition-all group/vote border border-slate-100 hover:border-primary-100"
          >
              <ThumbsUp className={`w-3.5 h-3.5 ${idea.votes > 0 ? 'text-primary-500 fill-primary-500' : 'text-slate-400 group-hover/vote:text-primary-500'} transition-colors`} />
              <span className={`text-sm font-bold ${idea.votes > 0 ? 'text-primary-700' : 'text-slate-500 group-hover/vote:text-primary-700'}`}>
                {idea.votes}
              </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default IdeaCard;