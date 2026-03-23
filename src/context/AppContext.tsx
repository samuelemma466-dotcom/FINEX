import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

export type TransactionType = 'crypto' | 'fiat' | 'giftcard';
export type TransactionStatus = 'pending' | 'approved' | 'rejected';

export interface Transaction {
  id: string;
  userId: string;
  type: TransactionType;
  asset: string;
  amount: number;
  rate: number;
  total: number;
  status: TransactionStatus;
  proofUrl?: string;
  createdAt: string;
}

export interface Rates {
  BTC_USD: number;
  ETH_USD: number;
  USDT_USD: number;
  USD_NGN: number;
  GBP_NGN: number;
  EUR_NGN: number;
  AMAZON_USD_NGN: number;
  ITUNES_USD_NGN: number;
  STEAM_USD_NGN: number;
}

interface AppContextType {
  transactions: Transaction[];
  rates: Rates;
  addTransaction: (tx: Omit<Transaction, 'id' | 'createdAt' | 'status' | 'userId'>) => void;
  updateTransactionStatus: (id: string, status: TransactionStatus) => void;
  updateRate: (asset: keyof Rates, newRate: number) => void;
}

const defaultRates: Rates = {
  BTC_USD: 65000,
  ETH_USD: 3500,
  USDT_USD: 1,
  USD_NGN: 1500,
  GBP_NGN: 1900,
  EUR_NGN: 1600,
  AMAZON_USD_NGN: 1200,
  ITUNES_USD_NGN: 1100,
  STEAM_USD_NGN: 1300,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [rates, setRates] = useState<Rates>(defaultRates);

  useEffect(() => {
    const storedTx = localStorage.getItem('mockTransactions');
    if (storedTx) {
      setTransactions(JSON.parse(storedTx));
    } else {
      // Add some mock transactions
      const initialTx: Transaction[] = [
        {
          id: 'tx1',
          userId: 'mock-user-id',
          type: 'crypto',
          asset: 'BTC',
          amount: 0.05,
          rate: 65000,
          total: 3250,
          status: 'approved',
          createdAt: new Date(Date.now() - 86400000).toISOString(),
        },
        {
          id: 'tx2',
          userId: 'mock-user-id',
          type: 'fiat',
          asset: 'USD',
          amount: 1000,
          rate: 1500,
          total: 1500000,
          status: 'pending',
          createdAt: new Date().toISOString(),
        }
      ];
      setTransactions(initialTx);
      localStorage.setItem('mockTransactions', JSON.stringify(initialTx));
    }

    const storedRates = localStorage.getItem('mockRates');
    if (storedRates) {
      setRates(JSON.parse(storedRates));
    }
  }, []);

  const addTransaction = (txData: Omit<Transaction, 'id' | 'createdAt' | 'status' | 'userId'>) => {
    if (!user) return;
    const newTx: Transaction = {
      ...txData,
      id: Math.random().toString(36).substring(7),
      userId: user.uid,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    const updatedTx = [newTx, ...transactions];
    setTransactions(updatedTx);
    localStorage.setItem('mockTransactions', JSON.stringify(updatedTx));
  };

  const updateTransactionStatus = (id: string, status: TransactionStatus) => {
    const updatedTx = transactions.map(tx => tx.id === id ? { ...tx, status } : tx);
    setTransactions(updatedTx);
    localStorage.setItem('mockTransactions', JSON.stringify(updatedTx));
  };

  const updateRate = (asset: keyof Rates, newRate: number) => {
    const updatedRates = { ...rates, [asset]: newRate };
    setRates(updatedRates);
    localStorage.setItem('mockRates', JSON.stringify(updatedRates));
  };

  return (
    <AppContext.Provider value={{ transactions, rates, addTransaction, updateTransactionStatus, updateRate }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
