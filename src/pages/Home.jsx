import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Shield, Map, Activity } from 'lucide-react';
import Button from '../components/atoms/Button';
import { useReports } from '../context/ReportContext'; // Memanggil memori aplikasi

export default function Home() {
  // Mengambil total laporan untuk ditampilkan secara live di Beranda
  const { reports } = useReports();
  const totalReports = reports.length;

  return (
    <div className="min-h-screen bg-white w-full">
      
      {/* =========================================
          1. HERO SECTION (Bagian Utama Atas)
          ========================================= */}
      <section className="relative bg-emerald-50/30 pt-16 pb-20 lg:pt-24 lg:pb-28 overflow-hidden border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 relative text-center md:text-left md:flex md:items-center md:justify-between gap-12">
          
          <div className="md:w-1/2 z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold uppercase tracking-wide mb-6 mx-auto md:mx-0">
              <Leaf className="w-4 h-4" /> EcoMonitor V1.0
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight mb-6 leading-tight">
              Protecting Our Planet, <br />
              <span className="text-emerald-600">One Report at a Time</span>
            </h1>
            
            <p className="text-lg text-slate-600 mb-8 max-w-xl mx-auto md:mx-0">
              Platform pemantauan lingkungan interaktif. Laporkan tumpukan sampah, polusi, atau fasilitas publik yang rusak di sekitarmu dengan mudah.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link to="/submit" className="w-full sm:w-auto">
                <Button variant="primary" size="lg" className="w-full shadow-lg shadow-emerald-500/30">
                  Lapor Sekarang
                </Button>
              </Link>
              <Link to="/map" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="w-full bg-white">
                  Lihat Peta
                </Button>
              </Link>
            </div>

            {/* Badge Animasi Data Dinamis */}
            <div className="mt-8 inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-slate-200 text-sm font-medium text-slate-600">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              Bergabunglah bersama warga lain. <strong>{totalReports} laporan</strong> telah masuk.
            </div>
          </div>

          {/* Ilustrasi Kotak Placeholder untuk Hero Image */}
          <div className="hidden md:block md:w-1/2 z-10 relative">
            <div className="aspect-square md:aspect-[4/3] bg-gradient-to-tr from-emerald-100 to-emerald-50 rounded-3xl border-8 border-white shadow-xl flex items-center justify-center overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=800" 
                  alt="Ilustrasi Lingkungan" 
                  className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-700"
                />
            </div>
            {/* Ornamen Desain */}
            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-yellow-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-emerald-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
          </div>

        </div>
      </section>

      {/* =========================================
          2. HOW IT WORKS SECTION (Cara Kerja)
          ========================================= */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Bagaimana Cara Kerjanya?</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Tiga langkah mudah untuk berkontribusi menciptakan lingkungan yang lebih bersih dan sehat untuk kita semua.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center relative">
            {/* Garis penghubung background untuk Desktop */}
            <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-slate-100 z-0"></div>

            <div className="relative z-10 bg-white pt-2">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm border border-emerald-50">
                <Shield className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">1. Temukan & Foto</h3>
              <p className="text-slate-600 text-sm leading-relaxed">Temukan masalah lingkungan di sekitarmu, lalu ambil foto yang jelas sebagai bukti yang valid.</p>
            </div>

            <div className="relative z-10 bg-white pt-2">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm border border-emerald-50">
                <Map className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">2. Tandai Lokasi</h3>
              <p className="text-slate-600 text-sm leading-relaxed">Sertakan koordinat titik atau nama jalan agar masalah otomatis muncul di peta publik interaktif.</p>
            </div>

            <div className="relative z-10 bg-white pt-2">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm border border-emerald-50">
                <Activity className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">3. Pantau Proses</h3>
              <p className="text-slate-600 text-sm leading-relaxed">Lihat status penanganan laporanmu di menu Data. Informasi akan diteruskan ke instansi terkait.</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}