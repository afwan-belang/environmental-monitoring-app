import React from 'react';
import MapView from '../components/organisms/MapView';

export default function InteractiveMap() {
  return (
    <div className="w-full h-full flex flex-col md:p-6 bg-slate-50">
      <div className="px-4 py-4 md:px-0 md:py-0 md:mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800">Peta Laporan Lingkungan</h1>
        <p className="text-slate-600 text-sm md:text-base mt-1">
          Pantau titik lokasi polusi dan penumpukan sampah di sekitar Anda.
        </p>
      </div>
      
      {/* Container peta */}
      <div className="w-full flex-grow">
        <MapView />
      </div>
    </div>
  );
}