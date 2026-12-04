import React from 'react';
import {
  LayoutGrid,
  Sprout,
  Store,
  Headset,
  Building2,
  ShieldCheck,
  Palette,
  Activity,
  LogOut,
  Sun,
  Moon,
  Sparkles,
  Truck,
  MessageSquare,
} from 'lucide-react';
import { useBepari } from '../context/BepariContext';
import { toBengaliNumber } from '../utils/formatters';

const ROLE_META = {
  blueprint: {
    label: 'বিজনেস মডেল ও সিস্টেম ফ্লো',
    desc: 'ইকোনমিক্স, ফিচার ম্যাট্রিক্স ও লাইভ লগ',
    icon: LayoutGrid,
  },
  farmer: {
    label: 'কৃষক (Farmer App)',
    desc: 'AI স্ক্যানার, ১৬২৪৫ ও লেনদেন ট্র্যাকার',
    icon: Sprout,
  },
  booth: {
    label: 'বুথ প্রতিনিধি (Booth Rep)',
    desc: 'পণ্য ক্রয়, QR ট্যাগ ও OTP পেআউট',
    icon: Store,
  },
  head: {
    label: 'হেড রিপ্রেজেন্টেটিভ (Head Rep)',
    desc: 'ট্রাক ম্যানেজমেন্ট, বায়িং হিসাব ও ভয়েস',
    icon: Headset,
  },
  buyer: {
    label: 'বায়ার / কোম্পানি (B2B Buyer)',
    desc: 'দাম, কোটা, তহবিল, শিপিং ও লাইভ ট্র্যাকিং',
    icon: Building2,
  },
};

const THEMES = [
  { id: 'harvest', label: 'সোনালি ফসল', icon: Sun },
  { id: 'dark', label: 'ডার্ক এগ্রি-টেক', icon: Moon },
  { id: 'teal', label: 'প্রিসিশন টিল', icon: Sparkles },
];

