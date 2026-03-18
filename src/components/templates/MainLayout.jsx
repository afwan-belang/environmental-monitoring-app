import React from 'react';
import Navbar from '../organisms/Navbar';

export default function MainLayout({ children }) {
    return (
        <div className="min-h-screen flex flex-col bg-slate-50 w-full font-sans">
            <Navbar />

            {/* Perhatikan class main ini:
        - pb-24 : Padding bottom ekstra untuk mobile agar konten tidak tertimpa Bottom Nav
        - md:pb-0 : Menghilangkan padding bottom di desktop
        - md:pt-16 : Menambahkan padding top di desktop agar tidak tertimpa Top Navbar
      */}
            <main className="flex-grow pb-24 md:pb-0 md:pt-16 w-full animate-in fade-in duration-500">
                {children}
            </main>
        </div>
    );
}