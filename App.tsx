import React, { useState, useEffect } from 'react';
import { Plus, Search, Lightbulb, TrendingUp, Filter, Sparkles, LayoutGrid, List } from 'lucide-react';
import { Idea, IdeaCategory, IdeaStatus, AIAnalysisResult } from './types';
import IdeaCard from './components/IdeaCard';
import NewIdeaModal from './components/NewIdeaModal';
import StatsDashboard from './components/StatsDashboard';

// Mock Data
const INITIAL_IDEAS: Idea[] = [
  {
    id: '1',
    title: 'Голосовое управление переводами',
    description: 'Добавить возможность совершать переводы по номеру телефона, просто сказав "Переведи маме 500 рублей" через Siri или Google Assistant. Это значительно ускорит взаимодействие в ситуациях, когда руки заняты.',
    author: 'Алексей Смирнов',
    createdAt: new Date().toISOString(),
    category: IdeaCategory.MOBILE_APP,
    votes: 42,
    status: IdeaStatus.UNDER_REVIEW,
    aiAnalysis: {
        titleSuggestion: 'Голосовые переводы',
        category: IdeaCategory.MOBILE_APP,
        impactScore: 85,
        summary: 'Интеграция голосовых помощников для p2p переводов повысит retention.',
        constructiveFeedback: 'Необходимо проработать сценарии аутентификации голосом для безопасности.'
    }
  },
  {
    id: '2',
    title: 'Единый центр подписок',
    description: 'Создать раздел, где видны все привязанные карты к сервисам (Яндекс, Netflix, Okko) с возможностью блокировки списаний в один клик. Пользователи часто забывают отменять подписки после пробного периода.',
    author: 'Мария Кузнецова',
    createdAt: new Date().toISOString(),
    category: IdeaCategory.INTERNET_BANK,
    votes: 128,
    status: IdeaStatus.APPROVED,
    aiAnalysis: {
        titleSuggestion: 'Менеджер подписок',
        category: IdeaCategory.INTERNET_BANK,
        impactScore: 92,
        summary: 'Инструмент контроля рекуррентных платежей снизит нагрузку на колл-центр.',
        constructiveFeedback: 'Потребуется сложная интеграция с платежными шлюзами или анализ MCC кодов.'
    }
  },
  {
    id: '3',
    title: 'Семейная экосистема привилегий',
    description: 'Объединить бонусы всех членов семьи в общий котел. Если у мужа Gold статус, а у жены Standard, то при объединении они получают повышенный кэшбек на категорию "Супермаркеты".',
    author: 'Дмитрий Волков',
    createdAt: new Date().toISOString(),
    category: IdeaCategory.ECOSYSTEM,
    votes: 15,
    status: IdeaStatus.NEW,
    aiAnalysis: {
        titleSuggestion: 'Семейный кэшбек',
        category: IdeaCategory.ECOSYSTEM,
        impactScore: 65,
        summary: 'Геймификация семейного бюджета для увеличения транзакционной активности.',
        constructiveFeedback: 'Может снизить маржинальность продукта, требуется точный расчет юнит-экономики.'
    }
  }
];

