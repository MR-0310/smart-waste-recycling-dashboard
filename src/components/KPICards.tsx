import React from 'react';
import { Trash2, Recycle, Leaf, Activity } from 'lucide-react';
import { WasteSummary } from '../types';

interface KPICardsProps {
  summary: WasteSummary;
}

const KPICards: React.FC<KPICardsProps> = ({ summary }) => {
  const cards = [
    {
      title: 'Total Waste Collected',
      value: `${summary.totalWasteKg.toLocaleString()} kg`,
      icon: Trash2,
      color: 'bg-blue-500',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-700'
    },
    {
      title: 'Waste Recycled',
      value: `${summary.recycledPercent}%`,
      icon: Recycle,
      color: 'bg-green-500',
      bgColor: 'bg-green-50',
      textColor: 'text-green-700'
    },
    {
      title: 'CO₂ Emissions Saved',
      value: `${summary.co2SavedKg} kg`,
      icon: Leaf,
      color: 'bg-emerald-500',
      bgColor: 'bg-emerald-50',
      textColor: 'text-emerald-700'
    },
    {
      title: 'Active Smart Bins',
      value: summary.activeBins.toString(),
      icon: Activity,
      color: 'bg-purple-500',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-700'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {cards.map((card, index) => (
        <div
          key={index}
          className={`${card.bgColor} p-6 rounded-xl shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-md hover:scale-105`}
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`p-3 ${card.color} rounded-lg`}>
              <card.icon className="w-6 h-6 text-white" />
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600 mb-1">{card.title}</p>
              <p className={`text-2xl font-bold ${card.textColor}`}>{card.value}</p>
            </div>
          </div>
          <div className="flex items-center text-sm">
            <span className="text-green-600 font-medium">↗ Today</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default KPICards;