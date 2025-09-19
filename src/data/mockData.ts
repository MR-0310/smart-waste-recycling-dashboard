import { DashboardData, Bin, Alert } from '../types';
import { format, subDays, addHours } from 'date-fns';

const wasteTypes = ['Organic', 'Plastic', 'E-Waste', 'Glass', 'Paper'] as const;
const zones = ['Zone A', 'Zone B', 'Zone C', 'Zone D'];
const areas = ['Downtown', 'Residential', 'Industrial', 'Commercial', 'University'];

const wasteColors = {
  Organic: '#22c55e',
  Plastic: '#3b82f6',
  'E-Waste': '#f59e0b',
  Glass: '#06b6d4',
  Paper: '#8b5cf6'
};

// Generate initial bins
const generateInitialBins = (): Bin[] => {
  const bins: Bin[] = [];
  for (let i = 1; i <= 24; i++) {
    const binId = `BIN-${String(i).padStart(3, '0')}`;
    const type = wasteTypes[Math.floor(Math.random() * wasteTypes.length)];
    const zone = zones[Math.floor(Math.random() * zones.length)];
    const lastCollected = format(
      addHours(new Date(), -Math.floor(Math.random() * 48)),
      'yyyy-MM-dd HH:mm'
    );
    
    bins.push({
      id: binId,
      fill: Math.floor(Math.random() * 100),
      type,
      zone,
      location: `${zone} - Street ${i}`,
      lastCollected
    });
  }
  return bins;
};

// Generate recycling trend data
const generateRecyclingTrend = () => {
  const trend = [];
  for (let i = 6; i >= 0; i--) {
    const date = format(subDays(new Date(), i), 'MMM dd');
    trend.push({
      date,
      recycled: Math.floor(Math.random() * 500) + 400,
      landfill: Math.floor(Math.random() * 200) + 100
    });
  }
  return trend;
};

// Generate area waste data
const generateAreaWaste = () => {
  return areas.map(area => ({
    area,
    collected: Math.floor(Math.random() * 300) + 200,
    recycled: Math.floor(Math.random() * 200) + 150
  }));
};

let currentData: DashboardData = {
  bins: generateInitialBins(),
  summary: {
    totalWasteKg: 0,
    recycledPercent: 0,
    landfillPercent: 0,
    co2SavedKg: 0,
    activeBins: 0
  },
  wasteBreakdown: [],
  recyclingTrend: generateRecyclingTrend(),
  areaWaste: generateAreaWaste(),
  alerts: []
};

const updateSummary = (bins: Bin[]) => {
  const totalWaste = bins.reduce((sum, bin) => sum + (bin.fill * 10), 0); // Assume each % = 10kg
  const recycledPercent = Math.floor(Math.random() * 30) + 55; // 55-85%
  const landfillPercent = 100 - recycledPercent;
  const co2Saved = Math.floor(totalWaste * 0.3); // Rough calculation
  
  return {
    totalWasteKg: totalWaste,
    recycledPercent,
    landfillPercent,
    co2SavedKg: co2Saved,
    activeBins: bins.filter(bin => bin.fill > 10).length
  };
};

const updateWasteBreakdown = (bins: Bin[]) => {
  const breakdown = Object.entries(wasteColors).map(([type, color]) => {
    const typeBins = bins.filter(bin => bin.type === type);
    const amount = typeBins.reduce((sum, bin) => sum + bin.fill, 0);
    return { type, amount, color };
  });
  
  return breakdown.filter(item => item.amount > 0);
};

const generateAlerts = (bins: Bin[]): Alert[] => {
  const alerts: Alert[] = [];
  let alertId = 1;
  
  // Check for full bins
  const fullBins = bins.filter(bin => bin.fill >= 80);
  fullBins.forEach(bin => {
    alerts.push({
      id: `alert-${alertId++}`,
      type: 'urgent',
      message: `${bin.id} in ${bin.zone} is ${bin.fill}% full and needs immediate collection`,
      binId: bin.id,
      timestamp: format(new Date(), 'HH:mm')
    });
  });
  
  // Check for missed pickups (simplified - assume last collected > 24h ago)
  const now = new Date();
  const missedBins = bins.filter(bin => {
    const lastCollected = new Date(bin.lastCollected);
    const hoursDiff = (now.getTime() - lastCollected.getTime()) / (1000 * 60 * 60);
    return hoursDiff > 24 && bin.fill > 60;
  });
  
  missedBins.forEach(bin => {
    alerts.push({
      id: `alert-${alertId++}`,
      type: 'warning',
      message: `Missed pickup: ${bin.id} hasn't been collected in over 24 hours`,
      binId: bin.id,
      timestamp: format(new Date(), 'HH:mm')
    });
  });
  
  // Zone suggestions
  const zoneStats = zones.map(zone => ({
    zone,
    urgentBins: bins.filter(bin => bin.zone === zone && bin.fill >= 80).length
  }));
  
  const urgentZones = zoneStats.filter(z => z.urgentBins >= 2);
  urgentZones.forEach(zone => {
    alerts.push({
      id: `alert-${alertId++}`,
      type: 'info',
      message: `${zone.zone} has ${zone.urgentBins} bins needing urgent collection`,
      timestamp: format(new Date(), 'HH:mm')
    });
  });
  
  return alerts.slice(0, 5); // Limit to 5 most recent alerts
};

export const getMockData = (): DashboardData => {
  return { ...currentData };
};

export const updateMockData = (): DashboardData => {
  // Simulate bin fill level changes
  currentData.bins = currentData.bins.map(bin => {
    let newFill = bin.fill;
    
    // Simulate random fill level changes
    const change = Math.floor(Math.random() * 10) - 4; // -4 to +5
    newFill = Math.max(0, Math.min(100, newFill + change));
    
    // Occasionally "empty" a full bin (simulate collection)
    if (bin.fill >= 80 && Math.random() < 0.1) {
      newFill = Math.floor(Math.random() * 20); // Reset to 0-20%
      bin.lastCollected = format(new Date(), 'yyyy-MM-dd HH:mm');
    }
    
    return { ...bin, fill: newFill };
  });
  
  // Update summary
  currentData.summary = updateSummary(currentData.bins);
  
  // Update waste breakdown
  currentData.wasteBreakdown = updateWasteBreakdown(currentData.bins);
  
  // Generate new alerts
  currentData.alerts = generateAlerts(currentData.bins);
  
  return { ...currentData };
};