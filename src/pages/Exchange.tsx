import React, { useState, useEffect } from 'react';
import { useApp, TransactionType } from '@/context/AppContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ArrowDown, UploadCloud } from 'lucide-react';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

export default function Exchange() {
  const { rates, addTransaction } = useApp();
  const navigate = useNavigate();
  
  const [type, setType] = useState<TransactionType>('crypto');
  const [asset, setAsset] = useState('BTC');
  const [amount, setAmount] = useState('');
  const [calculatedTotal, setCalculatedTotal] = useState(0);
  const [currentRate, setCurrentRate] = useState(0);

  const assets = {
    crypto: ['BTC', 'ETH', 'USDT'],
    fiat: ['USD', 'GBP', 'EUR'],
    giftcard: ['AMAZON', 'ITUNES', 'STEAM']
  };

  useEffect(() => {
    // Reset asset when type changes
    setAsset(assets[type][0]);
  }, [type]);

  useEffect(() => {
    // Calculate rate and total
    let rate = 0;
    if (type === 'crypto') {
      rate = rates[`${asset}_USD` as keyof typeof rates] || 0;
    } else if (type === 'fiat') {
      rate = rates[`${asset}_NGN` as keyof typeof rates] || 0;
    } else if (type === 'giftcard') {
      rate = rates[`${asset}_USD_NGN` as keyof typeof rates] || 0;
    }
    
    setCurrentRate(rate);
    const numAmount = parseFloat(amount);
    setCalculatedTotal(isNaN(numAmount) ? 0 : numAmount * rate);
  }, [type, asset, amount, rates]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numAmount = parseFloat(amount);
    
    if (isNaN(numAmount) || numAmount <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }

    addTransaction({
      type,
      asset,
      amount: numAmount,
      rate: currentRate,
      total: calculatedTotal,
      proofUrl: type === 'giftcard' ? 'mock-proof-url.jpg' : undefined
    });

    toast.success('Transaction submitted successfully!');
    navigate('/dashboard/transactions');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Exchange</h1>
        <p className="text-slate-500 mt-1">Trade your assets securely at the best rates.</p>
      </div>

      <Card className="border-slate-200 shadow-md">
        <CardHeader className="border-b border-slate-100 bg-slate-50/50 pb-6">
          <CardTitle className="text-xl">Create Transaction</CardTitle>
          <CardDescription>Select asset type and enter amount to calculate value.</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* Type Selection */}
            <div className="space-y-3">
              <Label className="text-base font-semibold text-slate-900">1. Select Exchange Type</Label>
              <div className="grid grid-cols-3 gap-4">
                {(['crypto', 'fiat', 'giftcard'] as TransactionType[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setType(t)}
                    className={`p-4 rounded-xl border-2 text-sm font-semibold capitalize transition-all ${
                      type === t 
                        ? 'border-blue-600 bg-blue-50 text-blue-700' 
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Asset Selection */}
              <div className="space-y-3">
                <Label className="text-sm font-semibold text-slate-900">Asset</Label>
                <select
                  value={asset}
                  onChange={(e) => setAsset(e.target.value)}
                  className="flex h-12 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                >
                  {assets[type].map((a) => (
                    <option key={a} value={a}>{a}</option>
                  ))}
                </select>
              </div>

              {/* Amount Input */}
              <div className="space-y-3">
                <Label className="text-sm font-semibold text-slate-900">Amount to Sell</Label>
                <div className="relative">
                  <Input
                    type="number"
                    step="any"
                    min="0"
                    placeholder="0.00"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="h-12 pl-4 pr-16 text-lg font-medium"
                  />
                  <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
                    <span className="text-slate-500 font-medium">{asset}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Calculation Display */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 flex flex-col items-center justify-center relative">
              <div className="absolute -top-4 bg-white border border-slate-200 rounded-full p-2 shadow-sm">
                <ArrowDown className="w-4 h-4 text-slate-400" />
              </div>
              
              <div className="w-full flex justify-between items-center mb-2">
                <span className="text-slate-500 text-sm font-medium">Exchange Rate</span>
                <span className="text-slate-900 font-mono font-medium">
                  1 {asset} = {type === 'crypto' ? '$' : '₦'}{currentRate.toLocaleString()}
                </span>
              </div>
              
              <div className="w-full flex justify-between items-end mt-4 pt-4 border-t border-slate-200">
                <span className="text-slate-900 font-semibold">You Receive</span>
                <span className="text-3xl font-bold text-green-600 tracking-tight">
                  {type === 'crypto' ? '$' : '₦'}{calculatedTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            </div>

            {/* File Upload for Giftcards */}
            {type === 'giftcard' && (
              <div className="space-y-3">
                <Label className="text-sm font-semibold text-slate-900">Upload Gift Card Image</Label>
                <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:bg-slate-50 transition-colors cursor-pointer">
                  <UploadCloud className="w-8 h-8 text-slate-400 mx-auto mb-3" />
                  <p className="text-sm font-medium text-slate-700">Click to upload or drag and drop</p>
                  <p className="text-xs text-slate-500 mt-1">PNG, JPG up to 5MB</p>
                </div>
              </div>
            )}

            <Button type="submit" className="w-full h-14 text-lg font-semibold rounded-xl" disabled={!amount || calculatedTotal <= 0}>
              Submit Transaction
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