const App: React.FC = () => {
  const [ideas, setIdeas] = useState<Idea[]>(INITIAL_IDEAS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<IdeaCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showStats, setShowStats] = useState(true);

  // Persist to local storage
  useEffect(() => {
    const saved = localStorage.getItem('idea_vault_data_v2');
    if (saved) {
      try {
        setIdeas(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load ideas", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('idea_vault_data_v2', JSON.stringify(ideas));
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

  const filteredIdeas = ideas.filter(idea => {
    const matchesCategory = activeCategory === 'All' || idea.category === activeCategory;
    const matchesSearch = idea.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          idea.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-primary-100 selection:text-primary-900">
      
      {/* Background Decor */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary-200/20 rounded-full blur-[100px] mix-blend-multiply opacity-70 animate-pulse"></div>
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-blue-200/20 rounded-full blur-[80px] mix-blend-multiply opacity-70"></div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 glass-panel border-b border-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-tr from-primary-600 to-violet-600 p-2.5 rounded-xl shadow-lg shadow-primary-500/30">
                <Lightbulb className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="text-xl font-extrabold text-slate-900 tracking-tight">
                  IdeaVault
                </span>
                <div className="text-[10px] font-bold text-primary-600 uppercase tracking-widest leading-none">
                  Innovation Hub
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
                <button 
                    onClick={() => setShowStats(!showStats)}
                    className={`hidden md:flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${showStats ? 'bg-slate-100 text-slate-900' : 'text-slate-500 hover:text-slate-900'}`}
                >
                    <LayoutGrid className="w-4 h-4" />
                    {showStats ? 'Скрыть дашборд' : 'Показать дашборд'}
                </button>
                <button 
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-xl text-sm font-bold transition-all shadow-xl shadow-slate-200 hover:shadow-2xl hover:shadow-slate-300 hover:-translate-y-0.5"
                >
                    <Plus className="w-4 h-4" />
                    <span className="hidden sm:inline">Новая Идея</span>
                    <span className="sm:hidden">Идея</span>
                </button>
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Hero Text (Only show if Stats are hidden to save space, or keep it compact) */}
        {!showStats && (
            <div className="mb-10 text-center animate-fade-in">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
                    Формируем будущее <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-violet-600">цифрового банка</span>
                </h1>
                <p className="text-lg text-slate-500 max-w-2xl mx-auto">
                    Платформа для сбора инсайтов. Предлагайте гипотезы, голосуйте за лучшее, а ИИ поможет оценить потенциал.
                </p>
            </div>
        )}

        {/* Dashboard Section */}
        {showStats && (
            <div className="animate-slide-up">
                <StatsDashboard ideas={ideas} />
            </div>
        )}

        {/* Control Bar: Search & Filter */}
        <div className="sticky top-24 z-30 mb-8 animate-fade-in">
             <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-glass border border-white/50 p-2 flex flex-col md:flex-row items-center gap-2">
                
                {/* Search */}
                <div className="relative w-full md:w-80 group">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors w-4 h-4" />
                    <input 
                        type="text" 
                        placeholder="Поиск по идеям..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border-none bg-slate-50 focus:bg-white focus:ring-2 focus:ring-primary-100 text-sm font-medium transition-all"
                    />
                </div>

                <div className="h-6 w-px bg-slate-200 hidden md:block mx-2"></div>

                {/* Filters */}
                <div className="flex-1 w-full overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
                    <div className="flex items-center gap-1.5">
                        <button 
                            onClick={() => setActiveCategory('All')}
                            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${activeCategory === 'All' ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:bg-slate-100'}`}
                        >
                            Все
                        </button>
                        {Object.values(IdeaCategory).map(cat => (
                            <button 
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${activeCategory === cat ? 'bg-white text-primary-700 shadow-md ring-1 ring-slate-100' : 'text-slate-500 hover:bg-slate-100'}`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
             </div>
        </div>

        {/* Ideas Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-20">
            {filteredIdeas.length > 0 ? (
                filteredIdeas.map((idea, index) => (
                    <div key={idea.id} className="animate-slide-up" style={{ animationDelay: `${index * 50}ms` }}>
                        <IdeaCard idea={idea} onVote={handleVote} />
                    </div>
                ))
            ) : (
                <div className="col-span-full py-24 text-center">
                    <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Sparkles className="w-10 h-10 text-slate-300" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Идей пока нет</h3>
                    <p className="text-slate-500 mb-8 max-w-sm mx-auto">
                        Похоже, вы первый в этом разделе. Станьте новатором и предложите что-то уникальное!
                    </p>
                    <button 
                        onClick={() => setIsModalOpen(true)}
                        className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-primary-200 transition-all"
                    >
                        <Plus className="w-5 h-5" />
                        Предложить Идею
                    </button>
                </div>
            )}
        </div>
      </main>

      {/* Mobile FAB */}
      <button 
        onClick={() => setIsModalOpen(true)}
        className="md:hidden fixed bottom-6 right-6 w-14 h-14 bg-slate-900 text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-slate-800 transition-transform active:scale-95 z-50 ring-4 ring-white/50"
      >
        <Plus className="w-6 h-6" />
      </button>

      <NewIdeaModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddIdea}
      />

    </div>
  );
};

export default App;