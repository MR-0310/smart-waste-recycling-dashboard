import React, { useState, useEffect } from 'react';
import { RefreshCw, Recycle } from 'lucide-react';
import { DashboardData } from './types';
import { getMockData, updateMockData } from './data/mockData';
import KPICards from './components/KPICards';
import WasteBreakdownChart from './components/Charts/WasteBreakdownChart';
import RecyclingTrendChart from './components/Charts/RecyclingTrendChart';
import WasteByAreaChart from './components/Charts/WasteByAreaChart';
import BinStatus from './components/BinStatus';
import AlertsPanel from './components/AlertsPanel';
import CommunitySection from './components/CommunitySection';

function App() {
  const [data, setData] = useState<DashboardData>(getMockData());
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    // Initialize data
    setData(updateMockData());
    
    // Set up auto-refresh every 10 seconds
    const interval = setInterval(() => {
      setIsUpdating(true);
      setTimeout(() => {
        setData(updateMockData());
        setLastUpdated(new Date());
        setIsUpdating(false);
      }, 500); // Small delay to show loading state
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const handleManualRefresh = () => {
    setIsUpdating(true);
    setTimeout(() => {
      setData(updateMockData());
      setLastUpdated(new Date());
      setIsUpdating(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-emerald-50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="bg-green-500 p-3 rounded-xl">
              <Recycle className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Smart Waste Management</h1>
              <p className="text-gray-600">Real-time monitoring & analytics dashboard</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm text-gray-600">Last updated</p>
              <p className="text-sm font-medium text-gray-800">
                {lastUpdated.toLocaleTimeString()}
              </p>
            </div>
            <button
              onClick={handleManualRefresh}
              disabled={isUpdating}
              className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-200 hover:bg-gray-50 transition-all duration-200 disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isUpdating ? 'animate-spin' : ''}`} />
              <span className="text-sm font-medium">Refresh</span>
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <KPICards summary={data.summary} />

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
          <WasteBreakdownChart data={data.wasteBreakdown} />
          <RecyclingTrendChart data={data.recyclingTrend} />
          <WasteByAreaChart data={data.areaWaste} />
        </div>

        {/* Bins and Alerts Section */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
          <div className="xl:col-span-2">
            <BinStatus bins={data.bins} />
          </div>
          <div>
            <AlertsPanel alerts={data.alerts} />
          </div>
        </div>

        {/* Community Section */}
        <CommunitySection />

        {/* Footer */}
        <div className="mt-8 pt-6 border-t border-gray-200 text-center">
          <p className="text-sm text-gray-600">
            Smart Waste Management Dashboard • Live Data Simulation • 
            <span className="text-green-600 font-medium"> Auto-refresh every 10 seconds</span>
          </p>
        </div>
      </div>

      {/* Loading Overlay */}
      {isUpdating && (
        <div className="fixed inset-0 bg-black bg-opacity-5 flex items-center justify-center z-50">
          <div className="bg-white p-4 rounded-lg shadow-lg flex items-center gap-3">
            <RefreshCw className="w-5 h-5 animate-spin text-blue-500" />
            <span className="font-medium text-gray-800">Updating data...</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;