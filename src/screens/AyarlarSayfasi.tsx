// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Ayarlar Sayfası
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Add onClick/onChange handlers to interactive elements
// 4. Replace placeholder data with props/state

import { useState } from "react";

interface AyarlarSayfasiProps {}

export function AyarlarSayfasi(props: AyarlarSayfasiProps) {
  return (
    <>
      {/* TopNavBar (Web Only) */}
      <header className="hidden md:flex bg-slate-900 text-blue-600 dark:text-blue-500 font-inter text-sm antialiased docked full-width top-0 border-b border-slate-800 flat no shadows fixed top-0 right-0 left-64 h-16 flex items-center justify-between px-6 z-40">
      <div className="text-xl font-bold text-slate-50 dark:text-white">Zaman Kapsülü</div>
      <div className="flex items-center gap-4">
      {/* Search on Left (Implicit in layout) */}
      <div className="relative text-slate-400 focus-within:text-blue-500">
      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[20px]">search</span>
      <input className="bg-[#0F172A] border-[#334155] text-slate-50 text-sm rounded-full pl-10 pr-4 py-1.5 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 outline-none w-64 transition-all duration-200 ease-in-out" placeholder="Ara..." type="text" />
      </div>
      <div className="flex items-center gap-2">
      <button className="p-2 text-slate-400 hover:bg-slate-800 hover:text-slate-50 transition-colors duration-200 ease-in-out rounded-full flex items-center justify-center">
      <span className="material-symbols-outlined">notifications</span>
      </button>
      <button className="p-2 text-slate-400 hover:bg-slate-800 hover:text-slate-50 transition-colors duration-200 ease-in-out rounded-full flex items-center justify-center">
      <span className="material-symbols-outlined">account_circle</span>
      </button>
      </div>
      <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium transition-colors duration-200 ease-in-out flex items-center gap-2">
      <span className="material-symbols-outlined text-[18px]">add</span>
                      Yeni Kapsül
                  </button>
      </div>
      </header>
      {/* SideNavBar (Web Only) */}
      <nav className="hidden md:flex bg-slate-900 text-blue-600 dark:text-blue-500 font-inter text-sm font-medium fixed left-0 top-0 h-full w-64 border-r border-slate-800 flat no shadows flex flex-col h-full py-6 z-50">
      <div className="px-6 mb-8">
      <div className="text-lg font-black text-blue-500">Kapsül Vault</div>
      <div className="text-xs text-slate-400 mt-1">Güvenli Arşiv</div>
      </div>
      <ul className="flex flex-col gap-1 px-4 flex-grow">
      <li>
      <a className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 transition-all active:scale-95 duration-150" href="#">
      <span className="material-symbols-outlined">dashboard</span>
                          Panel
                      </a>
      </li>
      <li>
      <a className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 transition-all active:scale-95 duration-150" href="#">
      <span className="material-symbols-outlined">timeline</span>
                          Zaman Çizelgesi
                      </a>
      </li>
      <li>
      <a className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 transition-all active:scale-95 duration-150" href="#">
      <span className="material-symbols-outlined">archive</span>
                          Arşiv
                      </a>
      </li>
      <li>
      {/* Active State Applied Here */}
      <a className="flex items-center gap-3 px-4 py-3 rounded-lg bg-blue-600/10 text-blue-500 border-r-2 border-blue-500 transition-all active:scale-95 duration-150" href="#">
      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>settings</span>
                          Ayarlar
                      </a>
      </li>
      </ul>
      <div className="px-4 mt-auto">
      <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center gap-2">
      <span className="material-symbols-outlined text-[18px]">add</span>
                      Kapsül Oluştur
                  </button>
      </div>
      </nav>
      {/* Main Content Area */}
      <main className="md:ml-64 md:pt-16 min-h-screen p-gutter">
      <div className="max-w-4xl mx-auto">
      <header className="mb-margin">
      <h1 className="font-h1 text-h1 text-on-background mb-stack-xs">Ayarlar</h1>
      <p className="font-body-md text-body-md text-on-surface-variant">Uygulama tercihlerinizi ve veri yönetimi ayarlarınızı yapılandırın.</p>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
      {/* Left Column: Preferences */}
      <div className="md:col-span-8 flex flex-col gap-stack-lg">
      {/* Görünüm & Tema */}
      <section className="surface-card rounded-xl p-stack-lg flex flex-col gap-stack-md">
      <div className="flex items-center gap-3 pb-stack-sm border-b border-[#334155]">
      <span className="material-symbols-outlined text-primary-container">palette</span>
      <h2 className="font-h3 text-h3 text-on-background">Görünüm &amp; Tema</h2>
      </div>
      <div className="flex flex-col sm:flex-row gap-stack-md">
      <label className="flex-1 relative cursor-pointer group">
      <input checked={true} className="peer sr-only" name="theme" type="radio" value="dark" />
      <div className="rounded-lg border border-[#334155] p-stack-md bg-[#0F172A] peer-checked:border-primary-container peer-checked:ring-1 peer-checked:ring-primary-container transition-all flex flex-col items-center gap-stack-sm">
      <span className="material-symbols-outlined text-on-surface-variant peer-checked:text-primary-container text-[32px]">dark_mode</span>
      <span className="font-body-sm text-body-sm text-on-background">Koyu Tema</span>
      </div>
      </label>
      <label className="flex-1 relative cursor-pointer group">
      <input className="peer sr-only" name="theme" type="radio" value="light" />
      <div className="rounded-lg border border-[#334155] p-stack-md bg-[#0F172A] peer-checked:border-primary-container peer-checked:ring-1 peer-checked:ring-primary-container transition-all flex flex-col items-center gap-stack-sm opacity-50 hover:opacity-100">
      <span className="material-symbols-outlined text-on-surface-variant text-[32px]">light_mode</span>
      <span className="font-body-sm text-body-sm text-on-background">Açık Tema</span>
      </div>
      </label>
      </div>
      </section>
      {/* Dil Seçimi */}
      <section className="surface-card rounded-xl p-stack-lg flex flex-col gap-stack-md">
      <div className="flex items-center gap-3 pb-stack-sm border-b border-[#334155]">
      <span className="material-symbols-outlined text-primary-container">language</span>
      <h2 className="font-h3 text-h3 text-on-background">Dil Seçeneği</h2>
      </div>
      <div>
      <label className="sr-only" htmlFor="language-select">Uygulama Dili</label>
      <select className="w-full bg-[#0F172A] border border-[#334155] rounded-lg px-4 py-3 text-on-background font-body-md text-body-md focus:border-primary-container focus:ring-2 focus:ring-primary-container/50 outline-none appearance-none cursor-pointer" id="language-select">
      <option selected={true} value="tr">Türkçe (Varsayılan)</option>
      <option value="en">English</option>
      <option value="de">Deutsch</option>
      </select>
      <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">Uygulama arayüzü seçilen dile göre güncellenecektir.</p>
      </div>
      </section>
      {/* Bildirimler */}
      <section className="surface-card rounded-xl p-stack-lg flex flex-col gap-stack-md">
      <div className="flex items-center gap-3 pb-stack-sm border-b border-[#334155]">
      <span className="material-symbols-outlined text-primary-container">notifications_active</span>
      <h2 className="font-h3 text-h3 text-on-background">Bildirim Ayarları</h2>
      </div>
      <div className="flex flex-col gap-stack-sm">
      <div className="flex items-center justify-between py-2">
      <div>
      <div className="font-body-md text-body-md text-on-background">E-posta Bildirimleri</div>
      <div className="font-body-sm text-body-sm text-on-surface-variant">Önemli hesap güncellemeleri ve güvenlik uyarıları.</div>
      </div>
      <label className="relative inline-flex items-center cursor-pointer">
      <input checked={true} className="sr-only peer" type="checkbox" value="" />
      <div className="w-11 h-6 bg-[#334155] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-container"></div>
      </label>
      </div>
      <div className="flex items-center justify-between py-2 border-t border-[#334155]/50">
      <div>
      <div className="font-body-md text-body-md text-on-background">Kapsül Açılış Uyarıları</div>
      <div className="font-body-sm text-body-sm text-on-surface-variant">Bir zaman kapsülünün kilidi açılmaya hazır olduğunda.</div>
      </div>
      <label className="relative inline-flex items-center cursor-pointer">
      <input checked={true} className="sr-only peer" type="checkbox" value="" />
      <div className="w-11 h-6 bg-[#334155] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-container"></div>
      </label>
      </div>
      </div>
      </section>
      </div>
      {/* Right Column: Data Management */}
      <div className="md:col-span-4 flex flex-col gap-stack-lg">
      <section className="surface-card rounded-xl p-stack-lg flex flex-col gap-stack-md border-error/30">
      <div className="flex items-center gap-3 pb-stack-sm border-b border-[#334155]">
      <span className="material-symbols-outlined text-error">database</span>
      <h2 className="font-h3 text-h3 text-on-background">Veri Yönetimi</h2>
      </div>
      <p className="font-body-sm text-body-sm text-on-surface-variant mb-stack-sm">
                                  Arşiv verilerinizi yedekleyin veya tamamen temizleyin. Silme işlemleri geri alınamaz.
                              </p>
      <button className="w-full border border-[#334155] text-on-background hover:bg-[#334155]/30 py-3 px-4 rounded-lg font-body-md text-body-md font-medium transition-colors flex items-center justify-center gap-2">
      <span className="material-symbols-outlined">download</span>
                                  Verileri Dışa Aktar
                              </button>
      <div className="mt-4 pt-4 border-t border-[#334155] border-dashed">
      <button className="w-full bg-error-container/20 text-error hover:bg-error-container/40 border border-error/50 py-3 px-4 rounded-lg font-body-md text-body-md font-medium transition-colors flex items-center justify-center gap-2">
      <span className="material-symbols-outlined">delete_forever</span>
                                      Tüm Verileri Sil
                                  </button>
      </div>
      </section>
      </div>
      </div>
      </div>
      </main>
    </>
  );
}
