/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';
import { AuthProvider } from '@/context/AuthContext';
import { AppProvider } from '@/context/AppContext';

// Pages
import Landing from '@/pages/Landing';
import Login from '@/pages/Login';
import Signup from '@/pages/Signup';

// Dashboard
import DashboardLayout from '@/layouts/DashboardLayout';
import DashboardOverview from '@/pages/DashboardOverview';
import Exchange from '@/pages/Exchange';
import Wallet from '@/pages/Wallet';
import Transactions from '@/pages/Transactions';

// Admin
import AdminLayout from '@/layouts/AdminLayout';
import AdminOverview from '@/pages/admin/AdminOverview';
import AdminTransactions from '@/pages/admin/AdminTransactions';
import AdminRates from '@/pages/admin/AdminRates';
import AdminUsers from '@/pages/admin/AdminUsers';

export default function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <Router>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* Protected Dashboard Routes */}
            <Route path="/dashboard" element={<DashboardLayout />}>
              <Route index element={<DashboardOverview />} />
              <Route path="exchange" element={<Exchange />} />
              <Route path="wallet" element={<Wallet />} />
              <Route path="transactions" element={<Transactions />} />
            </Route>

            {/* Protected Admin Routes */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminOverview />} />
              <Route path="transactions" element={<AdminTransactions />} />
              <Route path="rates" element={<AdminRates />} />
              <Route path="users" element={<AdminUsers />} />
            </Route>
          </Routes>
        </Router>
        <Toaster position="top-right" richColors />
      </AppProvider>
    </AuthProvider>
  );
}
