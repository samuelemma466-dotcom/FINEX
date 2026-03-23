import React from 'react';
import { useApp } from '@/context/AppContext';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { format } from 'date-fns';
import { CheckCircle2, XCircle, Clock } from 'lucide-react';
import { toast } from 'sonner';

export default function AdminTransactions() {
  const { transactions, updateTransactionStatus } = useApp();

  const handleApprove = (id: string) => {
    updateTransactionStatus(id, 'approved');
    toast.success('Transaction approved');
  };

  const handleReject = (id: string) => {
    updateTransactionStatus(id, 'rejected');
    toast.error('Transaction rejected');
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle2 className="w-4 h-4 text-green-600" />;
      case 'rejected': return <XCircle className="w-4 h-4 text-red-600" />;
      default: return <Clock className="w-4 h-4 text-amber-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-50 text-green-700 border-green-200';
      case 'rejected': return 'bg-red-50 text-red-700 border-red-200';
      default: return 'bg-amber-50 text-amber-700 border-amber-200';
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Manage Transactions</h1>
        <p className="text-slate-500 mt-1">Review and approve user exchange requests.</p>
      </div>

      <Card className="border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 font-semibold">ID / Date</th>
                <th className="px-6 py-4 font-semibold">User ID</th>
                <th className="px-6 py-4 font-semibold">Type / Asset</th>
                <th className="px-6 py-4 font-semibold text-right">Amount</th>
                <th className="px-6 py-4 font-semibold text-right">Total Value</th>
                <th className="px-6 py-4 font-semibold text-center">Status</th>
                <th className="px-6 py-4 font-semibold text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {transactions.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center text-slate-500">
                    No transactions found.
                  </td>
                </tr>
              ) : (
                transactions.map((tx) => (
                  <tr key={tx.id} className="bg-white hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-mono text-xs text-slate-500 mb-1">#{tx.id.toUpperCase()}</div>
                      <div className="text-slate-600 whitespace-nowrap">
                        {format(new Date(tx.createdAt), 'MMM dd, yyyy HH:mm')}
                      </div>
                    </td>
                    <td className="px-6 py-4 font-mono text-xs text-slate-500">
                      {tx.userId}
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-slate-900">{tx.asset}</div>
                      <div className="text-xs text-slate-500 capitalize">{tx.type}</div>
                    </td>
                    <td className="px-6 py-4 text-right font-medium text-slate-700">
                      {tx.amount.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-right font-bold text-slate-900">
                      {tx.type === 'crypto' ? '$' : '₦'}{tx.total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </td>
                    <td className="px-6 py-4">
                      <div className={`flex items-center justify-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-semibold capitalize mx-auto w-fit ${getStatusColor(tx.status)}`}>
                        {getStatusIcon(tx.status)}
                        {tx.status}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      {tx.status === 'pending' ? (
                        <div className="flex items-center justify-center gap-2">
                          <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white h-8 px-3" onClick={() => handleApprove(tx.id)}>
                            Approve
                          </Button>
                          <Button size="sm" variant="destructive" className="h-8 px-3" onClick={() => handleReject(tx.id)}>
                            Reject
                          </Button>
                        </div>
                      ) : (
                        <span className="text-slate-400 text-xs font-medium">Processed</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
