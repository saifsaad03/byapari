import React, { useState } from 'react';
import {
  Sprout,
  Store,
  Headset,
  Building2,
  LayoutGrid,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Sun,
  Moon,
} from 'lucide-react';
import { useBepari, BUYER_COMPANIES } from '../context/BepariContext';

const ROLE_CARDS = [
  {
    role: 'farmer',
    title: 'কৃষক (Farmer App)',
    subtitle: 'মোঃ আব্দুল করিম • বগুড়া সদর',
    desc: 'AI ফসল গ্রেডিং স্ক্যান, ১৬২৪৫ হটলাইন, ভয়েস মেসেজ ও সরাসরি MFS লেনদেন ট্র্যাকার।',
    icon: Sprout,
    accent: 'bg-emerald-600 text-white',
    border: 'hover:border-emerald-500',
  },
  {
    role: 'booth',
    title: 'বুথ প্রতিনিধি (Booth Rep)',
    subtitle: 'সাজ্জাদ হোসেন • বুথ BOG-04',
    desc: 'ফসল ও জাত নির্বাচন, ছবি আপলোডে AI গ্রেড, বিজনেস দরে পণ্য কেনা, QR ট্যাগ ও OTP পেআউট।',
    icon: Store,
    accent: 'bg-teal-600 text-white',
    border: 'hover:border-teal-500',
  },
  {
    role: 'head',
    title: 'হেড রিপ্রেজেন্টেটিভ (Head Rep)',
    subtitle: 'জোনাল হেড • বগুড়া ও জয়পুরহাট',
    desc: 'সকল বায়িং হিসাব (সর্টসহ), AI ও ম্যানুয়াল ট্রাক ম্যানেজমেন্ট, জোনাল ভয়েস ইনবক্স ও মেগা ইভেন্ট।',
    icon: Headset,
    accent: 'bg-amber-500 text-emerald-950',
    border: 'hover:border-amber-500',
  },
  {
    role: 'blueprint',
    title: 'সিস্টেম ও বিজনেস মডেল (Admin)',
    subtitle: 'ব্যাপারি ইকোসিস্টেম ব্লুপ্রিন্ট',
    desc: 'ইকোনমিক্স ক্যালকুলেটর, অ্যান্টি-ফ্রড স্তম্ভ ও লাইভ ক্রস-রোল অ্যাক্টিভিটি মনিটর।',
    icon: LayoutGrid,
    accent: 'bg-slate-800 text-white',
    border: 'hover:border-slate-500',
  },
];

const THEMES = [
  { id: 'harvest', label: 'সোনালি ফসল', icon: Sun },
  { id: 'dark', label: 'ডার্ক', icon: Moon },
  { id: 'teal', label: 'টিল', icon: Sparkles },
];

export default function LoginView() {
  const { loginAsRole, theme, setTheme } = useBepari();
  const [selectedCompany, setSelectedCompany] = useState(BUYER_COMPANIES[0]);

  return (
    <div className="min-h-screen theme-app flex flex-col justify-between p-4 sm:p-8">
      {/* Top Bar */}
      <div className="max-w-6xl w-full mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-300 via-amber-400 to-amber-600 flex items-center justify-center shadow-lg">
            <span className="text-emerald-950 font-extrabold text-xl">ব্যা</span>
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight leading-none">
              ব্যাপারি <span className="text-amber-500 text-sm font-bold">(Bepari)</span>
            </h1>
            <p className="text-xs theme-text-muted mt-0.5">
              AI কৃষি B2B মার্কেটপ্লেস ও শেয়ার্ড লজিস্টিকস
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 theme-card p-1 rounded-xl border theme-border">
          {THEMES.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTheme(t.id)}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition ${
                  theme === t.id
                    ? 'bg-amber-500 text-emerald-950 shadow-sm'
                    : 'theme-text-muted hover:opacity-80'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main 1-Click Login Grid */}
      <div className="max-w-6xl w-full mx-auto my-8 space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-600 border border-emerald-500/25 text-xs font-bold mb-3">
            <ShieldCheck className="w-4 h-4" />
            ১-ক্লিক রোল-ভিত্তিক লগইন (পাসওয়ার্ড ছাড়াই প্রবেশ করুন)
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold leading-tight">
            আপনার রোল নির্বাচন করে প্রবেশ করুন
          </h2>
          <p className="text-xs sm:text-sm theme-text-muted mt-2">
            যে রোলে লগইন করবেন, শুধুমাত্র সেই রোলের ড্যাশবোর্ড ও ফাংশনালিটি দেখতে পাবেন।
          </p>
        </div>

        {/* 4 Standard Role Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {ROLE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.role}
                type="button"
                onClick={() => loginAsRole(card.role)}
                className={`text-left theme-card rounded-3xl border-2 theme-border ${card.border} p-5 shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between group`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow ${card.accent}`}>
                      <Icon className="w-6 h-6" />
                    </span>
                    <span className="px-2.5 py-1 rounded-full theme-subtle border theme-border text-[11px] font-bold">
                      ১-ক্লিক লগইন
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold">{card.title}</h3>
                  <p className="text-xs font-bold text-emerald-600 mt-0.5">{card.subtitle}</p>
                  <p className="text-xs theme-text-muted mt-2.5 leading-relaxed">{card.desc}</p>
                </div>

                <div className="mt-5 pt-3 border-t theme-border flex items-center justify-between text-xs font-extrabold text-emerald-600 group-hover:translate-x-0.5 transition-transform">
                  <span>এই রোলে প্রবেশ করুন</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Dedicated B2B Buyer / Business Owner 1-Click Login Card */}
        <div className="theme-card rounded-3xl border-2 border-amber-500/40 p-5 sm:p-6 shadow-md flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex items-start gap-4">
            <span className="w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow">
              <Building2 className="w-7 h-7" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-lg sm:text-xl font-extrabold">
                  বায়ার / বিজনেস ওনার (B2B Buyer Account)
                </h3>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-500 text-emerald-950 text-[11px] font-extrabold">
                  কোম্পানি কন্ট্রোল প্যানেল
                </span>
              </div>
              <p className="text-xs sm:text-sm theme-text-muted mt-1 max-w-2xl">
                পণ্যভিত্তিক দাম আপলোড, ক্রয় কোটা নির্ধারণ, বুথ এজেন্টকে টাকা পাঠানো, নিজস্ব/শেয়ার্ড শিপিং সেট, জোন নির্বাচন, এবং বুথ থেকে পণ্য কেনা লাইভ ট্র্যাক ও স্থগিত (Stop) করুন।
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <select
              value={selectedCompany}
              onChange={(e) => setSelectedCompany(e.target.value)}
              className="rounded-xl border-2 theme-border theme-subtle px-3.5 py-2.5 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
            >
              {BUYER_COMPANIES.map((c) => (
                <option key={c} value={c} className="text-slate-900">
                  {c}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => loginAsRole('buyer', selectedCompany)}
              className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm shadow-md flex items-center justify-center gap-2 transition cursor-pointer"
            >
              ১-ক্লিকে বায়ার লগইন
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <footer className="text-center text-xs theme-text-muted">
        ব্যাপারি (Bepari) — স্বচ্ছ কৃষি সাপ্লাই চেইন প্ল্যাটফর্ম (বাংলাদেশ)
      </footer>
    </div>
  );
}
