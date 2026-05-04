// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Boş Durum Sayfası
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Add onClick/onChange handlers to interactive elements
// 4. Replace placeholder data with props/state

import { useState } from "react";

interface BosDurumSayfasiProps {}

export function BosDurumSayfasi(props: BosDurumSayfasiProps) {
  return (
    <>
      {/* SideNavBar Component (From JSON) */}
      <nav className="bg-slate-900 fixed left-0 top-0 h-full w-64 border-r border-slate-800 flex flex-col h-full py-6 z-50">
      {/* Brand / Header */}
      <div className="px-6 mb-8">
      <h1 className="text-lg font-black text-blue-500 tracking-tight">Kapsül Vault</h1>
      <p className="font-inter text-sm font-medium text-slate-400 mt-1">Güvenli Arşiv</p>
      </div>
      {/* Navigation Links */}
      <ul className="flex-1 px-4 space-y-2">
      {/* Active Tab: Panel */}
      <li>
      <a className="flex items-center gap-3 px-4 py-3 rounded-DEFAULT bg-blue-600/10 text-blue-500 border-r-2 border-blue-500 font-inter text-sm font-medium active:scale-95 duration-150" href="#">
      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>dashboard</span>
                          Panel
                      </a>
      </li>
      {/* Inactive Tabs */}
      <li>
      <a className="flex items-center gap-3 px-4 py-3 rounded-DEFAULT text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 transition-all font-inter text-sm font-medium active:scale-95 duration-150" href="#">
      <span className="material-symbols-outlined">timeline</span>
                          Zaman Çizelgesi
                      </a>
      </li>
      <li>
      <a className="flex items-center gap-3 px-4 py-3 rounded-DEFAULT text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 transition-all font-inter text-sm font-medium active:scale-95 duration-150" href="#">
      <span className="material-symbols-outlined">archive</span>
                          Arşiv
                      </a>
      </li>
      <li>
      <a className="flex items-center gap-3 px-4 py-3 rounded-DEFAULT text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 transition-all font-inter text-sm font-medium active:scale-95 duration-150" href="#">
      <span className="material-symbols-outlined">settings</span>
                          Ayarlar
                      </a>
      </li>
      </ul>
      {/* SideNav CTA */}
      <div className="px-4 mt-auto">
      <button className="w-full bg-slate-800/50 text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-slate-700 transition-all font-inter text-sm font-medium py-3 rounded-DEFAULT flex items-center justify-center gap-2">
      <span className="material-symbols-outlined text-[18px]">add</span>
                      Kapsül Oluştur
                  </button>
      </div>
      </nav>
      {/* Content Area Container */}
      <div className="flex-1 ml-64 flex flex-col relative h-full">
      {/* TopNavBar Component (From JSON) */}
      <header className="fixed top-0 right-0 left-64 h-16 flex items-center justify-between px-6 z-40 bg-slate-900 border-b border-slate-800 duration-200 ease-in-out">
      {/* Product Name */}
      <div className="text-xl font-bold text-slate-50 font-inter text-sm antialiased">
                      Zaman Kapsülü
                  </div>
      {/* Actions */}
      <div className="flex items-center gap-4">
      <button className="text-blue-600 font-inter text-sm antialiased hover:bg-slate-800 hover:text-slate-50 transition-colors px-4 py-2 rounded-DEFAULT border border-blue-600/30 font-medium">
                          Yeni Kapsül
                      </button>
      <div className="flex items-center gap-1 text-slate-400 border-l border-slate-700 pl-4">
      <button className="hover:bg-slate-800 hover:text-slate-50 transition-colors p-2 rounded-full flex items-center justify-center">
      <span className="material-symbols-outlined">notifications</span>
      </button>
      <button className="hover:bg-slate-800 hover:text-slate-50 transition-colors p-2 rounded-full flex items-center justify-center">
      <span className="material-symbols-outlined">account_circle</span>
      </button>
      </div>
      </div>
      </header>
      {/* Main Empty State Canvas */}
      <main className="mt-16 p-gutter flex-1 overflow-y-auto bg-background flex flex-col items-center justify-center relative">
      {/* Ambient Background Glow (Optional subtle texture for empty state) */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-30">
      <div className="w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px]"></div>
      </div>
      {/* Empty State Container */}
      <div className="relative z-10 max-w-lg w-full flex flex-col items-center text-center">
      {/* Stylized Explanatory Icon (Glassmorphism container) */}
      <div className="w-32 h-32 rounded-full bg-surface-container/80 backdrop-blur-md border border-outline-variant flex items-center justify-center mb-stack-lg shadow-[0_8px_32px_rgba(0,0,0,0.4)] relative">
      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary/10 to-transparent"></div>
      <span className="material-symbols-outlined text-6xl text-primary drop-shadow-[0_0_15px_rgba(37,99,235,0.3)]">
                              hourglass_empty
                          </span>
      </div>
      {/* Messaging */}
      <h2 className="font-h2 text-h2 text-on-background mb-stack-xs tracking-tight">
                          Henüz hiç zaman kapsülün yok
                      </h2>
      <p className="font-body-md text-body-md text-outline mb-margin max-w-sm mx-auto">
                          Geleceğe güvenli mesajlar, anılar veya kritik dosyalar bırakmak için dijital kasanızı oluşturmaya başlayın.
                      </p>
      {/* Primary CTA Action */}
      <button className="bg-primary-container text-on-primary-container hover:bg-inverse-primary hover:text-white transition-all duration-300 font-body-md text-body-md font-medium px-8 py-4 rounded-DEFAULT flex items-center gap-3 border border-primary/20 shadow-lg group">
      <span className="material-symbols-outlined group-hover:scale-110 transition-transform">add_circle</span>
                          İlk Kapsülünü Oluştur
                      </button>
      </div>
      </main>
      </div>
    </>
  );
}
