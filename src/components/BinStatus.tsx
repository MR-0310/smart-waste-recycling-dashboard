import React from 'react';
import { Trash2, MapPin, Clock } from 'lucide-react';
import { Bin } from '../types';

interface BinStatusProps {
  bins: Bin[];
}

const BinStatus: React.FC<BinStatusProps> = ({ bins }) => {
  const getBinStatusColor = (fill: number) => {
    if (fill >= 80) return 'bg-red-100 border-red-300 text-red-800';
    if (fill >= 40) return 'bg-yellow-100 border-yellow-300 text-yellow-800';
    return 'bg-green-100 border-green-300 text-green-800';
  };

  const getFillIndicatorColor = (fill: number) => {
    if (fill >= 80) return 'bg-red-500';
    if (fill >= 40) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getStatusText = (fill: number) => {
    if (fill >= 80) return 'Urgent';
    if (fill >= 40) return 'Warning';
    return 'Good';
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-800">Smart Bin Status</h3>
        <div className="flex gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="text-gray-600">Good (&lt;40%)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <span className="text-gray-600">Warning (40-79%)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <span className="text-gray-600">Urgent (≥80%)</span>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {bins.map((bin) => (
          <div
            key={bin.id}
            className={`p-4 rounded-lg border-2 transition-all duration-300 hover:shadow-md ${getBinStatusColor(bin.fill)}`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Trash2 className="w-4 h-4" />
                <span className="font-semibold text-sm">{bin.id}</span>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getBinStatusColor(bin.fill)}`}>
                {getStatusText(bin.fill)}
              </span>
            </div>
            
            <div className="mb-3">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Fill Level</span>
                <span className="text-sm font-bold">{bin.fill}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-500 ${getFillIndicatorColor(bin.fill)}`}
                  style={{ width: `${bin.fill}%` }}
                ></div>
              </div>
            </div>
            
            <div className="space-y-2 text-xs text-gray-600">
              <div className="flex items-center gap-2">
                <span className="font-medium">Type:</span>
                <span className="bg-gray-100 px-2 py-1 rounded">{bin.type}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3 h-3" />
                <span>{bin.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3 h-3" />
                <span>Last: {bin.lastCollected}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BinStatus;