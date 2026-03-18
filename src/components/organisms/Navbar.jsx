import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Home, Map as MapIcon, BarChart2, PlusCircle, Leaf, FileText } from 'lucide-react';
import Button from '../atoms/Button';

export default function Navbar() {
    // Menu untuk versi Mobile (Bottom Nav)
    const mobileNavItems = [
        { path: '/', icon: Home, label: 'Home' },
        { path: '/map', icon: MapIcon, label: 'Peta' },
        { path: '/submit', icon: PlusCircle, label: 'Lapor', isSpecial: true },
        { path: '/dashboard', icon: BarChart2, label: 'Data' },
        { path: '/reports', icon: FileText, label: 'Laporan' }, // Ini yang diubah
    ];

    return (
        <>
            {/* =========================================
          DESKTOP NAVBAR (Tampil hanya di layar besar) 
          ========================================= */}
            <nav className="hidden md:block w-full bg-white/80 backdrop-blur-md border-b border-slate-100 fixed top-0 z-50 transition-all duration-300">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex justify-between items-center h-16">
                        <Link to="/" className="flex items-center gap-2">
                            <Leaf className="h-6 w-6 text-emerald-600" />
                            <span className="font-bold text-xl text-slate-800">EcoMonitor</span>
                        </Link>
                        <div className="flex items-center space-x-8">
                            <NavLink to="/" className={({ isActive }) => isActive ? "text-emerald-600 font-bold" : "text-slate-600 hover:text-emerald-600 font-medium transition-colors"}>Home</NavLink>
                            <NavLink to="/map" className={({ isActive }) => isActive ? "text-emerald-600 font-bold" : "text-slate-600 hover:text-emerald-600 font-medium transition-colors"}>Map</NavLink>
                            <NavLink to="/dashboard" className={({ isActive }) => isActive ? "text-emerald-600 font-bold" : "text-slate-600 hover:text-emerald-600 font-medium transition-colors"}>Data</NavLink>
                            <NavLink to="/reports" className={({ isActive }) => isActive ? "text-emerald-600 font-bold" : "text-slate-600 hover:text-emerald-600 font-medium transition-colors"}>Laporan</NavLink>
                            <Link to="/submit">
                                <Button variant="primary" size="sm">Submit Report</Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* =========================================
          MOBILE BOTTOM NAV (Tampil hanya di HP/Tablet) 
          ========================================= */}
            <nav className="md:hidden fixed bottom-0 w-full bg-white/85 backdrop-blur-lg border-t border-slate-200/50 z-50 px-2 pb-2 pt-1 shadow-[0_-8px_20px_-1px_rgba(0,0,0,0.05)]">
                <div className="flex justify-around items-center relative">
                    {mobileNavItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => `
                flex flex-col items-center justify-center w-14 h-14 relative
                ${isActive && !item.isSpecial ? 'text-emerald-600' : 'text-slate-400'}
              `}
                        >
                            {item.isSpecial ? (
                                // Tombol Tengah Melayang (Floating Action Button style)
                                <div className="absolute -top-6 bg-emerald-500 text-white p-3 rounded-full shadow-lg border-4 border-slate-50 transition-transform active:scale-95">
                                    <item.icon className="w-7 h-7" />
                                </div>
                            ) : (
                                // Tombol Navigasi Biasa
                                <>
                                    <item.icon className="w-6 h-6 mb-1" />
                                    <span className="text-[10px] font-medium">{item.label}</span>
                                </>
                            )}
                        </NavLink>
                    ))}
                </div>
            </nav>
        </>
    );
}