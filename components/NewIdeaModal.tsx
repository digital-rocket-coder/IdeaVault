import React, { useState } from 'react';
import { X, Sparkles, Loader2, Send, Lightbulb, User, Tag, LayoutGrid } from 'lucide-react';
import { analyzeIdeaWithGemini } from '../services/geminiService';
import { AIAnalysisResult, IdeaCategory } from '../types';

interface NewIdeaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (title: string, description: string, category: IdeaCategory, author: string, aiResult?: AIAnalysisResult) => void;
}

const NewIdeaModal: React.FC<NewIdeaModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const [description, setDescription] = useState('');
  const [author, setAuthor] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiResult, setAiResult] = useState<AIAnalysisResult | null>(null);
  
  const [manualTitle, setManualTitle] = useState('');
  const [manualCategory, setManualCategory] = useState<IdeaCategory>(IdeaCategory.MOBILE_APP);

  if (!isOpen) return null;

  const handleAnalyze = async () => {
    if (description.length < 10) return;
    setIsAnalyzing(true);
    const result = await analyzeIdeaWithGemini(description);
    if (result) {
      setAiResult(result);
      setManualTitle(result.titleSuggestion);
      setManualCategory(result.category);
    }
    setIsAnalyzing(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(
        manualTitle || "Новая идея", 
        description, 
        manualCategory, 
        author || "Аноним", 
        aiResult || undefined
    );
    resetForm();
    onClose();
  };

  const resetForm = () => {
    setDescription('');
    setAuthor('');
    setAiResult(null);
    setManualTitle('');
    setManualCategory(IdeaCategory.MOBILE_APP);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" onClick={onClose} />

      {/* Modal Card */}
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col animate-slide-up">
        
        {/* Header */}
        <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-white sticky top-0 z-10">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <span className="p-2 bg-primary-100 rounded-lg">
                <Lightbulb className="w-5 h-5 text-primary-600" />
              </span>
              Новая Идея
            </h2>
            <p className="text-sm text-slate-500 mt-1 ml-11">Заполните форму вручную или используйте AI для помощи.</p>
          </div>
          <button 
            onClick={onClose} 
            className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-8 overflow-y-auto custom-scrollbar space-y-6">
          
          {/* Top Row: Title & Category */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5" />
                    Название
                </label>
                <input 
                    type="text" 
                    value={manualTitle}
                    onChange={(e) => setManualTitle(e.target.value)}
                    placeholder="Краткое название"
                    className="w-full p-3 rounded-xl border border-slate-200 bg-white font-bold text-slate-900 focus:ring-2 focus:ring-primary-200 focus:border-primary-500 outline-none transition-all placeholder:font-normal"
                />
            </div>
            
            <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                    <LayoutGrid className="w-3.5 h-3.5" />
                    Категория
                </label>
                <div className="relative">
                    <select 
                        value={manualCategory}
                        onChange={(e) => setManualCategory(e.target.value as IdeaCategory)}
                        className="w-full p-3 rounded-xl border border-slate-200 bg-white font-medium text-slate-900 focus:ring-2 focus:ring-primary-200 focus:border-primary-500 outline-none appearance-none cursor-pointer transition-all"
                    >
                        {Object.values(IdeaCategory).map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                </div>
            </div>
          </div>

          {/* Description Section */}
          <div className="space-y-3">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
              Описание идеи
            </label>
            <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Опишите вашу идею подробно. Чем больше деталей, тем лучше AI сможет ее проанализировать..."
                className="w-full h-32 p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none text-slate-700 leading-relaxed placeholder:text-slate-400 transition-all"
            />
            
            <button
                type="button"
                onClick={handleAnalyze}
                disabled={description.length < 10 || isAnalyzing}
                className={`w-full py-3 px-4 rounded-xl font-bold shadow-lg transition-all flex items-center justify-center gap-2 ${
                    aiResult 
                    ? 'bg-slate-100 text-slate-600 hover:bg-slate-200 shadow-none' 
                    : 'bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white shadow-indigo-200 hover:shadow-indigo-300 hover:-translate-y-0.5'
                } disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none`}
            >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Анализ структуры и эффективности...
                  </>
                ) : (
                  <>
                    <Sparkles className={`w-5 h-5 ${aiResult ? 'text-primary-600' : 'text-white'}`} />
                    {aiResult ? 'Пересчитать с помощью ИИ' : 'Заполнить и оценить с помощью ИИ'}
                  </>
                )}
            </button>
          </div>

          {/* AI Result Card */}
          {aiResult && (
            <div className="animate-fade-in bg-slate-50 rounded-2xl p-5 border border-slate-100 relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-5">
                    <Sparkles className="w-32 h-32 text-slate-900" />
               </div>

               <div className="relative z-10">
                    <div className="flex justify-between items-center mb-3">
                            <span className="text-sm font-bold text-slate-700">Оценка бизнес-влияния</span>
                            <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold ${aiResult.impactScore > 75 ? 'bg-emerald-100 text-emerald-700' : 'bg-primary-100 text-primary-700'}`}>
                                <span>{aiResult.impactScore}/100</span>
                            </div>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2 mb-4">
                            <div 
                                className={`h-2 rounded-full transition-all duration-1000 ${aiResult.impactScore > 75 ? 'bg-emerald-500' : 'bg-primary-500'}`}
                                style={{ width: `${aiResult.impactScore}%` }}
                            />
                    </div>
                    <div className="flex gap-3 bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                            <div className="min-w-[3px] bg-primary-400 rounded-full"></div>
                            <p className="text-sm text-slate-600 italic leading-relaxed">
                                <span className="font-semibold text-primary-700 not-italic">Совет: </span>
                                {aiResult.constructiveFeedback}
                            </p>
                    </div>
               </div>
            </div>
          )}
          
          {/* Author Section */}
           <div className="bg-slate-50/50 rounded-xl p-4 border border-slate-100">
              <label className="block text-xs font-bold text-slate-500 mb-2 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5" />
                Автор
              </label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Ваше имя"
                className="w-full bg-transparent border-none p-0 text-slate-800 font-medium placeholder:text-slate-400 focus:ring-0 text-base"
              />
            </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-slate-100 bg-slate-50 flex justify-end gap-3 rounded-b-3xl">
          <button
            onClick={onClose}
            className="px-6 py-3 text-sm font-semibold text-slate-600 hover:text-slate-800 hover:bg-slate-200/50 rounded-xl transition-colors"
          >
            Отмена
          </button>
          <button
            onClick={handleSubmit}
            disabled={!description || !manualTitle}
            className="px-6 py-3 text-sm font-bold bg-slate-900 hover:bg-slate-800 text-white rounded-xl shadow-lg shadow-slate-200 transition-all transform active:scale-95 flex items-center gap-2 disabled:opacity-50 disabled:transform-none disabled:cursor-not-allowed"
          >
            <Send className="w-4 h-4" />
            Опубликовать
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewIdeaModal;