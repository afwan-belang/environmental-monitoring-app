import React, { useState } from 'react';
import { Camera, MapPin, AlignLeft, List, Loader2, CheckCircle } from 'lucide-react';
import Button from '../atoms/Button';
import { useReports } from '../../context/ReportContext'; // 1. Import Context

export default function ReportForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  // 2. Ambil fungsi addReport dari Context
  const { addReport } = useReports();

  const handleSubmit = (e) => {
    e.preventDefault(); 
    setIsLoading(true);

    // 3. Tangkap semua isian form menggunakan FormData
    const formData = new FormData(e.target);
    
    // 4. Buat objek data laporan baru
    const newReport = {
      id: Date.now(), // ID unik berdasarkan waktu
      title: "Laporan " + formData.get('category'), // Judul dinamis sederhana
      category: formData.get('category'),
      description: formData.get('description'),
      location: formData.get('location'),
      // Simulasi koordinat acak di sekitar Bojongsoang agar pin peta tidak menumpuk di 1 titik
      lat: -6.9825 + (Math.random() * 0.01 - 0.005), 
      lng: 107.6283 + (Math.random() * 0.01 - 0.005),
      time: "Baru saja",
      status: "Belum Ditangani",
      image: null // Kosongkan dulu untuk MVP
    };

    setTimeout(() => {
      // 5. Simpan data ke Context!
      addReport(newReport);
      
      setIsLoading(false);
      setIsSubmitted(true);
    }, 1500);
  };

  const handleReset = () => {
    setIsSubmitted(false);
  };

  if (isSubmitted) {
    return (
      <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-slate-100 text-center flex flex-col items-center animate-in fade-in zoom-in duration-500">
        <CheckCircle className="w-20 h-20 text-emerald-500 mb-4" />
        <h3 className="text-2xl font-bold text-slate-800 mb-2">Laporan Terkirim!</h3>
        <p className="text-slate-600 mb-8 max-w-sm">
          Terima kasih telah berkontribusi menjaga lingkungan.
        </p>
        <Button variant="outline" onClick={handleReset} className="w-full md:w-auto">Buat Laporan Baru</Button>
      </div>
    );
  }

  return (
    <form className="space-y-5 bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-100" onSubmit={handleSubmit}>
      
      {/* Upload Foto (Lewati dulu modifikasinya) */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">Foto Bukti Keluhan</label>
        <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 flex flex-col items-center justify-center text-slate-500 bg-slate-50/50 cursor-not-allowed">
          <Camera className="w-10 h-10 mb-3 text-slate-400" />
          <span className="text-sm font-medium text-slate-600">Upload dinonaktifkan di mode Demo</span>
        </div>
      </div>

      {/* Input Lokasi (Tambahkan name="location") */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">Lokasi Kejadian</label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <MapPin className="h-5 w-5 text-emerald-500" />
          </div>
          <input 
            type="text" 
            name="location" // <-- PENTING
            required
            className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm bg-slate-50 focus:bg-white transition-colors" 
            placeholder="Contoh: Jl. Terusan Buahbatu..." 
          />
        </div>
      </div>

      {/* Dropdown Kategori (Tambahkan name="category") */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">Kategori Masalah</label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <List className="h-5 w-5 text-emerald-500" />
          </div>
          <select name="category" required className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm bg-slate-50 focus:bg-white transition-colors">
            <option value="">Pilih kategori yang sesuai...</option>
            <option value="Sampah">Penumpukan Sampah Liar</option>
            <option value="Udara">Polusi Udara / Pembakaran</option>
            <option value="Air">Pencemaran Air / Sungai</option>
            <option value="Fasilitas">Fasilitas Publik Rusak</option>
          </select>
        </div>
      </div>

      {/* Textarea Deskripsi (Tambahkan name="description") */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">Deskripsi Detail</label>
        <div className="relative">
          <div className="absolute top-3 left-3 pointer-events-none">
            <AlignLeft className="h-5 w-5 text-emerald-500" />
          </div>
          <textarea 
            name="description" // <-- PENTING
            rows="4" 
            required
            className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm bg-slate-50 focus:bg-white transition-colors" 
            placeholder="Ceritakan kronologi..."
          ></textarea>
        </div>
      </div>

      <div className="pt-2">
        <Button variant="primary" size="lg" disabled={isLoading} className={`w-full py-3.5 text-base font-bold shadow-md ${isLoading ? 'bg-emerald-400 cursor-not-allowed shadow-none' : 'shadow-emerald-500/30 hover:shadow-lg hover:shadow-emerald-500/40'}`}>
          {isLoading ? <span className="flex items-center gap-2"><Loader2 className="w-5 h-5 animate-spin" /> Memproses Data...</span> : "Kirim Laporan Sekarang"}
        </Button>
      </div>

    </form>
  );
}