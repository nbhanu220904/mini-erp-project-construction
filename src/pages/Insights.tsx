import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { mockProjects, calculateRisk } from '@/data/mockData';
import { AlertTriangle, TrendingUp, Shield, Zap } from 'lucide-react';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from 'recharts';
import { cn } from '@/lib/utils';

export default function Insights() {
  const projectsWithRisk = mockProjects
    .filter((p) => p.status === 'Active')
    .map((p) => ({
      ...p,
      ...calculateRisk(p),
    }));

  const riskDistribution = [
    { name: 'Low', count: projectsWithRisk.filter((p) => p.riskLevel === 'Low').length, color: '#22c55e' },
    { name: 'Medium', count: projectsWithRisk.filter((p) => p.riskLevel === 'Medium').length, color: '#eab308' },
    { name: 'High', count: projectsWithRisk.filter((p) => p.riskLevel === 'High').length, color: '#f97316' },
    { name: 'Critical', count: projectsWithRisk.filter((p) => p.riskLevel === 'Critical').length, color: '#ef4444' },
  ];

  const radarData = projectsWithRisk.slice(0, 5).map((p) => ({
    project: p.name.length > 12 ? p.name.substring(0, 12) + '...' : p.name,
    riskScore: p.riskScore,
    budgetUsage: Math.round((p.spent / p.budget) * 100),
    progress: p.progress,
  }));

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'Critical':
        return 'text-red-600 bg-red-100 border-red-200';
      case 'High':
        return 'text-orange-600 bg-orange-100 border-orange-200';
      case 'Medium':
        return 'text-yellow-600 bg-yellow-100 border-yellow-200';
      default:
        return 'text-green-600 bg-green-100 border-green-200';
    }
  };

  const getIconForRisk = (level: string) => {
    switch (level) {
      case 'Critical':
      case 'High':
        return AlertTriangle;
      case 'Medium':
        return Zap;
      default:
        return Shield;
    }
  };

  const averageRisk = Math.round(
    projectsWithRisk.reduce((acc, p) => acc + p.riskScore, 0) / projectsWithRisk.length
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-semibold text-foreground">AI Insights</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Risk analysis and predictive insights for your projects
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-xl bg-card p-6 border border-border">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Average Risk Score</p>
                <p className="text-2xl font-semibold text-foreground">{averageRisk}/100</p>
              </div>
            </div>
          </div>
          <div className="rounded-xl bg-card p-6 border border-border">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-destructive/10">
                <AlertTriangle className="h-6 w-6 text-destructive" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Projects at Risk</p>
                <p className="text-2xl font-semibold text-foreground">
                  {projectsWithRisk.filter((p) => p.riskLevel === 'High' || p.riskLevel === 'Critical').length}
                </p>
              </div>
            </div>
          </div>
          <div className="rounded-xl bg-card p-6 border border-border">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-500/10">
                <Shield className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Healthy Projects</p>
                <p className="text-2xl font-semibold text-foreground">
                  {projectsWithRisk.filter((p) => p.riskLevel === 'Low').length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Risk Distribution */}
          <div className="rounded-xl bg-card p-6 border border-border">
            <h3 className="text-lg font-medium text-foreground mb-4">Risk Distribution</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={riskDistribution} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis type="number" tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                  <YAxis dataKey="name" type="category" tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                  <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                    {riskDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Radar Chart */}
          <div className="rounded-xl bg-card p-6 border border-border">
            <h3 className="text-lg font-medium text-foreground mb-4">Project Risk Comparison</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="hsl(var(--border))" />
                  <PolarAngleAxis
                    dataKey="project"
                    tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }}
                  />
                  <PolarRadiusAxis
                    angle={30}
                    domain={[0, 100]}
                    tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }}
                  />
                  <Radar
                    name="Risk Score"
                    dataKey="riskScore"
                    stroke="hsl(var(--destructive))"
                    fill="hsl(var(--destructive))"
                    fillOpacity={0.3}
                  />
                  <Radar
                    name="Budget Usage"
                    dataKey="budgetUsage"
                    stroke="hsl(var(--primary))"
                    fill="hsl(var(--primary))"
                    fillOpacity={0.3}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Risk Details */}
        <div className="rounded-xl bg-card p-6 border border-border">
          <h3 className="text-lg font-medium text-foreground mb-4">Project Risk Analysis</h3>
          <div className="space-y-4">
            {projectsWithRisk.map((project) => {
              const RiskIcon = getIconForRisk(project.riskLevel);
              return (
                <div
                  key={project.id}
                  className="flex items-start gap-4 p-4 rounded-lg bg-background border border-border"
                >
                  <div
                    className={cn(
                      'flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg',
                      getRiskColor(project.riskLevel)
                    )}
                  >
                    <RiskIcon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-foreground">{project.name}</h4>
                      <span
                        className={cn(
                          'inline-flex rounded-full px-2.5 py-1 text-xs font-medium border',
                          getRiskColor(project.riskLevel)
                        )}
                      >
                        {project.riskLevel} Risk ({project.riskScore}/100)
                      </span>
                    </div>
                    <div className="text-sm text-muted-foreground mb-2">
                      Budget: ${(project.spent / 1000000).toFixed(2)}M / ${(project.budget / 1000000).toFixed(2)}M
                      ({Math.round((project.spent / project.budget) * 100)}% used) • Progress: {project.progress}%
                    </div>
                    {project.factors.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {project.factors.map((factor, index) => (
                          <span
                            key={index}
                            className="inline-flex rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground"
                          >
                            {factor}
                          </span>
                        ))}
                      </div>
                    )}
                    {project.factors.length === 0 && (
                      <span className="text-sm text-green-600">No risk factors identified</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
