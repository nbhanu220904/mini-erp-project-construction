import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { mockInvoices, mockAccounts } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Plus, Search, FileText, CreditCard } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Finance() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredInvoices = mockInvoices.filter(
    (invoice) =>
      invoice.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      invoice.projectName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusStyles = (status: string) => {
    switch (status) {
      case 'Paid':
        return 'bg-green-100 text-green-700';
      case 'Overdue':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-yellow-100 text-yellow-700';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Asset':
        return 'text-primary';
      case 'Liability':
        return 'text-destructive';
      case 'Revenue':
        return 'text-green-600';
      case 'Expense':
        return 'text-orange-600';
      default:
        return 'text-muted-foreground';
    }
  };

  const totalAssets = mockAccounts
    .filter((a) => a.type === 'Asset')
    .reduce((acc, a) => acc + a.balance, 0);
  const totalLiabilities = mockAccounts
    .filter((a) => a.type === 'Liability')
    .reduce((acc, a) => acc + a.balance, 0);
  const totalRevenue = mockAccounts
    .filter((a) => a.type === 'Revenue')
    .reduce((acc, a) => acc + a.balance, 0);
  const totalExpenses = mockAccounts
    .filter((a) => a.type === 'Expense')
    .reduce((acc, a) => acc + a.balance, 0);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">Finance</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Manage invoices and track financial accounts
            </p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Create Invoice
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid gap-4 md:grid-cols-4">
          <div className="rounded-xl bg-card p-4 border border-border">
            <p className="text-sm text-muted-foreground">Total Assets</p>
            <p className="text-2xl font-semibold text-primary mt-1">
              ${(totalAssets / 1000000).toFixed(2)}M
            </p>
          </div>
          <div className="rounded-xl bg-card p-4 border border-border">
            <p className="text-sm text-muted-foreground">Total Liabilities</p>
            <p className="text-2xl font-semibold text-destructive mt-1">
              ${(totalLiabilities / 1000000).toFixed(2)}M
            </p>
          </div>
          <div className="rounded-xl bg-card p-4 border border-border">
            <p className="text-sm text-muted-foreground">Revenue (YTD)</p>
            <p className="text-2xl font-semibold text-green-600 mt-1">
              ${(totalRevenue / 1000000).toFixed(2)}M
            </p>
          </div>
          <div className="rounded-xl bg-card p-4 border border-border">
            <p className="text-sm text-muted-foreground">Net Income</p>
            <p className="text-2xl font-semibold text-foreground mt-1">
              ${((totalRevenue - totalExpenses) / 1000000).toFixed(2)}M
            </p>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="invoices" className="space-y-4">
          <TabsList>
            <TabsTrigger value="invoices" className="gap-2">
              <FileText className="h-4 w-4" />
              Invoices
            </TabsTrigger>
            <TabsTrigger value="accounts" className="gap-2">
              <CreditCard className="h-4 w-4" />
              General Ledger
            </TabsTrigger>
          </TabsList>

          <TabsContent value="invoices" className="space-y-4">
            {/* Search */}
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search invoices..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Invoices Table */}
            <div className="rounded-xl bg-card border border-border overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Invoice #</TableHead>
                    <TableHead>Project</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredInvoices.map((invoice) => (
                    <TableRow key={invoice.id} className="cursor-pointer hover:bg-accent/50">
                      <TableCell className="font-medium">{invoice.invoiceNumber}</TableCell>
                      <TableCell>{invoice.projectName}</TableCell>
                      <TableCell>${invoice.amount.toLocaleString()}</TableCell>
                      <TableCell>{new Date(invoice.dueDate).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <span
                          className={cn(
                            'inline-flex rounded-full px-2 py-0.5 text-xs font-medium',
                            getStatusStyles(invoice.status)
                          )}
                        >
                          {invoice.status}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          <TabsContent value="accounts" className="space-y-4">
            {/* Accounts Table */}
            <div className="rounded-xl bg-card border border-border overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Account Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead className="text-right">Balance</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockAccounts.map((account) => (
                    <TableRow key={account.id}>
                      <TableCell className="font-medium">{account.name}</TableCell>
                      <TableCell>
                        <span className={cn('font-medium', getTypeColor(account.type))}>
                          {account.type}
                        </span>
                      </TableCell>
                      <TableCell className="text-right font-mono">
                        ${account.balance.toLocaleString()}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
