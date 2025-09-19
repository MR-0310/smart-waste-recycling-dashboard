import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { WasteBreakdown } from '../../types';

interface WasteBreakdownChartProps {
  data: WasteBreakdown[];
}

const WasteBreakdownChart: React.FC<WasteBreakdownChartProps> = ({ data }) => {
  const renderCustomizedLabel = (entry: any) => {
    const percent = ((entry.value / data.reduce((sum, item) => sum + item.amount, 0)) * 100).toFixed(1);
    return `${percent}%`;
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Waste Type Breakdown</h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={renderCustomizedLabel}
              outerRadius={100}
              fill="#8884d8"
              dataKey="amount"
              animationBegin={0}
              animationDuration={800}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip formatter={(value: number) => [`${value} kg`, 'Amount']} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default WasteBreakdownChart;