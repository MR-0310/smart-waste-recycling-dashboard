import React from 'react';
import { QrCode, Trophy, Users, Smartphone } from 'lucide-react';

const CommunitySection: React.FC = () => {
  const leaderboardData = [
    { rank: 1, area: 'University District', score: 94, trend: '+5%' },
    { rank: 2, area: 'Downtown Core', score: 89, trend: '+3%' },
    { rank: 3, area: 'Residential East', score: 87, trend: '+2%' },
    { rank: 4, area: 'Commercial West', score: 82, trend: '+1%' },
    { rank: 5, area: 'Industrial Zone', score: 76, trend: '-2%' }
  ];

  const getRankStyle = (rank: number) => {
    switch (rank) {
      case 1:
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 2:
        return 'bg-gray-100 text-gray-800 border-gray-300';
      case 3:
        return 'bg-orange-100 text-orange-800 border-orange-300';
      default:
        return 'bg-blue-50 text-blue-800 border-blue-200';
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* QR Code Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <Smartphone className="w-5 h-5 text-blue-500" />
          Citizen Reporting
        </h3>
        
        <div className="text-center">
          <div className="bg-gray-100 rounded-lg p-8 mb-4 inline-block">
            <QrCode className="w-24 h-24 text-gray-600 mx-auto" />
          </div>
          <h4 className="font-semibold text-gray-800 mb-2">Report Issues Instantly</h4>
          <p className="text-sm text-gray-600 mb-4">
            Scan to report overflowing bins, missed pickups, or contamination issues
          </p>
          <div className="bg-green-50 p-3 rounded-lg">
            <div className="flex items-center justify-center gap-2 text-green-700 text-sm font-medium">
              <Users className="w-4 h-4" />
              1,247 reports submitted this month
            </div>
          </div>
        </div>
      </div>

      {/* Leaderboard Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <Trophy className="w-5 h-5 text-yellow-500" />
          Recycling Leaderboard
        </h3>
        
        <div className="space-y-3">
          {leaderboardData.map((item) => (
            <div
              key={item.rank}
              className={`flex items-center gap-3 p-3 rounded-lg border transition-all duration-200 hover:shadow-sm ${getRankStyle(item.rank)}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${getRankStyle(item.rank)}`}>
                #{item.rank}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm truncate">{item.area}</p>
                <p className="text-xs opacity-75">Recycling Score</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-lg">{item.score}</p>
                <p className={`text-xs ${item.trend.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                  {item.trend}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="text-center text-sm text-gray-600">
            <p>Updated weekly • <span className="text-green-600 font-medium">Next update in 3 days</span></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunitySection;