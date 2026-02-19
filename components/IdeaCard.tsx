import React from 'react';
import { Idea, IdeaStatus } from '../types';
import { ThumbsUp, MessageSquare, Zap, Activity } from 'lucide-react';

interface IdeaCardProps {
  idea: Idea;
  onVote: (id: string) => void;
}

const statusColors: Record<IdeaStatus, string> = {
  [IdeaStatus.NEW]: 'bg-blue-100 text-blue-800',
  [IdeaStatus.UNDER_REVIEW]: 'bg-yellow-100 text-yellow-800',
  [IdeaStatus.APPROVED]: 'bg-green-100 text-green-800',
  [IdeaStatus.REJECTED]: 'bg-gray-100 text-gray-800',
};

const IdeaCard: React.FC<IdeaCardProps> = ({ idea, onVote }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow duration-300 flex flex-col h-full">
      <div className="flex justify-between items-start mb-3">
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[idea.status]}`}>
          {idea.status}
        </span>
        <div className="text-xs text-gray-500 flex items-center gap-1">
            <span className="font-semibold">{idea.category}</span>
        </div>
      </div>

      <h3 className="text-lg font-bold text-gray-900 mb-2 leading-tight">{idea.title}</h3>
      
      <p className="text-gray-600 text-sm mb-4 flex-grow line-clamp-3">
        {idea.description}
      </p>

      {idea.aiAnalysis && (
        <div className="bg-indigo-50 rounded-lg p-3 mb-4 border border-indigo-100">
          <div className="flex items-center gap-2 mb-1">
            <Zap className="w-4 h-4 text-indigo-600" />
            <span className="text-xs font-bold text-indigo-800">AI Анализ</span>
          </div>
          <div className="flex justify-between items-center text-xs text-indigo-700">
             <span>Влияние:</span>
             <div className="w-24 bg-indigo-200 rounded-full h-2 overflow-hidden">
                <div 
                  className="bg-indigo-600 h-full rounded-full" 
                  style={{ width: `${idea.aiAnalysis.impactScore}%` }}
                />
             </div>
             <span className="font-mono">{idea.aiAnalysis.impactScore}/100</span>
          </div>
          <p className="text-xs text-indigo-600 mt-2 italic border-l-2 border-indigo-300 pl-2">
            "{idea.aiAnalysis.summary}"
          </p>
        </div>
      )}

      <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-auto">
        <div className="flex items-center gap-2">
            <img 
                src={`https://picsum.photos/seed/${idea.author}/32/32`} 
                alt="Avatar" 
                className="w-6 h-6 rounded-full"
            />
            <span className="text-xs text-gray-500">{idea.author}</span>
        </div>

        <button 
            onClick={() => onVote(idea.id)}
            className="flex items-center gap-1.5 text-gray-500 hover:text-primary-600 transition-colors group"
        >
            <div className="p-1.5 rounded-full group-hover:bg-primary-50">
                <ThumbsUp className="w-4 h-4" />
            </div>
            <span className="text-sm font-medium">{idea.votes}</span>
        </button>
      </div>
    </div>
  );
};

export default IdeaCard;