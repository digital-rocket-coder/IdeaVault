import React, { useState, useEffect } from 'react';
import { Plus, Search, Lightbulb, TrendingUp, Filter } from 'lucide-react';
import { Idea, IdeaCategory, IdeaStatus, AIAnalysisResult } from './types';
import IdeaCard from './components/IdeaCard';
import NewIdeaModal from './components/NewIdeaModal';
import StatsDashboard from './components/StatsDashboard';

// Mock Data
const INITIAL_IDEAS: Idea[] = [
  {
    id: '1',
    title: 'Голосовое управление переводами',
    description: 'Добавить возможность совершать переводы по номеру телефона, просто сказав "Переведи маме 500 рублей" через Siri или Google Assistant.',
    author: 'Алексей С.',
    createdAt: new Date().toISOString(),
    category: IdeaCategory.MOBILE_APP,
    votes: 42,
    status: IdeaStatus.UNDER_REVIEW,
    aiAnalysis: {
        titleSuggestion: 'Голосовые переводы',
        category: IdeaCategory.MOBILE_APP,
        impactScore: 85,
        summary: 'Интеграция с голосовыми ассистентами для быстрых переводов.',
        constructiveFeedback: 'Учесть риски безопасности и подтверждение голосом.'
    }
  },
  {
    id: '2',
    title: 'Дашборд подписок',
    description: 'Единый экран, где видны все привязанные карты к сервисам (Яндекс, Netflix и т.д.) с возможностью блокировки списаний.',
    author: 'Мария К.',
    createdAt: new Date().toISOString(),
    category: IdeaCategory.INTERNET_BANK,
    votes: 128,
    status: IdeaStatus.APPROVED,
    aiAnalysis: {
        titleSuggestion: 'Управление подписками',
        category: IdeaCategory.INTERNET_BANK,
        impactScore: 92,
        summary: 'Централизованное управление рекуррентными платежами.',
        constructiveFeedback: 'Сложно реализовать технически без API мерчантов.'
    }
  }
];

const App: React.FC = () => {
  const [ideas, setIdeas] = useState<Idea[]>(INITIAL_IDEAS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<IdeaCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Persist to local storage
  useEffect(() => {
    const saved = localStorage.getItem('idea_vault_data');
    if (saved) {
      try {
        setIdeas(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load ideas", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('idea_vault_data', JSON.stringify(ideas));
  }, [ideas]);

  const handleAddIdea = (title: string, description: string, category: IdeaCategory, author: string, aiResult?: AIAnalysisResult) => {
    const newIdea: Idea = {
      id: Date.now().toString(),
      title,
      description,
      category,
      author,
      votes: 0,
      status: IdeaStatus.NEW,
      createdAt: new Date().toISOString(),
      aiAnalysis: aiResult
    };
    setIdeas([newIdea, ...ideas]);
  };

  const handleVote = (id: string) => {
    setIdeas(ideas.map(idea => 
      idea.id === id ? { ...idea, votes: idea.votes + 1 } : idea
    ));
  };

  // Filter Logic
  const filteredIdeas = ideas.filter(idea => {
    const matchesCategory = activeCategory === 'All' || idea.category === activeCategory;
    const matchesSearch = idea.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          idea.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans pb-20">
      
      {/* Navbar */}
      <nav className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="bg-primary-600 p-2 rounded-lg">
                <Lightbulb className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-700 to-indigo-700">
                IdeaVault
              </span>
            </div>
            <button 
                onClick={() => setIsModalOpen(true)}
                className="hidden sm:flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-lg shadow-gray-200"
            >
                <Plus className="w-4 h-4" />
                Добавить Идею
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
                Банк Цифровых Идей
            </h1>
            <p className="text-lg text-gray-500 max-w-2xl">
                Платформа для сотрудников и клиентов. Предлагайте идеи по улучшению мобильного приложения и интернет-банка. Искусственный интеллект поможет их оформить.
            </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Stats */}
        <StatsDashboard ideas={ideas} />

        {/* Filters & Search */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center mb-6 sticky top-20 z-20 bg-gray-50/95 p-4 rounded-xl backdrop-blur-sm border border-gray-100 shadow-sm">
            <div className="relative w-full sm:w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input 
                    type="text" 
                    placeholder="Поиск идей..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm bg-white"
                />
            </div>
            
            <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0 scrollbar-hide">
                <Filter className="w-4 h-4 text-gray-400 mr-2 flex-shrink-0" />
                <button 
                    onClick={() => setActiveCategory('All')}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${activeCategory === 'All' ? 'bg-primary-600 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}
                >
                    Все
                </button>
                {Object.values(IdeaCategory).map(cat => (
                    <button 
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${activeCategory === cat ? 'bg-primary-600 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}
                    >
                        {cat}
                    </button>
                ))}
            </div>
        </div>

        {/* Ideas Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredIdeas.length > 0 ? (
                filteredIdeas.map(idea => (
                    <IdeaCard key={idea.id} idea={idea} onVote={handleVote} />
                ))
            ) : (
                <div className="col-span-full py-20 text-center text-gray-500">
                    <TrendingUp className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                    <p className="text-lg font-medium">Идей пока нет</p>
                    <p className="text-sm">Будьте первым, кто предложит инновацию!</p>
                </div>
            )}
        </div>
      </div>

      {/* Floating Action Button for Mobile */}
      <button 
        onClick={() => setIsModalOpen(true)}
        className="sm:hidden fixed bottom-6 right-6 w-14 h-14 bg-primary-600 text-white rounded-full shadow-xl flex items-center justify-center hover:bg-primary-700 transition-transform active:scale-95 z-40"
      >
        <Plus className="w-6 h-6" />
      </button>

      {/* Modal */}
      <NewIdeaModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddIdea}
      />

    </div>
  );
};

export default App;