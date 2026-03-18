import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useReports } from '../../context/ReportContext'; // 1. Import Context

// Fix bug ikon Leaflet
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

export default function MapView() {
  const centerPosition = [-6.9825, 107.6283]; 
  
  // 2. Ambil data dari Context (Bukan dari dummy array lagi)
  const { reports } = useReports();

  return (
    <div className="w-full h-[calc(100vh-4rem)] md:h-[600px] z-0 relative rounded-none md:rounded-xl overflow-hidden shadow-sm md:shadow-md">
      <MapContainer center={centerPosition} zoom={14} scrollWheelZoom={true} className="w-full h-full">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* 3. Gunakan state reports untuk render marker */}
        {reports.map((report) => (
          <Marker key={report.id} position={[report.lat, report.lng]}>
            <Popup className="rounded-lg">
              <div className="p-1 min-w-[150px]">
                <h3 className="font-bold text-slate-800 text-base mb-1">{report.category}</h3>
                <p className="text-slate-600 text-sm mb-2 line-clamp-2">{report.description}</p>
                <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                  report.status === 'Belum Ditangani' ? 'bg-red-100 text-red-600' : 'bg-yellow-100 text-yellow-600'
                }`}>
                  {report.status}
                </span>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}