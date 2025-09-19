export interface Bin {
  id: string;
  fill: number;
  type: 'Organic' | 'Plastic' | 'E-Waste' | 'Glass' | 'Paper';
  lastCollected: string;
  zone: string;
  location: string;
}

export interface WasteSummary {
  totalWasteKg: number;
  recycledPercent: number;
  landfillPercent: number;
  co2SavedKg: number;
  activeBins: number;
}

export interface WasteBreakdown {
  type: string;
  amount: number;
  color: string;
}

export interface RecyclingTrend {
  date: string;
  recycled: number;
  landfill: number;
}

export interface AreaWaste {
  area: string;
  collected: number;
  recycled: number;
}

export interface Alert {
  id: string;
  type: 'urgent' | 'warning' | 'info';
  message: string;
  binId?: string;
  timestamp: string;
}

export interface DashboardData {
  bins: Bin[];
  summary: WasteSummary;
  wasteBreakdown: WasteBreakdown[];
  recyclingTrend: RecyclingTrend[];
  areaWaste: AreaWaste[];
  alerts: Alert[];
}