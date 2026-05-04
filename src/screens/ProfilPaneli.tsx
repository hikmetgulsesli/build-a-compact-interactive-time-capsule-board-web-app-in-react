// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Profil Paneli
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Add onClick/onChange handlers to interactive elements
// 4. Replace placeholder data with props/state

import { useState } from "react";

interface ProfilPaneliProps {}

export function ProfilPaneli(props: ProfilPaneliProps) {
  return (
    <>
      {/* SideNavBar */}
      <nav className="fixed left-0 top-0 h-full w-64 border-r border-slate-800 flat no shadows flex flex-col py-6 bg-slate-900 z-50">
      <div className="px-6 mb-8">
      <div className="text-lg font-black text-blue-500 font-h2">Kapsül Vault</div>
      <div className="font-body-sm text-slate-400 mt-stack-xs">Güvenli Arşiv</div>
      </div>
      <div className="flex-1 px-4 space-y-stack-sm">
      <a className="flex items-center gap-stack-md px-4 py-3 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 transition-all active:scale-95 duration-150 font-inter text-sm font-medium" href="#">
      <span className="material-symbols-outlined" data-icon="dashboard">dashboard</span>
                      Panel
                  </a>
      <a className="flex items-center gap-stack-md px-4 py-3 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 transition-all active:scale-95 duration-150 font-inter text-sm font-medium" href="#">
      <span className="material-symbols-outlined" data-icon="timeline">timeline</span>
                      Zaman Çizelgesi
                  </a>
      <a className="flex items-center gap-stack-md px-4 py-3 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 transition-all active:scale-95 duration-150 font-inter text-sm font-medium" href="#">
      <span className="material-symbols-outlined" data-icon="archive">archive</span>
                      Arşiv
                  </a>
      <a className="flex items-center gap-stack-md px-4 py-3 rounded-lg bg-blue-600/10 text-blue-500 border-r-2 border-blue-500 hover:bg-slate-800/50 transition-all active:scale-95 duration-150 font-inter text-sm font-medium" href="#">
      <span className="material-symbols-outlined" data-icon="settings">settings</span>
                      Ayarlar
                  </a>
      </div>
      <div className="px-6 mt-auto">
      <button className="w-full bg-primary-container text-on-primary-container hover:brightness-110 py-3 rounded-lg font-body-sm font-medium transition-colors">
                      Kapsül Oluştur
                  </button>
      </div>
      </nav>
      {/* Main Content Area with Top Navbar */}
      <div className="flex-1 ml-64 relative min-h-screen">
      {/* TopNavBar */}
      <header className="fixed top-0 right-0 left-64 h-16 flex items-center justify-between px-6 z-40 bg-slate-900 border-b border-slate-800 flat no shadows transition-colors duration-200 ease-in-out">
      <div className="flex items-center gap-4">
      <div className="text-xl font-bold text-slate-50 dark:text-white font-h2">Zaman Kapsülü</div>
      <div className="relative hidden md:block ml-margin">
      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm" data-icon="search">search</span>
      <input className="bg-surface-container border border-outline-variant rounded-full pl-10 pr-4 py-1.5 text-body-sm text-on-surface focus:border-primary-container focus:ring-2 focus:ring-primary-container/50 outline-none w-64 transition-all placeholder:text-slate-500" placeholder="Search..." type="text" />
      </div>
      </div>
      <div className="flex items-center gap-stack-lg font-inter text-sm antialiased">
      <div className="flex gap-stack-md">
      <button className="text-slate-400 hover:text-slate-50 hover:bg-slate-800 p-2 rounded-full transition-colors flex items-center justify-center">
      <span className="material-symbols-outlined" data-icon="notifications">notifications</span>
      </button>
      <button className="text-slate-400 hover:text-slate-50 hover:bg-slate-800 p-2 rounded-full transition-colors flex items-center justify-center relative">
      <span className="material-symbols-outlined text-blue-500" data-icon="account_circle">account_circle</span>
      <div className="absolute -top-1 -right-1 w-3 h-3 bg-error rounded-full border-2 border-slate-900"></div>
      </button>
      </div>
      <button className="bg-primary-container text-white px-4 py-2 rounded-lg font-medium hover:brightness-110 transition-colors">
                          Yeni Kapsül
                      </button>
      </div>
      </header>
      {/* Canvas / Dashboard Content (Blurred behind modal) */}
      <main className="pt-24 px-8 pb-12 w-full max-w-[1400px] mx-auto filter blur-sm pointer-events-none opacity-50">
      <div className="mb-8">
      <h1 className="font-h1 text-on-surface">Hesap Ayarları</h1>
      <p className="font-body-md text-slate-400 mt-2">Kişisel bilgilerinizi ve güvenlik tercihlerinizi yönetin.</p>
      </div>
      {/* Fake Content for background context */}
      <div className="grid grid-cols-12 gap-gutter">
      <div className="col-span-8 bg-surface-container border border-outline-variant rounded-xl p-stack-lg h-96 flex items-center justify-center">
      <span className="text-slate-500 font-body-sm">Main Content Canvas</span>
      </div>
      <div className="col-span-4 bg-surface-container border border-outline-variant rounded-xl p-stack-lg h-96 flex items-center justify-center">
      <span className="text-slate-500 font-body-sm">Sidebar Widget</span>
      </div>
      </div>
      </main>
      {/* Profile Modal / Sliding Panel (Right Side) */}
      {/* Background Overlay */}
      <div className="fixed inset-0 bg-background/80 z-50 backdrop-blur-sm transition-opacity"></div>
      {/* Panel */}
      <aside className="fixed right-0 top-0 h-full w-[400px] bg-surface border-l border-outline-variant z-50 shadow-[-10px_0_30px_rgba(0,0,0,0.5)] transform translate-x-0 transition-transform duration-300 ease-in-out flex flex-col">
      {/* Panel Header */}
      <div className="flex items-center justify-between p-stack-lg border-b border-outline-variant">
      <h2 className="font-h2 text-on-surface">Profil</h2>
      <button className="text-slate-400 hover:text-on-surface transition-colors p-1 rounded-full hover:bg-surface-variant flex items-center justify-center">
      <span className="material-symbols-outlined" data-icon="close">close</span>
      </button>
      </div>
      {/* Panel Content Scrollable Area */}
      <div className="flex-1 overflow-y-auto p-stack-lg space-y-stack-lg">
      {/* User Identity Section */}
      <div className="flex flex-col items-center justify-center pb-stack-lg border-b border-outline-variant">
      <div className="relative mb-stack-md">
      <img alt="Kullanıcı Profil Fotoğrafı" className="w-24 h-24 rounded-full border-2 border-outline-variant object-cover" data-alt="A hyper-realistic portrait of a modern professional in a minimalist setting. The lighting is moody and cinematic, characterized by deep shadows and stark white highlights, perfectly aligning with a sleek dark-mode corporate SaaS aesthetic. The subject exudes quiet confidence, standing against a completely dark background that emphasizes focus and security." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBz6wuCaywXJB9eA1AG5woqYdCGLjJeH1-7we2IfU39hTJ2vQqYFAMlZxwfo_BACZvz3M32PloFuoSJjMc_QiouKAZmk7gYMMIydI9qaiFtPwa-BdJiqUDVB6wA5TrLidlSAAN-i4IoOygsGNEMXcvhUuIqTG7gyPnVM5sPFqwuol0y2bnb9OpVrE9uerunNk2JPxYwqiL5l7YUmpJ4zKfEmwoRp4BYiRTe55g1z4UdzYREq4-4ZUtZZaJkEuFgFWw4s6tGM7f5thk" />
      <button className="absolute bottom-0 right-0 bg-surface-variant text-on-surface p-1.5 rounded-full border border-outline-variant hover:border-primary-container hover:text-primary-container transition-colors shadow-sm">
      <span className="material-symbols-outlined text-[16px]" data-icon="edit">edit</span>
      </button>
      </div>
      <h3 className="font-h3 text-on-surface mb-1">Alex Mercer</h3>
      <p className="font-body-sm text-slate-400">alex.mercer@vault.io</p>
      <div className="mt-stack-md bg-emerald-900/30 border border-emerald-800 rounded-full px-3 py-1 flex items-center gap-2">
      <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
      <span className="font-label-caps text-emerald-400 tracking-wider">PRO PLAN AKTİF</span>
      </div>
      </div>
      {/* Account Details Forms/Bento Layout */}
      <div className="space-y-stack-md">
      <h4 className="font-label-caps text-slate-500 uppercase">Hesap Bilgileri</h4>
      <div className="space-y-stack-sm">
      {/* Input Group 1 */}
      <div>
      <label className="block font-body-sm text-slate-400 mb-1 pl-1">Kullanıcı Adı</label>
      <div className="relative">
      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-[18px]" data-icon="person">person</span>
      <input className="w-full bg-background border border-outline-variant rounded-lg pl-10 pr-4 py-2.5 text-body-md text-on-surface focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 outline-none transition-all opacity-80 cursor-default" readOnly={true} type="text" value="Alex Mercer" />
      </div>
      </div>
      {/* Input Group 2 */}
      <div>
      <label className="block font-body-sm text-slate-400 mb-1 pl-1">E-posta Adresi</label>
      <div className="relative">
      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-[18px]" data-icon="mail">mail</span>
      <input className="w-full bg-background border border-outline-variant rounded-lg pl-10 pr-4 py-2.5 text-body-md text-on-surface focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 outline-none transition-all opacity-80 cursor-default" readOnly={true} type="email" value="alex.mercer@vault.io" />
      </div>
      </div>
      </div>
      </div>
      {/* Subscription Status Card */}
      <div className="bg-surface-container-high border border-outline-variant rounded-xl p-stack-md">
      <div className="flex items-start justify-between mb-stack-sm">
      <div className="flex items-center gap-2">
      <span className="material-symbols-outlined text-primary-container" data-icon="workspace_premium" data-weight="fill">workspace_premium</span>
      <h4 className="font-h3 text-on-surface text-base">Vault Premium</h4>
      </div>
      <span className="font-body-sm text-slate-400">Yıllık Plan</span>
      </div>
      <p className="font-body-sm text-slate-400 mb-stack-md">10TB Güvenli Arşiv Alanı • 12 Kasım 2024'te yenilenecek.</p>
      <div className="w-full bg-surface-container-lowest rounded-full h-1.5 mb-2">
      <div className="bg-primary-container h-1.5 rounded-full" style={{width: "45%"}}></div>
      </div>
      <div className="flex justify-between text-xs text-slate-500 font-body-sm">
      <span>4.5 TB Kullanılan</span>
      <span>10 TB Toplam</span>
      </div>
      <button className="mt-stack-md w-full border border-outline-variant text-on-surface hover:bg-surface-variant hover:border-primary-container py-2 rounded-lg font-body-sm font-medium transition-colors flex items-center justify-center gap-2">
                              Planı Yönet
                          </button>
      </div>
      {/* Security Links */}
      <div className="space-y-1">
      <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-surface-variant transition-colors group border border-transparent hover:border-outline-variant">
      <div className="flex items-center gap-3">
      <span className="material-symbols-outlined text-slate-400 group-hover:text-primary-container transition-colors" data-icon="lock">lock</span>
      <span className="font-body-md text-on-surface">Şifre Değiştir</span>
      </div>
      <span className="material-symbols-outlined text-slate-500" data-icon="chevron_right">chevron_right</span>
      </button>
      <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-surface-variant transition-colors group border border-transparent hover:border-outline-variant">
      <div className="flex items-center gap-3">
      <span className="material-symbols-outlined text-slate-400 group-hover:text-primary-container transition-colors" data-icon="security">security</span>
      <span className="font-body-md text-on-surface">İki Adımlı Doğrulama</span>
      </div>
      <span className="material-symbols-outlined text-slate-500" data-icon="chevron_right">chevron_right</span>
      </button>
      </div>
      </div>
      {/* Panel Footer Actions */}
      <div className="p-stack-lg border-t border-outline-variant bg-surface">
      <button className="w-full bg-error-container/20 border border-error-container text-error hover:bg-error-container hover:text-on-error-container py-3 rounded-lg font-body-md font-medium transition-colors flex items-center justify-center gap-2">
      <span className="material-symbols-outlined text-[20px]" data-icon="logout">logout</span>
                          Çıkış Yap
                      </button>
      </div>
      </aside>
      </div>
    </>
  );
}
