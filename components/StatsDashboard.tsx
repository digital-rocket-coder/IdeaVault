import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { Idea, IdeaCategory } from '../types';
import { TrendingUp, PieChart as PieChartIcon, Activity } from 'lucide-react';

interface StatsDashboardProps {
  ideas: Idea[];
}

const COLORS = ['#8b5cf6', '#a78bfa', '#c4b5fd', '#ddd6fe', '#6366f1', '#818cf8'];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 border border-slate-100 shadow-lg rounded-xl text-xs">
        <p className="font-bold text-slate-800">{payload[0].name}</p>
        <p className="text-primary-600 font-semibold">
          {payload[0].value} {payload[0].dataKey === 'score' ? 'баллов' : 'идей'}
        </p>
      </div>
    );
  }
  return null;
};

const StatsDashboard: React.FC<StatsDashboardProps> = ({ ideas }) => {
  
  const categoryData = Object.values(IdeaCategory).map(cat => {
    return {
        name: cat,
        value: ideas.filter(i => i.category === cat).length
    };
  }).filter(d => d.value > 0);

  const topImpactIdeas = [...ideas]
    .filter(i => i.aiAnalysis)
    .sort((a, b) => (b.aiAnalysis?.impactScore || 0) - (a.aiAnalysis?.impactScore || 0))
    .slice(0, 5)
    .map(i => ({
        name: i.title.length > 12 ? i.title.substring(0, 12) + '...' : i.title,
        fullTitle: i.title,
        score: i.aiAnalysis?.impactScore || 0
    }));

  const totalVotes = ideas.reduce((acc, curr) => acc + curr.votes, 0);
  const avgImpact = ideas.filter(i => i.aiAnalysis).length > 0 
    ? Math.round(ideas.filter(i => i.aiAnalysis).reduce((acc, curr) => acc + (curr.aiAnalysis?.impactScore || 0), 0) / ideas.filter(i => i.aiAnalysis).length)
    : 0;

  return (
    <div className="mb-10 animate-fade-in">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {/* KPI Cards */}
            <div className="bg-gradient-to-br from-violet-500 to-indigo-600 rounded-2xl p-6 text-white shadow-lg shadow-indigo-200">
                <div className="flex items-center gap-3 mb-2 opacity-90">
                    <Activity className="w-5 h-5" />
                    <span className="text-sm font-medium">Всего Идей</span>
                </div>
                <div className="text-4xl font-bold mb-1">{ideas.length}</div>
                <div className="text-xs opacity-75">Активная база знаний</div>
            </div>
            
            <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-soft">
                 <div className="flex items-center gap-3 mb-2 text-slate-500">
                    <TrendingUp className="w-5 h-5 text-emerald-500" />
                    <span className="text-sm font-medium">Общий интерес</span>
                </div>
                <div className="text-4xl font-bold text-slate-800 mb-1">{totalVotes}</div>
                <div className="text-xs text-slate-400">Голосов от сообщества</div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-soft">
                 <div className="flex items-center gap-3 mb-2 text-slate-500">
                    <PieChartIcon className="w-5 h-5 text-blue-500" />
                    <span className="text-sm font-medium">Средний AI Score</span>
                </div>
                <div className="text-4xl font-bold text-slate-800 mb-1">{avgImpact}/100</div>
                <div className="text-xs text-slate-400">Показатель эффективности</div>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Category Chart */}
            <div className="bg-white p-6 rounded-2xl shadow-soft border border-slate-100">
                <h3 className="text-base font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <span className="w-1.5 h-6 bg-primary-500 rounded-full"></span>
                    Распределение по категориям
                </h3>
                <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                    <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                        stroke="none"
                    >
                        {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                    <Legend 
                        verticalAlign="bottom" 
                        height={36} 
                        iconType="circle" 
                        iconSize={8}
                        wrapperStyle={{ fontSize: '12px', color: '#64748b' }}
                    />
                    </PieChart>
                </ResponsiveContainer>
                </div>
            </div>

            {/* Top Impact Chart */}
            <div className="bg-white p-6 rounded-2xl shadow-soft border border-slate-100">
                <h3 className="text-base font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <span className="w-1.5 h-6 bg-emerald-500 rounded-full"></span>
                    Топ-5 идей (AI Impact)
                </h3>
                <div className="h-64">
                    {topImpactIdeas.length > 0 ? (
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={topImpactIdeas} layout="vertical" margin={{ top: 0, right: 30, left: 20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f1f5f9" />
                                <XAxis type="number" domain={[0, 100]} hide />
                                <YAxis type="category" dataKey="name" width={100} tick={{fontSize: 12, fill: '#64748b'}} tickLine={false} axisLine={false} />
                                <Tooltip content={<CustomTooltip />} cursor={{fill: '#f8fafc'}} />
                                <Bar dataKey="score" fill="#8b5cf6" radius={[0, 4, 4, 0]} barSize={16} background={{ fill: '#f1f5f9', radius: [0, 4, 4, 0] }} />
                            </BarChart>
                        </ResponsiveContainer>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-slate-400">
                            <Activity className="w-8 h-8 mb-2 opacity-50" />
                            <span className="text-sm">Нет данных для анализа</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    </div>
  );
};

export default StatsDashboard;