import React from 'react';
import ReportForm from '../components/organisms/ReportForm';

export default function SubmitReport() {
  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        
        {/* Header Halaman */}
        <div className="mb-6 md:mb-8 text-center md:text-left">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-800">Buat Laporan Baru</h1>
          <p className="text-slate-600 mt-2 text-sm md:text-base">
            Bantu kami menjaga lingkungan. Bukti laporan Anda akan langsung diteruskan ke instansi terkait untuk ditindaklanjuti.
          </p>
        </div>

        {/* Memanggil Organism Formulir */}
        <ReportForm />

        {/* Spasi ekstra di bawah untuk mobile agar tidak terlalu mepet */}
        <div className="h-8 md:h-0"></div>
      </div>
    </div>
  );
}