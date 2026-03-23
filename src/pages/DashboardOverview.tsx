import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { useApp } from '@/context/AppContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowUpRight, ArrowDownRight, DollarSign, Activity, CreditCard } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { format } from 'date-fns';

export default function DashboardOverview() {
  const { user } = useAuth();
  const { transactions } = useApp();

  const userTransactions = transactions.filter(tx => tx.userId === user?.uid).slice(0, 5);
  
  const totalExchanged = userTransactions
    .filter(tx => tx.status === 'approved')
    .reduce((sum, tx) => sum + tx.amount, 0);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Overview</h1>
        <p className="text-slate-500 mt-1">Welcome back, {user?.email}</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="border-slate-200 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Total Balance</CardTitle>
            <DollarSign className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900">${user?.balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
            <p className="text-xs text-green-600 flex items-center mt-1 font-medium">
              <ArrowUpRight className="h-3 w-3 mr-1" /> +2.5% from last month
            </p>
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Total Exchanged</CardTitle>
            <Activity className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900">${totalExchanged.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
            <p className="text-xs text-slate-500 mt-1 font-medium">
              Lifetime volume
            </p>
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Active Cards</CardTitle>
            <CreditCard className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900">2</div>
            <p className="text-xs text-slate-500 mt-1 font-medium">
              Linked payment methods
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 border-slate-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-slate-900">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            {userTransactions.length === 0 ? (
              <div className="text-center py-8 text-slate-500">
                No transactions yet. <Link to="/dashboard/exchange" className="text-blue-600 hover:underline">Start trading</Link>
              </div>
            ) : (
              <div className="space-y-6">
                {userTransactions.map((tx) => (
                  <div key={tx.id} className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        tx.type === 'crypto' ? 'bg-orange-100 text-orange-600' :
                        tx.type === 'fiat' ? 'bg-blue-100 text-blue-600' : 'bg-purple-100 text-purple-600'
                      }`}>
                        {tx.type === 'crypto' ? <ArrowUpRight className="w-5 h-5" /> : <ArrowDownRight className="w-5 h-5" />}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-900">
                          {tx.type === 'crypto' ? 'Sold' : 'Exchanged'} {tx.asset}
                        </p>
                        <p className="text-xs text-slate-500">
                          {format(new Date(tx.createdAt), 'MMM dd, yyyy HH:mm')}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-slate-900">
                        {tx.type === 'fiat' ? '₦' : '$'}{tx.total.toLocaleString()}
                      </p>
                      <p className={`text-xs font-medium capitalize ${
                        tx.status === 'approved' ? 'text-green-600' :
                        tx.status === 'rejected' ? 'text-red-600' : 'text-amber-600'
                      }`}>
                        {tx.status}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="col-span-3 border-slate-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-slate-900">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Link to="/dashboard/exchange">
              <Button className="w-full justify-start h-14 text-base bg-slate-50 hover:bg-slate-100 text-slate-900 border border-slate-200" variant="outline">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-3">
                  <ArrowRightLeft className="w-4 h-4" />
                </div>
                Exchange Assets
              </Button>
            </Link>
            <Link to="/dashboard/wallet">
              <Button className="w-full justify-start h-14 text-base bg-slate-50 hover:bg-slate-100 text-slate-900 border border-slate-200" variant="outline">
                <div className="w-8 h-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center mr-3">
                  <DollarSign className="w-4 h-4" />
                </div>
                Deposit Funds
              </Button>
            </Link>
            <Link to="/dashboard/transactions">
              <Button className="w-full justify-start h-14 text-base bg-slate-50 hover:bg-slate-100 text-slate-900 border border-slate-200" variant="outline">
                <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center mr-3">
                  <History className="w-4 h-4" />
                </div>
                View History
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Need to import these icons that were missing
import { ArrowRightLeft, History } from 'lucide-react';
