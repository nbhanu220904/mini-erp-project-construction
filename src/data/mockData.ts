import { Project, Invoice, Account, User } from '@/types';

export const mockUser: User = {
  id: '1',
  username: 'admin',
  email: 'admin@construction-erp.com',
  role: 'admin',
};

export const mockProjects: Project[] = [
  {
    id: '1',
    name: 'Downtown Office Tower',
    budget: 2500000,
    spent: 1875000,
    progress: 65,
    status: 'Active',
    startDate: '2024-01-15',
    endDate: '2025-06-30',
  },
  {
    id: '2',
    name: 'Riverside Apartments',
    budget: 1800000,
    spent: 1620000,
    progress: 80,
    status: 'Active',
    startDate: '2024-03-01',
    endDate: '2025-02-28',
  },
  {
    id: '3',
    name: 'Highway Bridge Repair',
    budget: 750000,
    spent: 825000,
    progress: 45,
    status: 'Active',
    startDate: '2024-06-01',
    endDate: '2025-01-15',
  },
  {
    id: '4',
    name: 'Shopping Mall Extension',
    budget: 3200000,
    spent: 960000,
    progress: 30,
    status: 'Active',
    startDate: '2024-08-01',
    endDate: '2025-12-31',
  },
  {
    id: '5',
    name: 'Community Center',
    budget: 950000,
    spent: 950000,
    progress: 100,
    status: 'Completed',
    startDate: '2023-09-01',
    endDate: '2024-09-30',
  },
];

export const mockInvoices: Invoice[] = [
  {
    id: '1',
    invoiceNumber: 'INV-2024-001',
    projectId: '1',
    projectName: 'Downtown Office Tower',
    amount: 125000,
    status: 'Paid',
    dueDate: '2024-11-15',
    createdAt: '2024-10-15',
  },
  {
    id: '2',
    invoiceNumber: 'INV-2024-002',
    projectId: '2',
    projectName: 'Riverside Apartments',
    amount: 85000,
    status: 'Pending',
    dueDate: '2024-12-20',
    createdAt: '2024-11-20',
  },
  {
    id: '3',
    invoiceNumber: 'INV-2024-003',
    projectId: '3',
    projectName: 'Highway Bridge Repair',
    amount: 150000,
    status: 'Overdue',
    dueDate: '2024-11-01',
    createdAt: '2024-10-01',
  },
  {
    id: '4',
    invoiceNumber: 'INV-2024-004',
    projectId: '4',
    projectName: 'Shopping Mall Extension',
    amount: 200000,
    status: 'Pending',
    dueDate: '2024-12-31',
    createdAt: '2024-11-30',
  },
  {
    id: '5',
    invoiceNumber: 'INV-2024-005',
    projectId: '1',
    projectName: 'Downtown Office Tower',
    amount: 95000,
    status: 'Paid',
    dueDate: '2024-10-30',
    createdAt: '2024-09-30',
  },
];

export const mockAccounts: Account[] = [
  { id: '1', name: 'Accounts Receivable', type: 'Asset', balance: 435000 },
  { id: '2', name: 'Cash', type: 'Asset', balance: 1250000 },
  { id: '3', name: 'Equipment', type: 'Asset', balance: 890000 },
  { id: '4', name: 'Accounts Payable', type: 'Liability', balance: 320000 },
  { id: '5', name: 'Bank Loan', type: 'Liability', balance: 1500000 },
  { id: '6', name: 'Owner Equity', type: 'Equity', balance: 2500000 },
  { id: '7', name: 'Construction Revenue', type: 'Revenue', balance: 4850000 },
  { id: '8', name: 'Material Costs', type: 'Expense', balance: 2100000 },
  { id: '9', name: 'Labor Costs', type: 'Expense', balance: 1650000 },
];

export const calculateRisk = (project: Project) => {
  let riskScore = 0;
  const factors: string[] = [];

  // Budget usage vs Progress check
  const budgetUsedPercent = (project.spent / project.budget) * 100;
  
  if (budgetUsedPercent > project.progress + 20) {
    riskScore += 40;
    factors.push('Budget overrun relative to progress');
  }
  
  if (project.spent > project.budget) {
    riskScore += 30;
    factors.push('Exceeded allocated budget');
  }

  // Timeline check
  const startDate = new Date(project.startDate);
  const endDate = new Date(project.endDate);
  const today = new Date();
  const totalDays = (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24);
  const daysElapsed = (today.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24);
  const timeProgress = (daysElapsed / totalDays) * 100;
  
  if (timeProgress > project.progress + 15) {
    riskScore += 20;
    factors.push('Behind schedule');
  }

  // Determine risk level
  let riskLevel: 'Low' | 'Medium' | 'High' | 'Critical';
  if (riskScore >= 60) riskLevel = 'Critical';
  else if (riskScore >= 40) riskLevel = 'High';
  else if (riskScore >= 20) riskLevel = 'Medium';
  else riskLevel = 'Low';

  return { riskScore, riskLevel, factors };
};
