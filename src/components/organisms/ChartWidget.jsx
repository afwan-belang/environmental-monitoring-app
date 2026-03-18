import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Data statis untuk contoh grafik
const data = [
  { name: 'Jan', sampah: 40, polusi: 24 },
  { name: 'Feb', sampah: 30, polusi: 13 },
  { name: 'Mar', sampah: 20, polusi: 48 },
  { name: 'Apr', sampah: 27, polusi: 39 },
  { name: 'Mei', sampah: 18, polusi: 48 },
  { name: 'Jun', sampah: 23, polusi: 38 },
];

export default function ChartWidget() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 w-full h-[400px]">
      <h3 className="text-lg font-bold text-slate-800 mb-4">Statistik Laporan Bulanan</h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dy={10} />
          <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
          <Tooltip 
            cursor={{ fill: '#f1f5f9' }}
            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
          />
          <Bar dataKey="sampah" name="Volume Sampah (Ton)" fill="#10b981" radius={[4, 4, 0, 0]} />
          <Bar dataKey="polusi" name="Polusi Udara (AQI)" fill="#f59e0b" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}