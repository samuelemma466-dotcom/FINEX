import React, { useState } from 'react';
import { useApp, Rates } from '@/context/AppContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function AdminRates() {
  const { rates, updateRate } = useApp();
  const [localRates, setLocalRates] = useState<Rates>(rates);

  const handleRateChange = (key: keyof Rates, value: string) => {
    const numValue = parseFloat(value);
    setLocalRates(prev => ({ ...prev, [key]: isNaN(numValue) ? 0 : numValue }));
  };

  const handleSave = (key: keyof Rates) => {
    updateRate(key, localRates[key]);
    toast.success(`${String(key).replace(/_/g, ' ')} rate updated successfully`);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Exchange Rates</h1>
        <p className="text-slate-500 mt-1">Manage global exchange rates for all assets.</p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <Card className="border-slate-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-slate-900">Crypto to USD</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {['BTC_USD', 'ETH_USD', 'USDT_USD'].map((key) => (
              <div key={key} className="space-y-2">
                <Label className="text-sm font-semibold text-slate-700">{key.replace('_', ' to ')}</Label>
                <div className="flex gap-4">
                  <Input 
                    type="number" 
                    value={localRates[key as keyof Rates]} 
                    onChange={(e) => handleRateChange(key as keyof Rates, e.target.value)}
                    className="h-12 text-lg font-medium"
                  />
                  <Button onClick={() => handleSave(key as keyof Rates)} className="h-12 px-6">Save</Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-slate-900">Fiat to NGN</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {['USD_NGN', 'GBP_NGN', 'EUR_NGN'].map((key) => (
              <div key={key} className="space-y-2">
                <Label className="text-sm font-semibold text-slate-700">{key.replace('_', ' to ')}</Label>
                <div className="flex gap-4">
                  <Input 
                    type="number" 
                    value={localRates[key as keyof Rates]} 
                    onChange={(e) => handleRateChange(key as keyof Rates, e.target.value)}
                    className="h-12 text-lg font-medium"
                  />
                  <Button onClick={() => handleSave(key as keyof Rates)} className="h-12 px-6">Save</Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm md:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-slate-900">Gift Cards to NGN (via USD)</CardTitle>
          </CardHeader>
          <CardContent className="grid md:grid-cols-3 gap-6">
            {['AMAZON_USD_NGN', 'ITUNES_USD_NGN', 'STEAM_USD_NGN'].map((key) => (
              <div key={key} className="space-y-2">
                <Label className="text-sm font-semibold text-slate-700">{key.split('_')[0]} Rate</Label>
                <div className="flex flex-col gap-2">
                  <Input 
                    type="number" 
                    value={localRates[key as keyof Rates]} 
                    onChange={(e) => handleRateChange(key as keyof Rates, e.target.value)}
                    className="h-12 text-lg font-medium"
                  />
                  <Button onClick={() => handleSave(key as keyof Rates)} className="h-12 w-full">Save Rate</Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
