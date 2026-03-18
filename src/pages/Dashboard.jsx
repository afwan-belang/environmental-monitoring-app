import React from 'react';
import StatCard from '../components/molecules/StatCard';
import ChartWidget from '../components/organisms/ChartWidget';
import { FileText, Trash2, AlertTriangle, CheckCircle } from 'lucide-react';
import { useReports } from '../context/ReportContext'; // 1. Import Context

export default function Dashboard() {
  // 2. Ambil data dari Context
  const { reports } = useReports();

  // 3. Kalkulasi data secara dinamis
  const totalReports = reports.length;
  
  // Menghitung berapa banyak masalah sampah
  const sampahReports = reports.filter(r => r.category.toLowerCase() === 'sampah').length;
  
  // Menghitung laporan yang belum ditangani (kritis)
  const kritisReports = reports.filter(r => r.status === 'Belum Ditangani').length;
  
  // Menghitung laporan yang sudah selesai
  const selesaiReports = reports.filter(r => r.status === 'Selesai').length;
  
  // Kalkulasi persentase penyelesaian (Skor Kota)
  const skorPenyelesaian = totalReports > 0 ? Math.round((selesaiReports / totalReports) * 100) : 0;

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-800">Data & Statistik</h1>
          <p className="text-slate-600 mt-1">Ringkasan kondisi lingkungan berdasarkan {totalReports} laporan masyarakat.</p>
        </div>

        {/* 4. Ganti angka statis dengan variabel dinamis */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard 
            title="Total Laporan" value={totalReports} subtitle="Semua kategori" 
            icon={FileText} color="blue" 
          />
          <StatCard 
            title="Masalah Sampah" value={sampahReports} subtitle="Laporan masuk" 
            icon={Trash2} color="yellow" 
          />
          <StatCard 
            title="Laporan Kritis" value={kritisReports} subtitle="Belum ditangani" 
            icon={AlertTriangle} color="red" 
          />
          <StatCard 
            title="Laporan Selesai" value={selesaiReports} subtitle="Telah ditindaklanjuti" 
            icon={CheckCircle} color="emerald" 
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <ChartWidget />
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-center items-center text-center">
             {/* Menampilkan persentase secara dinamis */}
             <div className="w-32 h-32 rounded-full border-8 border-emerald-500 flex items-center justify-center mb-4">
                <span className="text-3xl font-bold text-slate-800">{skorPenyelesaian}%</span>
             </div>
             <h3 className="font-bold text-lg text-slate-800">Tingkat Penyelesaian</h3>
             <p className="text-sm text-slate-500 mt-2">Rasio laporan yang telah berhasil diselesaikan oleh instansi terkait.</p>
          </div>
        </div>

      </div>
    </div>
  );
}