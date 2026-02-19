import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { Idea, IdeaCategory } from '../types';

interface StatsDashboardProps {
  ideas: Idea[];
}

const COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#6b7280'];

const StatsDashboard: React.FC<StatsDashboardProps> = ({ ideas }) => {
  
  // Calculate category distribution
  const categoryData = Object.values(IdeaCategory).map(cat => {
    return {
        name: cat,
        value: ideas.filter(i => i.category === cat).length
    };
  }).filter(d => d.value > 0);

  // Calculate top impact ideas (if AI analyzed)
  const topImpactIdeas = [...ideas]
    .filter(i => i.aiAnalysis)
    .sort((a, b) => (b.aiAnalysis?.impactScore || 0) - (a.aiAnalysis?.impactScore || 0))
    .slice(0, 5)
    .map(i => ({
        name: i.title.length > 15 ? i.title.substring(0, 15) + '...' : i.title,
        score: i.aiAnalysis?.impactScore || 0
    }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      
      {/* Category Chart */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Идеи по категориям</h3>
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
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Legend verticalAlign="bottom" height={36} iconType="circle" />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Impact Chart */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Топ-5 идей по влиянию (AI Score)</h3>
        <div className="h-64">
             {topImpactIdeas.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={topImpactIdeas} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f3f4f6" />
                        <XAxis type="number" domain={[0, 100]} hide />
                        <YAxis type="category" dataKey="name" width={100} tick={{fontSize: 12}} />
                        <Tooltip 
                            cursor={{fill: '#eff6ff'}}
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        />
                        <Bar dataKey="score" fill="#6366f1" radius={[0, 4, 4, 0]} barSize={20} />
                    </BarChart>
                </ResponsiveContainer>
             ) : (
                <div className="h-full flex items-center justify-center text-gray-400 text-sm">
                    Нет данных для анализа
                </div>
             )}
        </div>
      </div>

    </div>
  );
};

export default StatsDashboard;