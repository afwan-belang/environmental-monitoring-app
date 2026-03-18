import React, { useState } from 'react';
import ReportCard from '../components/molecules/ReportCard';
import { Search, Filter } from 'lucide-react';
import { useReports } from '../context/ReportContext'; // 1. Import Context

export default function RecentReports() {
  const [searchTerm, setSearchTerm] = useState('');
  
  // 2. Ambil data global dari Context
  const { reports } = useReports();

  // 3. Filter data berdasarkan pencarian (Bonus fitur!)
  const filteredReports = reports.filter(report => 
    report.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    report.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header & Search Bar (Kodenya sama persis seperti sebelumnya) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-800">Galeri Laporan</h1>
            <p className="text-slate-600 mt-1 text-sm md:text-base">Pantau laporan masalah lingkungan dari masyarakat sekitar.</p>
          </div>
          
          <div className="flex gap-2 w-full md:w-auto">
            <div className="relative flex-grow md:w-64">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-slate-400" />
              </div>
              <input 
                type="text" 
                placeholder="Cari lokasi atau masalah..." 
                className="block w-full pl-9 pr-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 bg-white"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button className="p-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors">
              <Filter className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* 4. Render data hasil filter dari Context */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReports.map((report) => (
            <ReportCard key={report.id} report={report} />
          ))}
          
          {/* Tampilan jika data tidak ditemukan saat di-search */}
          {filteredReports.length === 0 && (
            <div className="col-span-full py-12 text-center text-slate-500">
              Tidak ada laporan yang sesuai dengan pencarian.
            </div>
          )}
        </div>

      </div>
    </div>
  );
}