// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Ana Ekran (Dashboard)
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Add onClick/onChange handlers to interactive elements
// 4. Replace placeholder data with props/state

import { useState } from "react";

interface AnaEkranDashboardProps {}

export function AnaEkranDashboard(props: AnaEkranDashboardProps) {
  return (
    <>
      {/* SideNavBar */}
      <nav className="hidden md:flex bg-slate-900 text-blue-600 dark:text-blue-500 font-inter text-sm font-medium fixed left-0 top-0 h-full w-64 border-r border-slate-800 flat no shadows flex-col py-6 z-50">
      <div className="px-6 mb-8">
      <h1 className="text-lg font-black text-blue-500">Kapsül Vault</h1>
      <p className="text-slate-400 font-body-sm text-body-sm mt-stack-xs">Güvenli Arşiv</p>
      </div>
      <div className="flex-1 px-4 space-y-stack-sm">
      <a className="flex items-center gap-3 px-4 py-3 rounded-lg bg-blue-600/10 text-blue-500 border-r-2 border-blue-500 transition-all" href="#">
      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>dashboard</span>
                      Panel
                  </a>
      <a className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 transition-all active:scale-95 duration-150" href="#">
      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 0"}}>timeline</span>
                      Zaman Çizelgesi
                  </a>
      <a className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 transition-all active:scale-95 duration-150" href="#">
      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 0"}}>archive</span>
                      Arşiv
                  </a>
      <a className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 transition-all active:scale-95 duration-150" href="#">
      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 0"}}>settings</span>
                      Ayarlar
                  </a>
      </div>
      <div className="px-6 mt-auto">
      <button className="w-full py-3 bg-primary-container text-on-primary-container font-label-caps text-label-caps rounded-lg hover:brightness-110 transition-all active:scale-95 duration-150 flex items-center justify-center gap-2">
      <span className="material-symbols-outlined">add</span>
                      Kapsül Oluştur
                  </button>
      </div>
      </nav>
      {/* TopNavBar */}
      <header className="fixed top-0 right-0 left-0 md:left-64 h-16 flex items-center justify-between px-6 z-40 bg-slate-900 border-b border-slate-800 flat no shadows font-inter text-sm antialiased">
      <div className="flex items-center gap-4">
      {/* Mobile Menu Toggle */}
      <button className="md:hidden text-slate-400 hover:text-slate-50 transition-colors duration-200 ease-in-out">
      <span className="material-symbols-outlined">menu</span>
      </button>
      <div className="relative w-64 md:w-96 hidden sm:block">
      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" style={{fontSize: "20px"}}>search</span>
      <input className="w-full bg-background border border-outline-variant text-on-surface rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-container/50 transition-all placeholder:text-slate-500 font-body-sm text-body-sm" placeholder="Kapsüllerde ara..." type="text" />
      </div>
      </div>
      <div className="flex items-center gap-6">
      <button className="text-slate-400 hover:text-slate-50 transition-colors duration-200 ease-in-out relative">
      <span className="material-symbols-outlined">notifications</span>
      <span className="absolute top-0 right-0 w-2 h-2 bg-primary-container rounded-full"></span>
      </button>
      <button className="text-slate-400 hover:text-slate-50 transition-colors duration-200 ease-in-out">
      <span className="material-symbols-outlined">account_circle</span>
      </button>
      <button className="hidden sm:flex px-4 py-2 bg-primary-container text-on-primary-container rounded-lg hover:brightness-110 transition-colors duration-200 ease-in-out items-center gap-2 font-body-sm text-body-sm font-medium">
                      Yeni Kapsül
                  </button>
      </div>
      </header>
      {/* Main Content Canvas */}
      <main className="flex-1 md:ml-64 pt-24 px-4 md:px-margin pb-margin max-w-7xl mx-auto w-full">
      {/* Header & Filters */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-stack-lg mb-8">
      <div>
      <h2 className="font-h1 text-h1 text-on-surface mb-stack-xs">Panel</h2>
      <p className="font-body-md text-body-md text-slate-400">Arşivlenmiş anılarınıza genel bakış.</p>
      </div>
      <div className="flex items-center gap-stack-sm bg-surface-container-high p-1 rounded-lg border border-outline-variant">
      <button className="px-4 py-1.5 bg-primary-container/20 text-primary-fixed border border-primary-container/50 rounded-md font-label-caps text-label-caps transition-all">Tümü</button>
      <button className="px-4 py-1.5 text-slate-400 hover:text-on-surface hover:bg-surface-variant rounded-md font-label-caps text-label-caps transition-all">Kilitli</button>
      <button className="px-4 py-1.5 text-slate-400 hover:text-on-surface hover:bg-surface-variant rounded-md font-label-caps text-label-caps transition-all">Açık</button>
      </div>
      </div>
      {/* Bento Grid Layout for Capsules */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter">
      {/* Capsule Card 1: Locked, Priority */}
      <article className="bg-surface-container-high rounded-xl border border-outline-variant p-stack-lg flex flex-col relative overflow-hidden group hover:border-primary-container/50 transition-colors">
      <div className="absolute top-0 left-0 w-1 h-full bg-primary-container"></div>
      <div className="flex justify-between items-start mb-stack-lg">
      <div className="px-2.5 py-1 bg-surface-container rounded border border-outline-variant flex items-center gap-1.5">
      <span className="material-symbols-outlined text-[14px] text-error">lock</span>
      <span className="font-label-caps text-label-caps text-error">Kilitli</span>
      </div>
      <span className="material-symbols-outlined text-slate-500">more_horiz</span>
      </div>
      <h3 className="font-h3 text-h3 text-on-surface mb-stack-xs">Üniversite Mezuniyeti</h3>
      <p className="font-body-sm text-body-sm text-slate-400 mb-stack-lg line-clamp-2">2018 yılındaki mezuniyet töreninden fotoğraflar, videolar ve o güne ait kişisel notlar.</p>
      <div className="mt-auto">
      <div className="flex items-center gap-2 mb-stack-md">
      <span className="w-3 h-3 rounded-full bg-tertiary"></span>
      <span className="font-body-sm text-body-sm text-slate-300">Nostaljik</span>
      </div>
      <div className="pt-stack-sm border-t border-outline-variant flex justify-between items-center">
      <div className="flex flex-col">
      <span className="font-label-caps text-label-caps text-slate-500 mb-1">AÇILIŞ TARİHİ</span>
      <span className="font-body-md text-body-md text-on-surface font-medium">15 Haz 2028</span>
      </div>
      <div className="flex gap-1">
      <span className="px-2 py-1 bg-surface-container rounded text-[10px] font-semibold tracking-wider text-slate-400 uppercase">Foto</span>
      <span className="px-2 py-1 bg-surface-container rounded text-[10px] font-semibold tracking-wider text-slate-400 uppercase">Video</span>
      </div>
      </div>
      </div>
      </article>
      {/* Capsule Card 2: Open, Secondary */}
      <article className="bg-surface-container-low rounded-xl border border-outline-variant p-stack-lg flex flex-col group hover:border-primary-fixed/30 transition-colors">
      <div className="flex justify-between items-start mb-stack-lg">
      <div className="px-2.5 py-1 bg-surface-container rounded border border-outline-variant flex items-center gap-1.5">
      <span className="material-symbols-outlined text-[14px] text-primary">lock_open</span>
      <span className="font-label-caps text-label-caps text-primary">Açık</span>
      </div>
      <span className="material-symbols-outlined text-slate-500">more_horiz</span>
      </div>
      <h3 className="font-h3 text-h3 text-on-surface mb-stack-xs">2020 Kariyer Hedefleri</h3>
      <p className="font-body-sm text-body-sm text-slate-400 mb-stack-lg line-clamp-2">Pandemi döneminde yazılmış, 5 yıllık kariyer planları ve kişisel gelişim hedefleri arşivi.</p>
      <div className="mt-auto">
      <div className="flex items-center gap-2 mb-stack-md">
      <span className="w-3 h-3 rounded-full bg-secondary"></span>
      <span className="font-body-sm text-body-sm text-slate-300">Odaklanmış</span>
      </div>
      <div className="pt-stack-sm border-t border-outline-variant flex justify-between items-center">
      <div className="flex flex-col">
      <span className="font-label-caps text-label-caps text-slate-500 mb-1">AÇILIŞ TARİHİ</span>
      <span className="font-body-md text-body-md text-on-surface font-medium">01 Oca 2025</span>
      </div>
      <div className="flex gap-1">
      <span className="px-2 py-1 bg-surface-container rounded text-[10px] font-semibold tracking-wider text-slate-400 uppercase">Belge</span>
      </div>
      </div>
      </div>
      </article>
      {/* Capsule Card 3: Locked, Warning Date approaching */}
      <article className="bg-surface-container-high rounded-xl border border-outline-variant p-stack-lg flex flex-col relative overflow-hidden group hover:border-tertiary/50 transition-colors">
      <div className="absolute top-0 left-0 w-1 h-full bg-tertiary"></div>
      <div className="flex justify-between items-start mb-stack-lg">
      <div className="px-2.5 py-1 bg-surface-container rounded border border-outline-variant flex items-center gap-1.5">
      <span className="material-symbols-outlined text-[14px] text-tertiary">lock_clock</span>
      <span className="font-label-caps text-label-caps text-tertiary">Yaklaşıyor</span>
      </div>
      <span className="material-symbols-outlined text-slate-500">more_horiz</span>
      </div>
      <h3 className="font-h3 text-h3 text-on-surface mb-stack-xs">Avrupa Seyahati Günlüğü</h3>
      <p className="font-body-sm text-body-sm text-slate-400 mb-stack-lg line-clamp-2">2019 sırt çantalı Avrupa turu boyunca alınan ses kayıtları ve günlük sayfaları taramaları.</p>
      <div className="mt-auto">
      <div className="flex items-center gap-2 mb-stack-md">
      <span className="w-3 h-3 rounded-full bg-primary-container"></span>
      <span className="font-body-sm text-body-sm text-slate-300">Maceracı</span>
      </div>
      <div className="pt-stack-sm border-t border-outline-variant flex justify-between items-center">
      <div className="flex flex-col">
      <span className="font-label-caps text-label-caps text-slate-500 mb-1">AÇILIŞ TARİHİ</span>
      <span className="font-body-md text-body-md text-on-surface font-medium">10 Eyl 2024</span>
      </div>
      <div className="flex gap-1">
      <span className="px-2 py-1 bg-surface-container rounded text-[10px] font-semibold tracking-wider text-slate-400 uppercase">Ses</span>
      <span className="px-2 py-1 bg-surface-container rounded text-[10px] font-semibold tracking-wider text-slate-400 uppercase">Not</span>
      </div>
      </div>
      </div>
      </article>
      {/* Glassmorphism Highlight Card */}
      <article className="lg:col-span-2 bg-surface-container-highest/80 backdrop-blur-md rounded-xl border border-outline-variant p-stack-lg flex flex-col md:flex-row gap-stack-lg items-center relative overflow-hidden group">
      <div className="absolute -right-20 -top-20 w-64 h-64 bg-primary-container/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="flex-1 w-full">
      <div className="flex items-center gap-2 mb-stack-md">
      <span className="material-symbols-outlined text-primary">auto_awesome</span>
      <span className="font-label-caps text-label-caps text-primary tracking-widest">ÖZEL KAPSÜL</span>
      </div>
      <h3 className="font-h2 text-h2 text-on-surface mb-stack-xs">Çocuklara Mektuplar</h3>
      <p className="font-body-md text-body-md text-slate-400 mb-stack-lg max-w-xl">18 yaşına bastıklarında açılmak üzere her yıl yazılmış dijital mektuplar, doğum günü videoları ve sesli mesajlar arşivi. Katı güvenlik protokolü ile korunmaktadır.</p>
      <div className="flex items-center gap-4">
      <button className="px-6 py-2 bg-surface-container border border-outline-variant text-on-surface rounded-lg hover:bg-surface-variant transition-colors font-body-sm text-body-sm font-medium flex items-center gap-2">
      <span className="material-symbols-outlined text-[18px]">visibility</span>
                                  Önizleme
                              </button>
      <div className="flex flex-col">
      <span className="font-label-caps text-label-caps text-slate-500 mb-1">DURUM</span>
      <span className="font-body-sm text-body-sm text-on-surface font-medium flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-error"></span> Tam Kilitli</span>
      </div>
      </div>
      </div>
      <div className="w-full md:w-auto flex-shrink-0 bg-surface-container border border-outline-variant rounded-lg p-stack-md text-center min-w-[160px]">
      <span className="font-label-caps text-label-caps text-slate-400 block mb-2">AÇILIŞA KALAN SÜRE</span>
      <div className="text-4xl font-black font-h1 text-on-surface mb-1 tracking-tighter">4</div>
      <span className="font-body-sm text-body-sm text-slate-400 block">Yıl</span>
      </div>
      </article>
      {/* Capsule Card 5: Locked */}
      <article className="bg-surface-container-low rounded-xl border border-outline-variant p-stack-lg flex flex-col group hover:border-primary-fixed/30 transition-colors">
      <div className="flex justify-between items-start mb-stack-lg">
      <div className="px-2.5 py-1 bg-surface-container rounded border border-outline-variant flex items-center gap-1.5">
      <span className="material-symbols-outlined text-[14px] text-error">lock</span>
      <span className="font-label-caps text-label-caps text-error">Kilitli</span>
      </div>
      <span className="material-symbols-outlined text-slate-500">more_horiz</span>
      </div>
      <h3 className="font-h3 text-h3 text-on-surface mb-stack-xs">İlk Evimiz - Tadilat</h3>
      <p className="font-body-sm text-body-sm text-slate-400 mb-stack-lg line-clamp-2">2021 yılında alınan ilk evin tadilat süreci, öncesi/sonrası fotoğrafları ve harcama dökümleri.</p>
      <div className="mt-auto">
      <div className="flex items-center gap-2 mb-stack-md">
      <span className="w-3 h-3 rounded-full bg-secondary-fixed-dim"></span>
      <span className="font-body-sm text-body-sm text-slate-300">Huzurlu</span>
      </div>
      <div className="pt-stack-sm border-t border-outline-variant flex justify-between items-center">
      <div className="flex flex-col">
      <span className="font-label-caps text-label-caps text-slate-500 mb-1">AÇILIŞ TARİHİ</span>
      <span className="font-body-md text-body-md text-on-surface font-medium">20 Mar 2031</span>
      </div>
      <div className="flex gap-1">
      <span className="px-2 py-1 bg-surface-container rounded text-[10px] font-semibold tracking-wider text-slate-400 uppercase">Foto</span>
      <span className="px-2 py-1 bg-surface-container rounded text-[10px] font-semibold tracking-wider text-slate-400 uppercase">Belge</span>
      </div>
      </div>
      </div>
      </article>
      </div>
      </main>
    </>
  );
}