export default function AppShell({ children }) {
  const {
    currentUser,
    logout,
    headSubView,
    setHeadSubView,
    theme,
    setTheme,
    voiceNotes,
    buyingLedger,
    activityLog,
  } = useBepari();

  const role = currentUser?.role || 'blueprint';
  const meta = ROLE_META[role] || ROLE_META.blueprint;
  const RoleIcon = meta.icon;
  const unresolvedNotes = voiceNotes.filter((v) => !v.resolved).length;
  const pendingTrucks = buyingLedger.filter((b) => !b.truckAssigned).length;

  return (
    <div className="min-h-screen flex theme-app">
      {/* Desktop Left Sidebar */}
      <aside
        className="hidden lg:flex lg:flex-col w-72 xl:w-80 shrink-0 text-white sticky top-0 h-screen border-r border-white/10 shadow-2xl"
        style={{ backgroundColor: 'var(--bg-sidebar)' }}
      >
        {/* Brand */}
        <div className="p-5 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-300 via-amber-400 to-amber-600 flex items-center justify-center shadow-lg">
              <span className="text-emerald-950 font-extrabold text-xl">ব্যা</span>
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-white leading-none">
                ব্যাপারি <span className="text-amber-300 text-xs font-semibold">(Bepari)</span>
              </h1>
              <p className="text-[11px] text-emerald-200/80 mt-1">
                AI কৃষি B2B ও শেয়ার্ড লজিস্টিকস
              </p>
            </div>
          </div>

          <div className="mt-3.5 p-2.5 rounded-xl bg-white/10 border border-white/10">
            <p className="text-[10px] text-emerald-200/80 uppercase font-bold">লগইনকৃত অ্যাকাউন্ট</p>
            <p className="text-xs font-extrabold text-amber-300 truncate mt-0.5">
              {currentUser?.name}
            </p>
          </div>
        </div>

        {/* Role-Specific Sidebar Navigation */}
        <div className="flex-1 overflow-y-auto p-3.5 space-y-2 no-scrollbar">
          <p className="px-2.5 text-[10px] font-bold uppercase tracking-wider text-emerald-200/60">
            আপনার ড্যাশবোর্ড মেনু
          </p>

          {role === 'head' ? (
            <div className="space-y-1.5">
              <button
                type="button"
                onClick={() => setHeadSubView('trucks')}
                className={`w-full text-left flex items-start gap-3 p-3 rounded-2xl transition-all cursor-pointer ${
                  headSubView === 'trucks'
                    ? 'bg-amber-500 text-emerald-950 shadow-lg'
                    : 'text-emerald-50 hover:bg-white/10'
                }`}
              >
                <div
                  className={`p-2 rounded-xl shrink-0 ${
                    headSubView === 'trucks'
                      ? 'bg-emerald-950/15 text-emerald-950'
                      : 'bg-white/10 text-amber-300'
                  }`}
                >
                  <Truck className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <p className="text-sm font-bold truncate">ট্রাক ও বায়িং ম্যানেজমেন্ট</p>
                    {pendingTrucks > 0 && (
                      <span
                        className={`px-1.5 py-0.5 rounded-full text-[10px] font-extrabold tabular-nums ${
                          headSubView === 'trucks'
                            ? 'bg-emerald-950 text-amber-300'
                            : 'bg-amber-500 text-emerald-950'
                        }`}
                      >
                        {toBengaliNumber(pendingTrucks)}
                      </span>
                    )}
                  </div>
                  <p
                    className={`text-[11px] truncate mt-0.5 ${
                      headSubView === 'trucks'
                        ? 'text-emerald-950/80 font-medium'
                        : 'text-emerald-200/75'
                    }`}
                  >
                    সর্টকৃত ক্রয় হিসাব, AI ও ম্যানুয়াল ট্রাক
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setHeadSubView('voice_events')}
                className={`w-full text-left flex items-start gap-3 p-3 rounded-2xl transition-all cursor-pointer ${
                  headSubView === 'voice_events'
                    ? 'bg-amber-500 text-emerald-950 shadow-lg'
                    : 'text-emerald-50 hover:bg-white/10'
                }`}
              >
                <div
                  className={`p-2 rounded-xl shrink-0 ${
                    headSubView === 'voice_events'
                      ? 'bg-emerald-950/15 text-emerald-950'
                      : 'bg-white/10 text-amber-300'
                  }`}
                >
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <p className="text-sm font-bold truncate">জোনাল ভয়েস ও ইভেন্ট</p>
                    {unresolvedNotes > 0 && (
                      <span
                        className={`px-1.5 py-0.5 rounded-full text-[10px] font-extrabold tabular-nums ${
                          headSubView === 'voice_events'
                            ? 'bg-emerald-950 text-amber-300'
                            : 'bg-rose-500 text-white'
                        }`}
                      >
                        {toBengaliNumber(unresolvedNotes)}
                      </span>
                    )}
                  </div>
                  <p
                    className={`text-[11px] truncate mt-0.5 ${
                      headSubView === 'voice_events'
                        ? 'text-emerald-950/80 font-medium'
                        : 'text-emerald-200/75'
                    }`}
                  >
                    ভয়েস ইনবক্স, বুথ মনিটর ও মেগা ফেয়ার
                  </p>
                </div>
              </button>
            </div>
          ) : (
            <div className="w-full text-left flex items-start gap-3 p-3 rounded-2xl bg-amber-500 text-emerald-950 shadow-lg">
              <div className="p-2 rounded-xl shrink-0 bg-emerald-950/15 text-emerald-950">
                <RoleIcon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold truncate">{meta.label}</p>
                <p className="text-[11px] text-emerald-950/80 font-medium truncate mt-0.5">
                  {meta.desc}
                </p>
              </div>
            </div>
          )}

          {/* Live Activity Mini Feed */}
          <div className="pt-4 mt-4 border-t border-white/10">
            <div className="flex items-center gap-1.5 px-2 mb-2 text-[11px] font-bold text-amber-300">
              <Activity className="w-3.5 h-3.5" />
              লাইভ সিস্টেম অ্যাক্টিভিটি
            </div>
            <div className="space-y-2">
              {activityLog.slice(0, 3).map((act) => (
                <div
                  key={act.id}
                  className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-[11px] leading-snug"
                >
                  <div className="flex items-center justify-between text-amber-300 font-bold mb-0.5">
                    <span>{act.role}</span>
                    <span className="text-[10px] text-emerald-200/70 font-normal">{act.time}</span>
                  </div>
                  <p className="text-emerald-50/90">{act.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Theme Switcher + Logout in Sidebar Footer */}
        <div className="p-4 border-t border-white/10 bg-black/15 space-y-3">
          <div>
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-200 mb-2">
              <Palette className="w-3.5 h-3.5 text-amber-300" />
              থিম পরিবর্তন করুন
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {THEMES.map((t) => {
                const Icon = t.icon;
                const selected = theme === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTheme(t.id)}
                    className={`py-1.5 px-2 rounded-xl text-[10px] font-bold flex flex-col items-center gap-1 border transition cursor-pointer ${
                      selected
                        ? 'bg-amber-500 text-emerald-950 border-amber-400 shadow'
                        : 'bg-white/10 text-emerald-100 border-white/10 hover:bg-white/20'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span className="truncate w-full text-center">{t.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={logout}
            className="w-full py-2.5 px-3 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 border border-rose-400/30 text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            লগআউট / রোল পরিবর্তন
          </button>
        </div>
      </aside>

      {/* Main Content Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Command Header */}
        <header
          className="sticky top-0 z-40 backdrop-blur-md border-b theme-border px-3 sm:px-6 py-3"
          style={{ backgroundColor: 'var(--bg-topbar)' }}
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="lg:hidden w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shrink-0">
                <span className="text-emerald-950 font-extrabold text-lg">ব্যা</span>
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h2 className="text-base sm:text-lg font-extrabold truncate">{meta.label}</h2>
                  <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-600 border border-emerald-500/25">
                    <ShieldCheck className="w-3 h-3" />
                    {currentUser?.name}
                  </span>
                </div>
                <p className="text-[11px] theme-text-muted truncate">{meta.desc}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <div className="flex lg:hidden items-center gap-1 theme-subtle p-1 rounded-xl border theme-border">
                {THEMES.map((t) => {
                  const Icon = t.icon;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTheme(t.id)}
                      className={`p-1.5 rounded-lg cursor-pointer transition ${
                        theme === t.id
                          ? 'bg-amber-500 text-emerald-950 shadow-sm'
                          : 'theme-text-muted'
                      }`}
                      title={t.label}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={logout}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-sm transition cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">রোল পরিবর্তন (লগআউট)</span>
                <span className="sm:hidden">লগআউট</span>
              </button>
            </div>
          </div>
        </header>

        {/* Mobile Head Rep Sub-Tab Bar */}
        {role === 'head' && (
          <div className="lg:hidden px-3 pt-3">
            <div className="grid grid-cols-2 gap-2 theme-card p-1.5 rounded-2xl border theme-border">
              <button
                type="button"
                onClick={() => setHeadSubView('trucks')}
                className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
                  headSubView === 'trucks' ? 'bg-amber-500 text-emerald-950' : 'theme-text-muted'
                }`}
              >
                <Truck className="w-4 h-4" />
                ট্রাক ও বায়িং
              </button>
              <button
                type="button"
                onClick={() => setHeadSubView('voice_events')}
                className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
                  headSubView === 'voice_events'
                    ? 'bg-amber-500 text-emerald-950'
                    : 'theme-text-muted'
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                ভয়েস ও ইভেন্ট
              </button>
            </div>
          </div>
        )}

        <main
          key={`${role}-${headSubView}`}
          className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 pt-5 pb-12 animate-fade-in"
        >
          {children}
        </main>
      </div>
    </div>
  );
}
