export interface User {
  id: string;
  username: string;
  email: string;
  role: 'admin' | 'manager' | 'user';
}

export interface Project {
  id: string;
  name: string;
  budget: number;
  spent: number;
  progress: number;
  status: 'Active' | 'Completed' | 'On Hold';
  startDate: string;
  endDate: string;
  riskLevel?: 'Low' | 'Medium' | 'High' | 'Critical';
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  projectId: string;
  projectName: string;
  amount: number;
  status: 'Pending' | 'Paid' | 'Overdue';
  dueDate: string;
  createdAt: string;
}

export interface Account {
  id: string;
  name: string;
  type: 'Asset' | 'Liability' | 'Equity' | 'Revenue' | 'Expense';
  balance: number;
}

export interface RiskInsight {
  projectId: string;
  projectName: string;
  riskScore: number;
  riskLevel: 'Low' | 'Medium' | 'High' | 'Critical';
  factors: string[];
}
