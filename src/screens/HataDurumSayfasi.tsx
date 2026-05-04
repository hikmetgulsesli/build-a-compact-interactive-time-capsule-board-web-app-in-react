// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Hata Durum Sayfası
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Add onClick/onChange handlers to interactive elements
// 4. Replace placeholder data with props/state

import { useState } from "react";

interface HataDurumSayfasiProps {}

export function HataDurumSayfasi(props: HataDurumSayfasiProps) {
  return (
    <>
      {/* SideNavBar */}
      <nav className="fixed left-0 top-0 h-full w-64 border-r border-slate-800 bg-slate-900 flex flex-col h-full py-6 z-50">
      <div className="px-6 mb-8">
      <h1 className="text-lg font-black text-blue-500 font-h3">Kapsül Vault</h1>
      <p className="font-body-sm text-body-sm text-slate-400 mt-1">Güvenli Arşiv</p>
      </div>
      <div className="flex-1 px-4 space-y-2">
      <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 transition-all active:scale-95 duration-150" href="#">
      <span className="material-symbols-outlined text-[20px]" data-icon="dashboard">dashboard</span>
      <span className="font-inter text-sm font-medium">Panel</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 transition-all active:scale-95 duration-150" href="#">
      <span className="material-symbols-outlined text-[20px]" data-icon="timeline">timeline</span>
      <span className="font-inter text-sm font-medium">Zaman Çizelgesi</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 transition-all active:scale-95 duration-150" href="#">
      <span className="material-symbols-outlined text-[20px]" data-icon="archive">archive</span>
      <span className="font-inter text-sm font-medium">Arşiv</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 transition-all active:scale-95 duration-150" href="#">
      <span className="material-symbols-outlined text-[20px]" data-icon="settings">settings</span>
      <span className="font-inter text-sm font-medium">Ayarlar</span>
      </a>
      </div>
      <div className="px-6 mt-auto">
      <button className="w-full bg-blue-600 text-white font-inter text-sm font-medium py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                      Kapsül Oluştur
                  </button>
      </div>
      </nav>
      {/* TopNavBar */}
      <header className="fixed top-0 right-0 left-64 h-16 flex items-center justify-between px-6 z-40 bg-slate-900 border-b border-slate-800">
      <div className="flex items-center">
      <span className="text-xl font-bold text-slate-50 dark:text-white font-h3">Zaman Kapsülü</span>
      </div>
      <div className="flex items-center gap-4">
      <button className="flex items-center justify-center w-10 h-10 rounded-full text-slate-400 hover:bg-slate-800 hover:text-slate-50 transition-colors duration-200 ease-in-out">
      <span className="material-symbols-outlined" data-icon="notifications">notifications</span>
      </button>
      <button className="flex items-center justify-center w-10 h-10 rounded-full text-slate-400 hover:bg-slate-800 hover:text-slate-50 transition-colors duration-200 ease-in-out">
      <span className="material-symbols-outlined" data-icon="account_circle">account_circle</span>
      </button>
      <button className="ml-2 bg-blue-600/10 text-blue-600 dark:text-blue-500 font-inter text-sm antialiased px-4 py-2 rounded-lg hover:bg-blue-600/20 transition-colors">
                      Yeni Kapsül
                  </button>
      </div>
      </header>
      {/* Main Content Canvas - Error State */}
      <main className="ml-64 mt-16 flex-1 h-[calc(100vh-64px)] flex items-center justify-center bg-background p-8 overflow-y-auto">
      {/* Error Bento/Card Layout */}
      <div className="w-full max-w-3xl bg-surface-container rounded-xl border border-outline-variant shadow-lg flex flex-col md:flex-row overflow-hidden relative">
      {/* Red Decorative Strip */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-error"></div>
      {/* Left: Visual/Icon Area */}
      <div className="p-stack-lg bg-surface-container-high border-r border-outline-variant flex flex-col items-center justify-center md:w-1/3 space-y-4">
      <div className="w-20 h-20 rounded-full bg-error-container/20 border border-error-container flex items-center justify-center" data-weight="fill">
      <span className="material-symbols-outlined text-[40px] text-error" data-icon="error">error</span>
      </div>
      <div className="text-center">
      <span className="font-label-caps text-label-caps text-error tracking-widest uppercase">Kritik Arıza</span>
      </div>
      </div>
      {/* Right: Content & Action Area */}
      <div className="p-stack-lg flex-1 flex flex-col justify-center">
      <h2 className="font-h2 text-h2 text-on-surface mb-stack-sm">Beklenmedik bir hata oluştu</h2>
      <p className="font-body-md text-body-md text-on-surface-variant mb-stack-lg">
                          Zaman kapsülü arşivinize erişmeye çalışırken sistemsel bir kesinti yaşandı. Lütfen ağ bağlantınızı kontrol edin veya işlemi tekrar deneyin.
                      </p>
      {/* Technical Detail Box */}
      <div className="bg-surface-container-low border border-outline-variant rounded-lg p-stack-md mb-stack-lg font-mono text-sm text-outline">
      <div className="flex items-center gap-2 mb-2 border-b border-outline-variant pb-2">
      <span className="material-symbols-outlined text-[16px]" data-icon="terminal">terminal</span>
      <span className="font-label-caps text-label-caps text-on-surface-variant">Sistem Logları</span>
      </div>
      <div className="overflow-x-auto text-on-surface-variant/70 whitespace-pre font-body-sm text-body-sm leading-relaxed">
      ERR_CONNECTION_REFUSED: Vault Node A-42
      [T/S]: 2024-10-27T14:32:01Z
      Attempting to fetch index metadata... FAILED.
      Storage cluster unresponsive.
                          </div>
      </div>
      {/* Actions */}
      <div className="flex items-center justify-end gap-stack-md mt-auto pt-stack-sm">
      <button className="px-6 py-3 border border-outline-variant rounded-DEFAULT font-label-caps text-label-caps text-on-surface hover:bg-surface-variant transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background">
                              Verileri Temizle
                          </button>
      <button className="px-6 py-3 bg-primary text-on-primary rounded-DEFAULT font-label-caps text-label-caps hover:brightness-110 transition-all flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background shadow-sm">
      <span className="material-symbols-outlined text-[18px]" data-icon="refresh">refresh</span>
                              Tekrar Dene
                          </button>
      </div>
      </div>
      </div>
      </main>
    </>
  );
}
