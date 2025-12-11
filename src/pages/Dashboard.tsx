import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { mockProjects, mockInvoices, mockAccounts, calculateRisk } from '@/data/mockData';
import { DollarSign, FolderKanban, AlertTriangle, TrendingUp } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from 'recharts';

const COLORS = ['hsl(200, 98%, 39%)', 'hsl(215, 24%, 26%)', 'hsl(215, 20%, 65%)', 'hsl(0, 72%, 50%)'];

export default function Dashboard() {
  const totalRevenue = mockAccounts.find((a) => a.name === 'Construction Revenue')?.balance || 0;
  const activeProjects = mockProjects.filter((p) => p.status === 'Active').length;
  const pendingInvoices = mockInvoices.filter((i) => i.status === 'Pending').reduce((acc, i) => acc + i.amount, 0);
  
  const projectsWithRisk = mockProjects.map((p) => ({
    ...p,
    ...calculateRisk(p),
  }));
  
  const highRiskProjects = projectsWithRisk.filter(
    (p) => p.riskLevel === 'High' || p.riskLevel === 'Critical'
  ).length;

  const budgetData = mockProjects.slice(0, 4).map((p) => ({
    name: p.name.length > 15 ? p.name.substring(0, 15) + '...' : p.name,
    budget: p.budget / 1000,
    spent: p.spent / 1000,
  }));

  const statusData = [
    { name: 'Active', value: mockProjects.filter((p) => p.status === 'Active').length },
    { name: 'Completed', value: mockProjects.filter((p) => p.status === 'Completed').length },
    { name: 'On Hold', value: mockProjects.filter((p) => p.status === 'On Hold').length },
  ];

  const cashFlowData = [
    { month: 'Jul', inflow: 420, outflow: 380 },
    { month: 'Aug', inflow: 530, outflow: 420 },
    { month: 'Sep', inflow: 480, outflow: 450 },
    { month: 'Oct', inflow: 620, outflow: 510 },
    { month: 'Nov', inflow: 580, outflow: 490 },
    { month: 'Dec', inflow: 650, outflow: 520 },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Dashboard</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Overview of your construction business performance
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <StatsCard
            title="Total Revenue"
            value={`$${(totalRevenue / 1000000).toFixed(2)}M`}
            change="+12.5% from last month"
            changeType="positive"
            icon={DollarSign}
          />
          <StatsCard
            title="Active Projects"
            value={activeProjects.toString()}
            change={`${mockProjects.length} total projects`}
            changeType="neutral"
            icon={FolderKanban}
          />
          <StatsCard
            title="Pending Invoices"
            value={`$${(pendingInvoices / 1000).toFixed(0)}K`}
            change={`${mockInvoices.filter((i) => i.status === 'Pending').length} invoices`}
            changeType="neutral"
            icon={TrendingUp}
          />
          <StatsCard
            title="High Risk Projects"
            value={highRiskProjects.toString()}
            change="Requires attention"
            changeType={highRiskProjects > 0 ? 'negative' : 'positive'}
            icon={AlertTriangle}
          />
        </div>

        {/* Charts Row */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Budget vs Spent Chart */}
          <div className="rounded-xl bg-card p-6 border border-border">
            <h3 className="text-lg font-medium text-foreground mb-4">Budget vs Spent (in $K)</h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={budgetData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                  <YAxis tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                  <Bar dataKey="budget" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} name="Budget" />
                  <Bar dataKey="spent" fill="hsl(var(--secondary))" radius={[4, 4, 0, 0]} name="Spent" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Cash Flow Chart */}
          <div className="rounded-xl bg-card p-6 border border-border">
            <h3 className="text-lg font-medium text-foreground mb-4">Cash Flow Trend (in $K)</h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={cashFlowData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                  <YAxis tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                  <Line type="monotone" dataKey="inflow" stroke="hsl(var(--primary))" strokeWidth={2} name="Inflow" />
                  <Line type="monotone" dataKey="outflow" stroke="hsl(var(--destructive))" strokeWidth={2} name="Outflow" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Project Status */}
          <div className="rounded-xl bg-card p-6 border border-border">
            <h3 className="text-lg font-medium text-foreground mb-4">Project Status</h3>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {statusData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-4 mt-4">
              {statusData.map((item, index) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: COLORS[index] }}
                  />
                  <span className="text-sm text-muted-foreground">{item.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Invoices */}
          <div className="lg:col-span-2 rounded-xl bg-card p-6 border border-border">
            <h3 className="text-lg font-medium text-foreground mb-4">Recent Invoices</h3>
            <div className="space-y-3">
              {mockInvoices.slice(0, 4).map((invoice) => (
                <div
                  key={invoice.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-background border border-border"
                >
                  <div>
                    <p className="text-sm font-medium text-foreground">{invoice.invoiceNumber}</p>
                    <p className="text-xs text-muted-foreground">{invoice.projectName}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-foreground">
                      ${invoice.amount.toLocaleString()}
                    </p>
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                        invoice.status === 'Paid'
                          ? 'bg-green-100 text-green-700'
                          : invoice.status === 'Overdue'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}
                    >
                      {invoice.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
