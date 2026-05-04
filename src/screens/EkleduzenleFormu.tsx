// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Ekle/Düzenle Formu
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Add onClick/onChange handlers to interactive elements
// 4. Replace placeholder data with props/state

import { useState } from "react";

interface EkleduzenleFormuProps {}

export function EkleduzenleFormu(props: EkleduzenleFormuProps) {
  return (
    <>
      {/* Suppressed SideNavBar and TopNavBar because this is a Transactional/Task-Focused screen */}
      {/* Main Content Canvas (Focused Journey) */}
      <main className="flex-1 overflow-y-auto w-full flex flex-col items-center py-12 px-6">
      <div className="w-full max-w-3xl flex justify-between items-center mb-8">
      <h1 className="font-h1 text-h1 text-on-surface">Yeni Kapsül Oluştur</h1>
      <button className="text-on-surface-variant hover:text-on-surface transition-colors flex items-center justify-center p-2 rounded-full hover:bg-surface-container-highest">
      <span className="material-symbols-outlined" data-icon="close">close</span>
      </button>
      </div>
      <div className="w-full max-w-3xl bg-surface-container rounded-lg border border-outline-variant p-stack-lg shadow-sm">
      <form className="space-y-stack-lg">
      {/* Başlık Field */}
      <div>
      <label className="block font-label-caps text-label-caps text-on-surface-variant mb-stack-xs uppercase" htmlFor="title">Başlık</label>
      <input className="w-full bg-background border border-outline-variant rounded text-on-surface font-body-md px-4 py-3 focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-container/50 transition-all placeholder-on-surface-variant/50" id="title" name="title" placeholder="Kapsül için bir başlık girin" type="text" />
      <p className="mt-2 text-error font-body-sm hidden">Bu alan zorunludur.</p>
      </div>
      {/* Mesaj Field */}
      <div>
      <label className="block font-label-caps text-label-caps text-on-surface-variant mb-stack-xs uppercase" htmlFor="message">Mesaj</label>
      <textarea className="w-full bg-background border border-outline-variant rounded text-on-surface font-body-md px-4 py-3 focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-container/50 transition-all placeholder-on-surface-variant/50 resize-y" id="message" name="message" placeholder="Geleceğe mesajınızı buraya yazın..." rows={6}></textarea>
      </div>
      {/* İki Kolonlu Alan: Tarih ve Renk */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-lg">
      {/* Hedef Açılış Tarihi */}
      <div>
      <label className="block font-label-caps text-label-caps text-on-surface-variant mb-stack-xs uppercase" htmlFor="release_date">Hedef Açılış Tarihi</label>
      <div className="relative">
      <input className="w-full bg-background border border-error rounded text-on-surface font-body-md px-4 py-3 focus:outline-none focus:border-error focus:ring-2 focus:ring-error/50 transition-all [color-scheme:dark]" id="release_date" name="release_date" type="date" />
      <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
      <span className="material-symbols-outlined text-error" data-icon="error">error</span>
      </div>
      </div>
      <p className="mt-2 text-error font-body-sm">Geçerli bir gelecek tarih seçmelisiniz.</p>
      </div>
      {/* Ruh Hali Rengi */}
      <div>
      <label className="block font-label-caps text-label-caps text-on-surface-variant mb-stack-xs uppercase">Ruh Hali Rengi</label>
      <div className="flex items-center space-x-3 py-2">
      <button className="w-8 h-8 rounded-full bg-blue-500 ring-2 ring-offset-2 ring-offset-background ring-primary-container focus:outline-none transition-all" type="button"></button>
      <button className="w-8 h-8 rounded-full bg-purple-500 hover:scale-110 focus:outline-none transition-all" type="button"></button>
      <button className="w-8 h-8 rounded-full bg-emerald-500 hover:scale-110 focus:outline-none transition-all" type="button"></button>
      <button className="w-8 h-8 rounded-full bg-amber-500 hover:scale-110 focus:outline-none transition-all" type="button"></button>
      <button className="w-8 h-8 rounded-full bg-rose-500 hover:scale-110 focus:outline-none transition-all" type="button"></button>
      </div>
      </div>
      </div>
      {/* Etiketler */}
      <div>
      <label className="block font-label-caps text-label-caps text-on-surface-variant mb-stack-xs uppercase" htmlFor="tags">Etiketler</label>
      <input className="w-full bg-background border border-outline-variant rounded text-on-surface font-body-md px-4 py-3 focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-container/50 transition-all placeholder-on-surface-variant/50" id="tags" name="tags" placeholder="Örn: kişisel, hedefler, anılar (virgülle ayırın)" type="text" />
      <div className="flex flex-wrap gap-2 mt-3">
      <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-high text-on-surface font-body-sm border border-outline-variant">
                                  kişisel
                                  <button className="ml-2 text-on-surface-variant hover:text-on-surface" type="button"><span className="material-symbols-outlined text-[16px]" data-icon="close">close</span></button>
      </span>
      <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-high text-on-surface font-body-sm border border-outline-variant">
                                  2025
                                  <button className="ml-2 text-on-surface-variant hover:text-on-surface" type="button"><span className="material-symbols-outlined text-[16px]" data-icon="close">close</span></button>
      </span>
      </div>
      </div>
      {/* Aksiyon Butonları */}
      <div className="pt-stack-md mt-stack-md border-t border-outline-variant flex justify-end items-center space-x-4">
      <button className="px-6 py-2 rounded font-body-md font-medium text-inverse-surface border border-outline-variant hover:bg-surface-container-highest focus:outline-none focus:ring-2 focus:ring-primary-container transition-all" type="button">
                              İptal
                          </button>
      <button className="px-6 py-2 rounded font-body-md font-medium bg-primary-container text-white hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background focus:ring-primary-container transition-all flex items-center" type="submit">
      <span className="material-symbols-outlined mr-2 text-[20px]" data-icon="save">save</span>
                              Kaydet
                          </button>
      </div>
      </form>
      </div>
      </main>
    </>
  );
}
