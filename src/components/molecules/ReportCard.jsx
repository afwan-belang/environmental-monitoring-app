import React from 'react';
import { MapPin, Clock, AlertCircle } from 'lucide-react';

export default function ReportCard({ report }) {
    // Fungsi penentu warna status
    const getStatusColor = (status) => {
        switch (status) {
            case 'Selesai': return 'bg-emerald-100 text-emerald-700';
            case 'Diproses': return 'bg-yellow-100 text-yellow-700';
            default: return 'bg-red-100 text-red-700';
        }
    };

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col hover:-translate-y-1.5 hover:shadow-xl hover:shadow-emerald-500/10 transition-all duration-300 cursor-pointer group">
            {/* Area Foto Dummy (Menggunakan placeholder abu-abu jika tidak ada gambar) */}
            <div className="h-48 w-full bg-slate-200 relative">
                <img
                    src={report.image || "https://placehold.co/600x400/e2e8f0/64748b?text=Tidak+Ada+Foto"}
                    alt={report.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Badge Kategori di atas foto */}
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-slate-700 shadow-sm">
                    {report.category}
                </div>
            </div>

            {/* Area Informasi Detail */}
            <div className="p-5 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg text-slate-800 line-clamp-1">{report.title}</h3>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap ml-2 ${getStatusColor(report.status)}`}>
                        {report.status}
                    </span>
                </div>

                <p className="text-slate-600 text-sm mb-4 line-clamp-2">{report.description}</p>

                {/* Meta info (Lokasi & Waktu) ditaruh di bawah agar sejajar */}
                <div className="mt-auto space-y-2">
                    <div className="flex items-center text-slate-500 text-xs">
                        <MapPin className="w-4 h-4 mr-1.5 text-emerald-500" />
                        <span className="truncate">{report.location}</span>
                    </div>
                    <div className="flex items-center text-slate-400 text-xs">
                        <Clock className="w-4 h-4 mr-1.5" />
                        <span>{report.time}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}