
import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  Briefcase, 
  Zap, 
  BarChart, 
  Settings,
  User as UserIcon,
  LogOut,
  Bell
} from 'lucide-react';
import { KPI, ResumeData, AIAnalysisLog, User } from './types';

export const COLORS = {
  primary: '#4f46e5', // Indigo-600
  secondary: '#64748b', // Slate-500
  success: '#22c55e', // Green-500
  danger: '#ef4444', // Red-500
  warning: '#f59e0b', // Amber-500
  bg: '#f8fafc'
};

export const NAVIGATION_ITEMS = [
  { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/' },
  { name: 'Users', icon: <Users size={20} />, path: '/users' },
  { name: 'Resumes', icon: <FileText size={20} />, path: '/resumes' },
  { name: 'Job Descriptions', icon: <Briefcase size={20} />, path: '/jobs' },
  { name: 'AI Analysis', icon: <Zap size={20} />, path: '/ai' },
  { name: 'Reports', icon: <BarChart size={20} />, path: '/reports' },
  { name: 'Settings', icon: <Settings size={20} />, path: '/settings' },
];

export const MOCK_KPIS: KPI[] = [
  { label: 'Total Users', value: '12,482', change: '+12%', trend: 'up', description: 'Total registered unique accounts' },
  { label: 'Resumes Processed', value: '45,290', change: '+5%', trend: 'up', description: 'Count of AI-enhanced resumes' },
  { label: 'Avg ATS Score', value: '78.5%', change: '+2.4%', trend: 'up', description: 'Average score across all generations' },
  { label: 'AI Requests Today', value: '3,210', change: '-4%', trend: 'down', description: 'Total LLM API calls in last 24h' },
  { label: 'Failed Analyses', value: '24', change: '-10%', trend: 'up', description: 'Errors in the last 24 hours' },
];

export const MOCK_RESUMES: ResumeData[] = [
  { id: 'RS-9201', user: 'Alex Johnson', status: 'Completed', atsScore: 88, date: '2023-10-24 14:20' },
  { id: 'RS-9202', user: 'Sarah Smith', status: 'Processing', atsScore: 0, date: '2023-10-24 14:35' },
  { id: 'RS-9203', user: 'Michael Brown', status: 'Completed', atsScore: 64, date: '2023-10-24 13:10' },
  { id: 'RS-9204', user: 'Emily Davis', status: 'Failed', atsScore: 0, date: '2023-10-24 12:45' },
  { id: 'RS-9205', user: 'Robert Wilson', status: 'Completed', atsScore: 92, date: '2023-10-24 12:15' },
];

export const MOCK_AI_LOGS: AIAnalysisLog[] = [
  { id: 'AN-101', model: 'gemini-3-flash-preview', tokenUsage: 1420, latency: '1.2s', status: 'Success', timestamp: '2023-10-24 14:40' },
  { id: 'AN-102', model: 'gemini-3-flash-preview', tokenUsage: 2100, latency: '2.5s', status: 'Success', timestamp: '2023-10-24 14:38' },
  { id: 'AN-103', model: 'gemini-3-pro-preview', tokenUsage: 850, latency: '4.1s', status: 'Error', timestamp: '2023-10-24 14:35' },
];

export const MOCK_USERS: User[] = [
  { id: 'USR-001', name: 'John Doe', email: 'john@example.com', status: 'Active', resumesCount: 12, lastActivity: '2 mins ago' },
  { id: 'USR-002', name: 'Jane Roe', email: 'jane@example.com', status: 'Active', resumesCount: 3, lastActivity: '1 hour ago' },
  { id: 'USR-003', name: 'Bill Nye', email: 'science@example.com', status: 'Disabled', resumesCount: 45, lastActivity: '3 days ago' },
];
