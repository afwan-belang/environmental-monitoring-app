import React, { createContext, useState, useContext } from 'react';

// 1. Inisialisasi Context
const ReportContext = createContext();

// 2. Data Awal (Kita gabungkan data dummy dari Map dan Laporan sebelumnya)
const initialReports = [
  { 
    id: 1, 
    title: "Tumpukan Sampah Plastik Liar", 
    category: "sampah", 
    description: "Terdapat tumpukan sampah plastik di pinggir jalan utama.", 
    location: "Jl. Bojongsoang Raya", 
    lat: -6.9825, 
    lng: 107.6283, 
    time: "2 jam yang lalu", 
    status: "Belum Ditangani", 
    image: "https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&q=80&w=600" 
  },
  { 
    id: 2, 
    title: "Asap Pembakaran Ilegal", 
    category: "udara", 
    description: "Ada oknum yang membakar sisa material di ruang terbuka.", 
    location: "Kawasan Industri Lengkong", 
    lat: -6.9750, 
    lng: 107.6300, 
    time: "Kemarin", 
    status: "Diproses", 
    image: "https://images.unsplash.com/photo-1611273426858-450d8e81430e?auto=format&fit=crop&q=80&w=600" 
  }
];

// 3. Komponen Provider (Bungkus utama yang menyimpan state)
export function ReportProvider({ children }) {
  const [reports, setReports] = useState(initialReports);

  // Fungsi untuk menambah laporan baru ke urutan teratas
  const addReport = (newReport) => {
    setReports([newReport, ...reports]);
  };

  return (
    <ReportContext.Provider value={{ reports, addReport }}>
      {children}
    </ReportContext.Provider>
  );
}

// 4. Custom Hook agar komponen lain gampang mengambil data
export function useReports() {
  return useContext(ReportContext);
}