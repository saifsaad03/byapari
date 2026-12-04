import React, { useState } from 'react';
import {
  LayoutGrid,
  Sprout,
  Store,
  Headset,
  Building2,
  ShieldCheck,
  HelpCircle,
  X,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { useBepari } from '../context/BepariContext';
import { toBengaliNumber } from '../utils/formatters';

const NAV_ITEMS = [
  {
    id: 'blueprint',
    label: 'বিজনেস মডেল ও সিস্টেম ফ্লো',
    shortLabel: 'সিস্টেম',
    icon: LayoutGrid,
  },
  {
    id: 'farmer',
    label: 'কৃষক (Farmer App)',
    shortLabel: 'কৃষক',
    icon: Sprout,
  },
  {
    id: 'booth',
    label: 'বুথ প্রতিনিধি (Booth Rep)',
    shortLabel: 'বুথ রেপ',
    icon: Store,
  },
  {
    id: 'head',
    label: 'হেড রিপ্রেজেন্টেটিভ (Head Rep)',
    shortLabel: 'হেড রেপ',
    icon: Headset,
  },
  {
    id: 'buyer',
    label: 'বায়ার / কোম্পানি (B2B Buyer)',
    shortLabel: 'বায়ার',
    icon: Building2,
  },
];

export default function Navbar() {
  const { activeView, setActiveView, voiceNotes, auctionLots } = useBepari();
  const [showGuide, setShowGuide] = useState(false);
  const unresolvedNotes = voiceNotes.filter((v) => !v.resolved).length;

  return (
    <>
      <header className="sticky top-0 z-50 bg-[#064E3B]/95 backdrop-blur-md text-white shadow-lg border-b border-emerald-800/60">
        <div className="max-w-7xl mx-auto px-3 sm:px-6">
          <div className="flex items-center justify-between py-2.5 gap-3">
            {/* Brand Logo */}
            <div
              onClick={() => setActiveView('blueprint')}
              className="flex items-center gap-2.5 cursor-pointer group shrink-0"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-300 via-amber-400 to-amber-600 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                <span className="text-emerald-950 font-extrabold text-xl">ব্যা</span>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-lg sm:text-xl font-bold tracking-tight text-white leading-none">
                    ব্যাপারি <span className="text-amber-300 font-semibold text-xs sm:text-sm">(Bepari)</span>
                  </h1>
                  <span className="hidden md:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-800/90 text-emerald-100 border border-emerald-600/50">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                    {toBengaliNumber(auctionLots.length)} লট লাইভ
                  </span>
                </div>
                <p className="text-[11px] text-emerald-200/90 mt-0.5 hidden sm:block">
                  AI কৃষি মার্কেটপ্লেস ও শেয়ার্ড লজিস্টিকস
                </p>
              </div>
            </div>

            {/* Desktop 5-Role Switcher */}
            <nav className="hidden lg:flex items-center gap-1.5">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveView(item.id)}
                    className={`relative flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs xl:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                      isActive
                        ? 'bg-amber-500 text-emerald-950 shadow-md shadow-amber-900/20'
                        : 'bg-emerald-900/60 text-emerald-100 hover:bg-emerald-800/90 hover:text-white border border-emerald-700/40'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-950' : 'text-amber-300'}`} />
                    <span>{item.label}</span>

                    {item.id === 'head' && unresolvedNotes > 0 && (
                      <span
                        className={`ml-0.5 px-1.5 py-0.2 rounded-full text-[10px] font-bold tabular-nums ${
                          isActive ? 'bg-emerald-950 text-amber-300' : 'bg-rose-500 text-white'
                        }`}
                      >
                        {toBengaliNumber(unresolvedNotes)}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Quick Demo Guide Button */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setShowGuide(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-800/80 hover:bg-emerald-700 text-emerald-50 border border-emerald-600/50 text-xs font-bold transition cursor-pointer"
              >
                <HelpCircle className="w-4 h-4 text-amber-300" />
                <span className="hidden sm:inline">ডেমো গাইড</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#064E3B]/95 backdrop-blur-md border-t border-emerald-800 px-1.5 py-1.5 flex items-center justify-around shadow-2xl">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`relative flex flex-col items-center justify-center py-1.5 px-2.5 rounded-xl text-[11px] font-bold transition-all cursor-pointer ${
                isActive ? 'bg-amber-500 text-emerald-950 shadow' : 'text-emerald-100'
              }`}
            >
              <Icon className={`w-4 h-4 mb-0.5 ${isActive ? 'text-emerald-950' : 'text-amber-300'}`} />
              <span>{item.shortLabel}</span>
              {item.id === 'head' && unresolvedNotes > 0 && (
                <span className="absolute -top-1 -right-0.5 px-1.5 rounded-full text-[9px] font-extrabold bg-rose-500 text-white tabular-nums">
                  {toBengaliNumber(unresolvedNotes)}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Guided Demo Modal */}
      {showGuide && (
        <div className="fixed inset-0 z-[70] bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 animate-fade-in">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-700" />
                <h3 className="text-lg font-bold text-slate-900">
                  ব্যাপারি (Bepari) — লাইভ ডেমো ফ্লো গাইড
                </h3>
              </div>
              <button
                onClick={() => setShowGuide(false)}
                className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-500 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-xs sm:text-sm text-slate-700">
              <div className="p-3 rounded-2xl bg-[#FAF8F5] border border-slate-200 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-slate-900">১. কৃষক → হেড রিপ্রেজেন্টেটিভ:</p>
                  <p>কৃষক ট্যাবে গিয়ে "ভয়েস মেসেজ পাঠান" চাপুন, সাথে সাথে হেড রেপ ট্যাবের ইনবক্সে সেটি দেখতে পাবেন।</p>
                </div>
              </div>
              <div className="p-3 rounded-2xl bg-[#FAF8F5] border border-slate-200 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-slate-900">২. বায়ার বিডিং → কৃষক প্রাইস আপডেট:</p>
                  <p>বায়ার ট্যাবে "+ ৳ ২০ বিড বাড়ান" চাপলে কৃষকের AI স্ক্যানারে সর্বোচ্চ বিড তাৎক্ষণিক আপডেট হবে।</p>
                </div>
              </div>
              <div className="p-3 rounded-2xl bg-[#FAF8F5] border border-slate-200 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-slate-900">৩. বুথ প্রতিনিধি (QR ও OTP):</p>
                  <p>বুথ ট্যাবে QR ট্যাগ জেনারেট করুন এবং ডেমো OTP (1234) দিয়ে কৃষকের MFS পেমেন্ট রিলিজ করুন।</p>
                </div>
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                onClick={() => {
                  setShowGuide(false);
                  setActiveView('farmer');
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm cursor-pointer"
              >
                কৃষক অ্যাপ দিয়ে শুরু করুন
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
