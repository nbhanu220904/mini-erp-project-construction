import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Building2, BarChart3, Shield, Zap, ArrowRight } from 'lucide-react';

const features = [
  {
    icon: BarChart3,
    title: 'Project Tracking',
    description: 'Monitor budgets, timelines, and progress across all your construction projects.',
  },
  {
    icon: Shield,
    title: 'Financial Management',
    description: 'Handle invoicing, accounts, and maintain a complete general ledger.',
  },
  {
    icon: Zap,
    title: 'AI Risk Insights',
    description: 'Identify potential project risks early with intelligent analytics.',
  },
];

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <Building2 className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-semibold text-foreground">Construction ERP</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button variant="ghost">Sign in</Button>
            </Link>
            <Link to="/login">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              Enterprise Resource Planning for Construction
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tight">
              Build projects.{' '}
              <span className="text-primary">Not spreadsheets.</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The complete ERP solution designed specifically for construction companies. 
              Manage projects, track finances, and leverage AI insights to reduce risk.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link to="/login">
                <Button size="lg" className="gap-2">
                  Start Free Trial
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button size="lg" variant="outline">
                  View Demo
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-card border-y border-border">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground">Everything you need to succeed</h2>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
              Powerful tools to manage every aspect of your construction business
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl bg-background p-6 border border-border hover:shadow-md transition-shadow"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto rounded-2xl bg-primary p-8 md:p-12">
            <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
              Ready to transform your construction business?
            </h2>
            <p className="text-primary-foreground/80 mb-6">
              Join thousands of construction companies already using our platform.
            </p>
            <Link to="/login">
              <Button size="lg" variant="secondary">
                Get Started Today
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2024 Construction ERP. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
