// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: İstatistik ve Analizler
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Add onClick/onChange handlers to interactive elements
// 4. Replace placeholder data with props/state

import { useState } from "react";

interface IstatistikVeAnalizlerProps {}

export function IstatistikVeAnalizler(props: IstatistikVeAnalizlerProps) {
  return (
    <>
      {/* JSON Component: SideNavBar */}
      <nav className="bg-slate-900 text-blue-600 dark:text-blue-500 font-inter text-sm font-medium fixed left-0 top-0 h-full w-64 border-r border-slate-800 flat no shadows flex flex-col h-full py-6 z-50">
      <div className="px-6 mb-8">
      <h1 className="text-lg font-black text-blue-500 tracking-tight">Kapsül Vault</h1>
      <p className="font-label-caps text-label-caps text-slate-400 mt-1 uppercase tracking-wider">Güvenli Arşiv</p>
      </div>
      <div className="flex-1 flex flex-col gap-1 px-3">
      {/* Active Tab: Panel (Dashboard / Insights map to Panel) */}
      <a className="bg-blue-600/10 text-blue-500 border-r-2 border-blue-500 hover:bg-slate-800/50 transition-all active:scale-95 duration-150 flex items-center gap-3 px-3 py-2.5 rounded-l-md" href="#">
      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>dashboard</span>
                      Panel
                  </a>
      {/* Inactive Tabs */}
      <a className="text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 transition-all active:scale-95 duration-150 flex items-center gap-3 px-3 py-2.5 rounded-l-md border-r-2 border-transparent" href="#">
      <span className="material-symbols-outlined">timeline</span>
                      Zaman Çizelgesi
                  </a>
      <a className="text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 transition-all active:scale-95 duration-150 flex items-center gap-3 px-3 py-2.5 rounded-l-md border-r-2 border-transparent" href="#">
      <span className="material-symbols-outlined">archive</span>
                      Arşiv
                  </a>
      <a className="text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 transition-all active:scale-95 duration-150 flex items-center gap-3 px-3 py-2.5 rounded-l-md border-r-2 border-transparent" href="#">
      <span className="material-symbols-outlined">settings</span>
                      Ayarlar
                  </a>
      </div>
      <div className="px-6 mt-auto">
      <button className="w-full bg-blue-600 text-white font-body-sm text-body-sm py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
      <span className="material-symbols-outlined text-[18px]">add</span>
                      Kapsül Oluştur
                  </button>
      </div>
      </nav>
      {/* JSON Component: TopNavBar */}
      <header className="bg-slate-900 text-blue-600 dark:text-blue-500 font-inter text-sm antialiased docked full-width top-0 border-b border-slate-800 flat no shadows fixed top-0 right-0 left-64 h-16 flex items-center justify-between px-6 z-40 hover:bg-slate-800 hover:text-slate-50 transition-colors duration-200 ease-in-out">
      {/* Search Bar (on_left as per JSON, but leaving space for Brand if needed. Assuming search is the primary left element here besides the layout rules) */}
      <div className="flex items-center flex-1">
      <div className="relative w-64">
      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[18px]">search</span>
      <input className="w-full bg-[#0F172A] border border-slate-700 text-slate-200 text-sm rounded-md pl-10 pr-4 py-1.5 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder-slate-500" placeholder="Kapsüllerde ara..." type="text" />
      </div>
      </div>
      {/* Trailing Actions */}
      <div className="flex items-center gap-4">
      <button className="text-slate-400 hover:text-slate-200 transition-colors relative">
      <span className="material-symbols-outlined">notifications</span>
      <span className="absolute top-0.5 right-0.5 w-2 h-2 bg-blue-500 rounded-full"></span>
      </button>
      <button className="text-slate-400 hover:text-slate-200 transition-colors">
      <span className="material-symbols-outlined">account_circle</span>
      </button>
      <div className="h-6 w-px bg-slate-700 mx-1"></div>
      <button className="flex items-center gap-2 bg-blue-600/10 text-blue-500 px-3 py-1.5 rounded-md hover:bg-blue-600/20 transition-colors font-medium">
      <span className="material-symbols-outlined text-[18px]">add_circle</span>
                      Yeni Kapsül
                  </button>
      </div>
      </header>
      {/* Main Content Canvas (Uses Theme Config) */}
      <main className="ml-64 pt-16 min-h-screen p-margin flex flex-col gap-margin">
      {/* Page Header */}
      <header className="flex flex-col gap-stack-xs">
      <h2 className="font-h1 text-h1 text-on-surface">İstatistikler</h2>
      <p className="font-body-md text-body-md text-on-surface-variant">Arşivinizin genel durumu ve gelecek zaman çizelgeniz.</p>
      </header>
      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
      {/* Bento Item 1: Total Capsules (Level 1 Surface) */}
      <div className="col-span-1 md:col-span-4 bg-surface-container rounded-xl border border-outline-variant p-stack-lg flex flex-col justify-between relative overflow-hidden group">
      <div className="absolute -right-8 -top-8 w-32 h-32 bg-primary-container/10 rounded-full blur-2xl group-hover:bg-primary-container/20 transition-all duration-500"></div>
      <div className="flex items-start justify-between relative z-10">
      <div className="flex flex-col gap-stack-xs">
      <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Toplam Kapsül</span>
      <span className="font-h1 text-[48px] leading-none text-on-surface font-bold tracking-tight">124</span>
      </div>
      <div className="w-10 h-10 rounded-lg bg-surface-bright flex items-center justify-center border border-outline-variant">
      <span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>inventory_2</span>
      </div>
      </div>
      <div className="mt-8 flex items-center gap-2 text-on-surface-variant font-body-sm text-body-sm relative z-10">
      <span className="material-symbols-outlined text-[16px] text-primary">trending_up</span>
      <span>Geçen aya göre <span className="text-primary font-medium">+12</span> yeni kayıt</span>
      </div>
      </div>
      {/* Bento Item 2: Most Used Mood (Level 1 Surface) */}
      <div className="col-span-1 md:col-span-4 bg-surface-container rounded-xl border border-outline-variant p-stack-lg flex flex-col justify-between">
      <div className="flex items-start justify-between">
      <div className="flex flex-col gap-stack-xs">
      <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Baskın Ruh Hali</span>
      <span className="font-h2 text-h2 text-on-surface">Umutlu</span>
      </div>
      <div className="w-10 h-10 rounded-lg bg-surface-bright flex items-center justify-center border border-outline-variant">
      <span className="material-symbols-outlined text-tertiary" style={{fontVariationSettings: "'FILL' 1"}}>emoji_objects</span>
      </div>
      </div>
      <div className="mt-8 flex flex-col gap-stack-sm">
      <div className="flex justify-between font-body-sm text-body-sm text-on-surface-variant">
      <span>Dağılım</span>
      <span>%65</span>
      </div>
      <div className="h-1.5 w-full bg-surface-bright rounded-full overflow-hidden">
      <div className="h-full bg-tertiary rounded-full" style={{width: "65%"}}></div>
      </div>
      </div>
      </div>
      {/* Bento Item 3: Next Opening (Highlighted Container) */}
      <div className="col-span-1 md:col-span-4 bg-primary-container rounded-xl border border-primary-container p-stack-lg flex flex-col justify-between relative overflow-hidden text-on-primary-container shadow-[0_4px_24px_rgba(37,99,235,0.15)]">
      {/* Abstract BG for highlighted card */}
      <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImEiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdHRlcm4gaWQ9ImIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9IiNmZmZmZmYiLz48L3BhdHRlcm4+PHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBmaWxsPSJ1cmwoI2IpIi8+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjYSkiLz48L3N2Zz4=')]"></div>
      <div className="flex items-start justify-between relative z-10">
      <div className="flex flex-col gap-stack-xs">
      <span className="font-label-caps text-label-caps text-on-primary-container/80 uppercase">En Yakın Açılış</span>
      <span className="font-h2 text-h2 text-on-primary-container">14 Ekim 2024</span>
      </div>
      <div className="w-10 h-10 rounded-lg bg-on-primary-container/10 flex items-center justify-center backdrop-blur-sm">
      <span className="material-symbols-outlined text-on-primary-container" style={{fontVariationSettings: "'FILL' 1"}}>lock_open</span>
      </div>
      </div>
      <div className="mt-8 relative z-10">
      <p className="font-body-md text-body-md font-medium">"Üniversite Mezuniyeti Düşünceleri"</p>
      <p className="font-body-sm text-body-sm text-on-primary-container/80 mt-1">Kilitleneli 5 yıl oldu.</p>
      </div>
      </div>
      {/* Bento Item 4: Monthly Distribution Chart (Level 1 Surface) */}
      <div className="col-span-1 md:col-span-12 bg-surface-container rounded-xl border border-outline-variant p-stack-lg flex flex-col gap-stack-lg">
      <div className="flex items-center justify-between">
      <h3 className="font-h3 text-h3 text-on-surface">Aylara Göre Kapsül Dağılımı</h3>
      <select className="bg-surface-bright border border-outline-variant text-on-surface text-sm rounded-md py-1.5 pl-3 pr-8 focus:ring-1 focus:ring-primary focus:border-primary">
      <option>2023</option>
      <option>2022</option>
      <option>Tüm Zamanlar</option>
      </select>
      </div>
      {/* CSS Bar Chart */}
      <div className="h-48 w-full flex items-end gap-2 sm:gap-4 mt-4">
      {/* Bars */}
      <div className="flex-1 flex flex-col items-center gap-2 group">
      <div className="w-full bg-surface-bright rounded-t-sm relative flex items-end justify-center h-full group-hover:bg-outline-variant transition-colors">
      <div className="w-full bg-primary/40 rounded-t-sm transition-all duration-300 group-hover:bg-primary" style={{height: "20%"}}></div>
      </div>
      <span className="font-label-caps text-label-caps text-on-surface-variant">Oca</span>
      </div>
      <div className="flex-1 flex flex-col items-center gap-2 group">
      <div className="w-full bg-surface-bright rounded-t-sm relative flex items-end justify-center h-full group-hover:bg-outline-variant transition-colors">
      <div className="w-full bg-primary/40 rounded-t-sm transition-all duration-300 group-hover:bg-primary" style={{height: "45%"}}></div>
      </div>
      <span className="font-label-caps text-label-caps text-on-surface-variant">Şub</span>
      </div>
      <div className="flex-1 flex flex-col items-center gap-2 group">
      <div className="w-full bg-surface-bright rounded-t-sm relative flex items-end justify-center h-full group-hover:bg-outline-variant transition-colors">
      <div className="w-full bg-primary/40 rounded-t-sm transition-all duration-300 group-hover:bg-primary" style={{height: "15%"}}></div>
      </div>
      <span className="font-label-caps text-label-caps text-on-surface-variant">Mar</span>
      </div>
      <div className="flex-1 flex flex-col items-center gap-2 group">
      <div className="w-full bg-surface-bright rounded-t-sm relative flex items-end justify-center h-full group-hover:bg-outline-variant transition-colors">
      <div className="w-full bg-primary/40 rounded-t-sm transition-all duration-300 group-hover:bg-primary" style={{height: "80%"}}></div>
      </div>
      <span className="font-label-caps text-label-caps text-on-surface-variant">Nis</span>
      </div>
      <div className="flex-1 flex flex-col items-center gap-2 group">
      <div className="w-full bg-surface-bright rounded-t-sm relative flex items-end justify-center h-full group-hover:bg-outline-variant transition-colors">
      <div className="w-full bg-primary/40 rounded-t-sm transition-all duration-300 group-hover:bg-primary" style={{height: "30%"}}></div>
      </div>
      <span className="font-label-caps text-label-caps text-on-surface-variant">May</span>
      </div>
      <div className="flex-1 flex flex-col items-center gap-2 group">
      <div className="w-full bg-surface-bright rounded-t-sm relative flex items-end justify-center h-full group-hover:bg-outline-variant transition-colors">
      <div className="w-full bg-primary rounded-t-sm transition-all duration-300" style={{height: "100%"}}></div> {/* Highlighted max */}
      </div>
      <span className="font-label-caps text-label-caps text-on-surface">Haz</span>
      </div>
      <div className="flex-1 flex flex-col items-center gap-2 group">
      <div className="w-full bg-surface-bright rounded-t-sm relative flex items-end justify-center h-full group-hover:bg-outline-variant transition-colors">
      <div className="w-full bg-primary/40 rounded-t-sm transition-all duration-300 group-hover:bg-primary" style={{height: "60%"}}></div>
      </div>
      <span className="font-label-caps text-label-caps text-on-surface-variant">Tem</span>
      </div>
      <div className="flex-1 flex flex-col items-center gap-2 group">
      <div className="w-full bg-surface-bright rounded-t-sm relative flex items-end justify-center h-full group-hover:bg-outline-variant transition-colors">
      <div className="w-full bg-primary/40 rounded-t-sm transition-all duration-300 group-hover:bg-primary" style={{height: "40%"}}></div>
      </div>
      <span className="font-label-caps text-label-caps text-on-surface-variant">Ağu</span>
      </div>
      <div className="flex-1 flex flex-col items-center gap-2 group">
      <div className="w-full bg-surface-bright rounded-t-sm relative flex items-end justify-center h-full group-hover:bg-outline-variant transition-colors">
      <div className="w-full bg-primary/40 rounded-t-sm transition-all duration-300 group-hover:bg-primary" style={{height: "25%"}}></div>
      </div>
      <span className="font-label-caps text-label-caps text-on-surface-variant">Eyl</span>
      </div>
      <div className="flex-1 flex flex-col items-center gap-2 group">
      <div className="w-full bg-surface-bright rounded-t-sm relative flex items-end justify-center h-full group-hover:bg-outline-variant transition-colors">
      <div className="w-full bg-primary/40 rounded-t-sm transition-all duration-300 group-hover:bg-primary" style={{height: "55%"}}></div>
      </div>
      <span className="font-label-caps text-label-caps text-on-surface-variant">Eki</span>
      </div>
      <div className="flex-1 flex flex-col items-center gap-2 group">
      <div className="w-full bg-surface-bright rounded-t-sm relative flex items-end justify-center h-full group-hover:bg-outline-variant transition-colors">
      <div className="w-full bg-primary/40 rounded-t-sm transition-all duration-300 group-hover:bg-primary" style={{height: "10%"}}></div>
      </div>
      <span className="font-label-caps text-label-caps text-on-surface-variant">Kas</span>
      </div>
      <div className="flex-1 flex flex-col items-center gap-2 group">
      <div className="w-full bg-surface-bright rounded-t-sm relative flex items-end justify-center h-full group-hover:bg-outline-variant transition-colors">
      <div className="w-full bg-primary/40 rounded-t-sm transition-all duration-300 group-hover:bg-primary" style={{height: "35%"}}></div>
      </div>
      <span className="font-label-caps text-label-caps text-on-surface-variant">Ara</span>
      </div>
      </div>
      </div>
      </div>
      </main>
    </>
  );
}
