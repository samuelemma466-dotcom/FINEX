import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AdminUsers() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Manage Users</h1>
        <p className="text-slate-500 mt-1">View and manage registered users.</p>
      </div>

      <Card className="border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 font-semibold">User ID</th>
                <th className="px-6 py-4 font-semibold">Email</th>
                <th className="px-6 py-4 font-semibold">Role</th>
                <th className="px-6 py-4 font-semibold">Balance</th>
                <th className="px-6 py-4 font-semibold">Joined Date</th>
                <th className="px-6 py-4 font-semibold text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr className="bg-white hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-mono text-xs text-slate-500">usr_1a2b3c</td>
                <td className="px-6 py-4 font-medium text-slate-900">user@example.com</td>
                <td className="px-6 py-4">
                  <span className="px-2.5 py-1 rounded-full border border-blue-200 bg-blue-50 text-blue-700 text-xs font-semibold capitalize">user</span>
                </td>
                <td className="px-6 py-4 font-medium text-slate-700">$15,000.50</td>
                <td className="px-6 py-4 text-slate-600">Mar 20, 2026</td>
                <td className="px-6 py-4 text-center">
                  <span className="text-green-600 font-medium text-xs">Active</span>
                </td>
              </tr>
              <tr className="bg-white hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-mono text-xs text-slate-500">usr_9x8y7z</td>
                <td className="px-6 py-4 font-medium text-slate-900">admin@finex.com</td>
                <td className="px-6 py-4">
                  <span className="px-2.5 py-1 rounded-full border border-purple-200 bg-purple-50 text-purple-700 text-xs font-semibold capitalize">admin</span>
                </td>
                <td className="px-6 py-4 font-medium text-slate-700">$0.00</td>
                <td className="px-6 py-4 text-slate-600">Jan 15, 2026</td>
                <td className="px-6 py-4 text-center">
                  <span className="text-green-600 font-medium text-xs">Active</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
