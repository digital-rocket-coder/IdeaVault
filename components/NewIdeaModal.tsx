import React, { useState } from 'react';
import { X, Sparkles, Loader2, Send } from 'lucide-react';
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
  
  // Manual overrides if AI fails or user wants to change
  const [manualTitle, setManualTitle] = useState('');
  const [manualCategory, setManualCategory] = useState<IdeaCategory>(IdeaCategory.MOBILE_APP);

  if (!isOpen) return null;

  const handleAnalyze = async () => {
    if (description.length < 20) return;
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
    // Prefer manual inputs if they exist (user might have edited AI suggestion)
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto flex flex-col">
        
        {/* Header */}
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50 rounded-t-2xl">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary-600" />
            Предложить Идею
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          
          {/* Step 1: Input */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Опишите вашу идею подробно
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Например: Я хочу видеть расходы по категориям на главном экране мобильного приложения, чтобы..."
                className="w-full h-32 p-4 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none text-sm"
              />
               <p className="text-xs text-gray-500 text-right mt-1">
                {description.length}/500
              </p>
            </div>

            {!aiResult && (
              <button
                type="button"
                onClick={handleAnalyze}
                disabled={description.length < 10 || isAnalyzing}
                className="w-full py-3 px-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-lg font-medium shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Анализ ИИ...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Анализировать с помощью ИИ
                  </>
                )}
              </button>
            )}
          </div>

          {/* Step 2: AI Results & Refinement */}
          {aiResult && (
            <div className="animate-fade-in space-y-5 bg-indigo-50/50 p-5 rounded-xl border border-indigo-100">
               <div className="flex items-center gap-2 text-indigo-800 mb-2">
                    <Sparkles className="w-4 h-4" />
                    <span className="text-sm font-semibold">Результат анализа</span>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">Рекомендованный заголовок</label>
                        <input 
                            type="text" 
                            value={manualTitle}
                            onChange={(e) => setManualTitle(e.target.value)}
                            className="w-full p-2 rounded border border-gray-200 text-sm font-medium focus:ring-2 focus:ring-indigo-500"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">Категория</label>
                        <select 
                            value={manualCategory}
                            onChange={(e) => setManualCategory(e.target.value as IdeaCategory)}
                            className="w-full p-2 rounded border border-gray-200 text-sm focus:ring-2 focus:ring-indigo-500"
                        >
                            {Object.values(IdeaCategory).map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                    </div>
               </div>

               <div className="bg-white p-3 rounded-lg border border-indigo-100 shadow-sm">
                   <div className="flex justify-between items-center mb-2">
                        <span className="text-xs font-bold text-gray-700">Оценка Влияния</span>
                        <span className="text-sm font-bold text-indigo-600">{aiResult.impactScore}/100</span>
                   </div>
                   <div className="w-full bg-gray-200 rounded-full h-1.5">
                        <div 
                            className="bg-indigo-600 h-1.5 rounded-full transition-all duration-1000" 
                            style={{ width: `${aiResult.impactScore}%` }}
                        />
                   </div>
                   <p className="mt-2 text-xs text-gray-600">
                       <span className="font-semibold text-indigo-700">Совет ИИ:</span> {aiResult.constructiveFeedback}
                   </p>
               </div>
            </div>
          )}
          
          {/* Step 3: Final Details */}
           <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Ваше Имя
              </label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Иван Иванов"
                className="w-full p-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary-500 text-sm"
              />
            </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-100 flex justify-end gap-3 bg-gray-50 rounded-b-2xl">
          <button
            onClick={onClose}
            className="px-5 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-200 rounded-lg transition-colors"
          >
            Отмена
          </button>
          <button
            onClick={handleSubmit}
            disabled={!description || !manualTitle}
            className="px-5 py-2.5 text-sm font-medium bg-primary-600 hover:bg-primary-700 text-white rounded-lg shadow-md transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-4 h-4" />
            Отправить идею
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewIdeaModal;