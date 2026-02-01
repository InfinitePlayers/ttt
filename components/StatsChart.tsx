import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { GameStats } from '../types';

interface StatsChartProps {
  stats: GameStats;
}

const StatsChart: React.FC<StatsChartProps> = ({ stats }) => {
  const data = [
    { name: 'Player (X)', value: stats.playerWins, color: '#60A5FA' }, // blue-400
    { name: 'Draws', value: stats.draws, color: '#94A3B8' },       // slate-400
    { name: 'Computer (O)', value: stats.aiWins, color: '#FB7185' },    // rose-400
  ];

  return (
    <div className="w-full h-64 bg-slate-800/50 rounded-2xl p-4 border border-slate-700 shadow-xl backdrop-blur-sm">
      <h3 className="text-slate-300 text-sm font-semibold mb-4 uppercase tracking-wider text-center">Session Statistics</h3>
      <ResponsiveContainer width="100%" height="80%">
        <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
          <XAxis type="number" hide />
          <YAxis 
            dataKey="name" 
            type="category" 
            width={90} 
            tick={{ fill: '#CBD5E1', fontSize: 12 }} 
            axisLine={false}
            tickLine={false}
          />
          <Tooltip 
            cursor={{ fill: 'transparent' }}
            contentStyle={{ backgroundColor: '#1E293B', borderColor: '#334155', color: '#F1F5F9' }}
            itemStyle={{ color: '#F1F5F9' }}
          />
          <Bar dataKey="value" radius={[0, 4, 4, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default StatsChart;