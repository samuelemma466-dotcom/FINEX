import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CreditCard, Plus, ArrowUpRight, ArrowDownRight, Wallet as WalletIcon } from 'lucide-react';

export default function Wallet() {
  const { user } = useAuth();

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Wallet</h1>
          <p className="text-slate-500 mt-1">Manage your funds and payment methods.</p>
        </div>
        <Button className="rounded-full px-6">
          <Plus className="w-4 h-4 mr-2" /> Add Funds
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="col-span-2 bg-gradient-to-br from-blue-600 to-indigo-700 text-white border-none shadow-lg">
          <CardHeader className="pb-2">
            <CardTitle className="text-blue-100 font-medium text-sm flex items-center gap-2">
              <WalletIcon className="w-4 h-4" /> Available Balance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold tracking-tight mb-6">
              ${user?.balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </div>
            <div className="flex gap-4">
              <Button variant="secondary" className="bg-white/20 hover:bg-white/30 text-white border-none">
                <ArrowDownRight className="w-4 h-4 mr-2" /> Deposit
              </Button>
              <Button variant="secondary" className="bg-white/20 hover:bg-white/30 text-white border-none">
                <ArrowUpRight className="w-4 h-4 mr-2" /> Withdraw
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-slate-900">Payment Methods</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-xl border border-slate-200 bg-slate-50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">Bank Account</p>
                  <p className="text-xs text-slate-500">**** 4567</p>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="text-blue-600 font-medium">Edit</Button>
            </div>
            <Button variant="outline" className="w-full border-dashed border-2 h-14 text-slate-600">
              <Plus className="w-4 h-4 mr-2" /> Add New Method
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
