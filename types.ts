
export interface KPI {
  label: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
  description: string;
}

export interface ResumeData {
  id: string;
  user: string;
  status: 'Completed' | 'Processing' | 'Failed' | 'Pending';
  atsScore: number;
  date: string;
}

export interface AIAnalysisLog {
  id: string;
  model: string;
  tokenUsage: number;
  latency: string;
  status: 'Success' | 'Error';
  timestamp: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  status: 'Active' | 'Disabled';
  resumesCount: number;
  lastActivity: string;
}
