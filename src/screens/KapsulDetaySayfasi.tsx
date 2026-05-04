// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Kapsül Detay Sayfası
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Add onClick/onChange handlers to interactive elements
// 4. Replace placeholder data with props/state

import { useState } from "react";

interface KapsulDetaySayfasiProps {}

export function KapsulDetaySayfasi(props: KapsulDetaySayfasiProps) {
  return (
    <>
      {/* SideNavBar */}
      <nav className="fixed left-0 top-0 h-full w-64 border-r border-slate-800 bg-slate-900 text-blue-600 dark:text-blue-500 font-inter text-sm font-medium z-50 hidden md:flex flex flex-col h-full py-6">
      <div className="px-6 mb-8">
      <h1 className="text-lg font-black text-blue-500 tracking-tight">Kapsül Vault</h1>
      <p className="font-body-sm text-body-sm text-slate-400 mt-1">Güvenli Arşiv</p>
      </div>
      <div className="flex-1 flex flex-col gap-1 px-3">
      <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 transition-all active:scale-95 duration-150 group" href="#">
      <span className="material-symbols-outlined">dashboard</span>
      <span>Panel</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 transition-all active:scale-95 duration-150 group" href="#">
      <span className="material-symbols-outlined">timeline</span>
      <span>Zaman Çizelgesi</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 transition-all active:scale-95 duration-150 group" href="#">
      <span className="material-symbols-outlined">archive</span>
      <span>Arşiv</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 transition-all active:scale-95 duration-150 group" href="#">
      <span className="material-symbols-outlined">settings</span>
      <span>Ayarlar</span>
      </a>
      </div>
      <div className="px-6 mt-auto">
      <button className="w-full flex items-center justify-center gap-2 bg-primary-container text-white py-2.5 rounded-lg hover:bg-blue-700 transition-colors active:scale-95 duration-150 font-body-sm text-body-sm font-semibold">
      <span className="material-symbols-outlined text-sm">add</span>
                      Kapsül Oluştur
                  </button>
      </div>
      </nav>
      {/* Main Content Area */}
      <main className="flex-1 flex flex-col md:ml-64 relative h-full">
      {/* TopNavBar */}
      <header className="fixed top-0 right-0 left-0 md:left-64 h-16 flex items-center justify-between px-6 z-40 bg-slate-900 border-b border-slate-800 font-inter text-sm antialiased text-blue-600 dark:text-blue-500">
      <div className="flex items-center gap-4">
      {/* Search on left */}
      <div className="relative group">
      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors">search</span>
      <input className="w-64 bg-surface border border-outline-variant rounded-full py-1.5 pl-10 pr-4 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container focus:border-transparent transition-all placeholder:text-slate-500" placeholder="Kapsüllerde Ara..." type="text" />
      </div>
      </div>
      <div className="flex items-center gap-2">
      <span className="text-xl font-bold text-slate-50 dark:text-white md:hidden">Zaman Kapsülü</span>
      <div className="flex items-center gap-1">
      <button className="p-2 rounded-full text-slate-400 hover:bg-slate-800 hover:text-slate-50 transition-colors duration-200 ease-in-out">
      <span className="material-symbols-outlined">notifications</span>
      </button>
      <button className="p-2 rounded-full text-slate-400 hover:bg-slate-800 hover:text-slate-50 transition-colors duration-200 ease-in-out">
      <span className="material-symbols-outlined">account_circle</span>
      </button>
      <button className="ml-4 px-4 py-1.5 bg-primary-container text-white rounded-md hover:bg-blue-700 transition-colors font-medium">
                              Yeni Kapsül
                          </button>
      </div>
      </div>
      </header>
      {/* Details Canvas */}
      <div className="flex-1 overflow-y-auto mt-16 p-margin lg:p-12">
      <div className="max-w-4xl mx-auto">
      {/* Breadcrumb & Actions */}
      <div className="flex justify-between items-center mb-8">
      <div className="flex items-center gap-2 text-slate-400 font-body-sm text-body-sm">
      <a className="hover:text-slate-200 transition-colors" href="#">Arşiv</a>
      <span className="material-symbols-outlined text-sm">chevron_right</span>
      <span className="text-slate-200">Kapsül #2045</span>
      </div>
      <div className="flex items-center gap-3">
      <button className="p-2 rounded-lg border border-outline-variant text-slate-300 hover:bg-slate-800 hover:text-white transition-colors flex items-center justify-center group" title="Favorilere Ekle">
      <span className="material-symbols-outlined group-hover:text-tertiary-fixed-dim transition-colors">favorite</span>
      </button>
      <button className="p-2 rounded-lg border border-outline-variant text-slate-300 hover:bg-slate-800 hover:text-white transition-colors flex items-center justify-center" title="Düzenle">
      <span className="material-symbols-outlined">edit</span>
      </button>
      <button className="p-2 rounded-lg border border-outline-variant text-slate-300 hover:bg-slate-800 hover:text-white transition-colors flex items-center justify-center" title="Arşivle">
      <span className="material-symbols-outlined">inventory_2</span>
      </button>
      <button className="p-2 rounded-lg border border-error/50 text-error hover:bg-error/10 hover:border-error transition-colors flex items-center justify-center" title="Sil">
      <span className="material-symbols-outlined">delete</span>
      </button>
      </div>
      </div>
      {/* Main Content Card */}
      <article className="bg-surface-container rounded-xl border border-outline-variant overflow-hidden flex flex-col md:flex-row relative z-10">
      {/* Cover Image / Aesthetic Strip */}
      <div className="md:w-1/3 h-48 md:h-auto relative bg-surface-container-highest">
      <img alt="Digital Time Capsule Cover" className="w-full h-full object-cover opacity-80 mix-blend-luminosity" data-alt="A highly detailed, minimalist 3D rendering of a futuristic metal vault door embedded in a dark, textured slate wall. The lighting is low-key, dramatic, and industrial, with subtle neon blue accents tracing the geometric seams of the vault. The overall mood conveys extreme security, longevity, and a sleek, modern corporate SaaS aesthetic. Deep shadows contrast with brushed metallic surfaces." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-R5Xg1PLgRWWcruef8PFQ3N9MoZ4ftr4VssllzH547O7gUdy80Fkos6BplqOYQ8UTX3Ry9RmjMfbYcIandy4BMtGop7jVi-RR7eIuQUREFAtWxB9zf3KP_PnQcU7Y0H_Uk2pys7KjrtSXpPQ6s9Cnv-ea_o5nszXuwZnUVmRh4k7cSx0hCW2lnNr5-LnuxaeuKQutd2yf4Nld11MpV_eRKpa4oX13gplXxfdIK2XWHUzn0ITHvMmvCQI6SldCOAjhx59SlQXDvdw" />
      <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-surface-container via-surface-container/80 to-transparent"></div>
      {/* Status Badge overlays image */}
      <div className="absolute top-6 left-6 flex items-center gap-2 px-3 py-1 bg-surface-container/90 backdrop-blur-sm border border-outline-variant rounded-full">
      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
      <span className="font-label-caps text-label-caps text-emerald-400">Kilitli &amp; Güvende</span>
      </div>
      </div>
      {/* Content Area */}
      <div className="p-stack-lg flex-1 flex flex-col justify-center">
      <h1 className="font-h1 text-h1 text-on-surface mb-2">Geleceğe Notlar 2024</h1>
      <p className="font-body-sm text-body-sm text-slate-400 mb-6 flex items-center gap-2">
      <span className="material-symbols-outlined text-sm">schedule</span>
                                  Oluşturulma: 12 Kasım 2024
                              </p>
      {/* Countdown Widget */}
      <div className="bg-surface-container-low border border-outline-variant rounded-lg p-stack-md mb-8 flex flex-col items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/5 opacity-50"></div>
      <span className="font-label-caps text-label-caps text-slate-400 uppercase tracking-wider mb-2 relative z-10">Açılış Tarihine Kalan Süre</span>
      <div className="flex gap-4 text-center relative z-10">
      <div>
      <div className="text-3xl font-bold font-mono text-primary-fixed-dim">03</div>
      <div className="font-label-caps text-label-caps text-slate-500 mt-1">Yıl</div>
      </div>
      <div className="text-3xl font-bold font-mono text-slate-600">:</div>
      <div>
      <div className="text-3xl font-bold font-mono text-primary-fixed-dim">08</div>
      <div className="font-label-caps text-label-caps text-slate-500 mt-1">Ay</div>
      </div>
      <div className="text-3xl font-bold font-mono text-slate-600">:</div>
      <div>
      <div className="text-3xl font-bold font-mono text-primary-fixed-dim">14</div>
      <div className="font-label-caps text-label-caps text-slate-500 mt-1">Gün</div>
      </div>
      </div>
      </div>
      {/* Message Body */}
      <div className="prose prose-invert prose-slate max-w-none">
      <h3 className="font-h3 text-h3 text-slate-200 mb-4">Şifrelenmiş Mesaj İçeriği</h3>
      <p className="font-body-md text-body-md text-slate-300 leading-relaxed opacity-50 select-none blur-[2px] transition-all duration-500 hover:blur-0 hover:opacity-100 cursor-help" title="İçerik açılış tarihine kadar kilitlidir. (Geliştirici önizlemesi)">
                                      Bu kapsül, 2024 yılındaki hedeflerimizi ve teknolojik vizyonumuzu gelecekteki ekibimize aktarmak amacıyla oluşturulmuştur. Zorluklar karşısındaki duruşumuz, benimsediğimiz minimalist tasarım felsefesi ve sistem mimarimiz hakkındaki kritik notlar bu metnin devamında şifrelenmiştir. Geleceğe güvenle ulaştığından emin olmak için üst düzey AES-256 şifreleme protokolü kullanılmıştır.
                                  </p>
      </div>
      </div>
      </article>
      {/* Metadata Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
      <div className="bg-surface-container rounded-lg p-stack-md border border-outline-variant flex items-start gap-4">
      <div className="p-2 rounded-full bg-surface-container-high text-slate-300">
      <span className="material-symbols-outlined">folder_special</span>
      </div>
      <div>
      <div className="font-label-caps text-label-caps text-slate-500 mb-1">Kategori</div>
      <div className="font-body-sm text-body-sm text-slate-200">Kurumsal Vizyon</div>
      </div>
      </div>
      <div className="bg-surface-container rounded-lg p-stack-md border border-outline-variant flex items-start gap-4">
      <div className="p-2 rounded-full bg-surface-container-high text-slate-300">
      <span className="material-symbols-outlined">lock</span>
      </div>
      <div>
      <div className="font-label-caps text-label-caps text-slate-500 mb-1">Şifreleme</div>
      <div className="font-body-sm text-body-sm text-slate-200">AES-256 Military Grade</div>
      </div>
      </div>
      <div className="bg-surface-container rounded-lg p-stack-md border border-outline-variant flex items-start gap-4">
      <div className="p-2 rounded-full bg-surface-container-high text-slate-300">
      <span className="material-symbols-outlined">attach_file</span>
      </div>
      <div>
      <div className="font-label-caps text-label-caps text-slate-500 mb-1">Ekler</div>
      <div className="font-body-sm text-body-sm text-slate-200">3 Dosya (14.2 MB)</div>
      </div>
      </div>
      </div>
      </div>
      </div>
      </main>
    </>
  );
}
