import React, { useState } from 'react';
import {
  Sprout,
  Store,
  Headset,
  Building2,
  ShieldCheck,
  Wallet,
  Mic,
  QrCode,
  TrendingUp,
  Truck,
  Calculator,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  BarChart3,
  Layers,
  Activity,
  Cpu,
} from 'lucide-react';
import { useBepari } from '../context/BepariContext';
import { formatBDT, toBengaliNumber } from '../utils/formatters';

const ANTI_FRAUD_PILLARS = [
  {
    num: '০১',
    title: 'বেতনভুক্ত প্রতিনিধি নীতি',
    desc: 'বুথ কর্মীরা নিজস্ব টাকায় পণ্য কিনতে বা মজুত করতে পারবেন না। পিক-সিজন এজেন্টরাও ০ টাকা ক্যাশ হ্যান্ডলিং নীতিতে শুধু ফিল্ড লিড সংগ্রহ করেন।',
    icon: ShieldCheck,
  },
  {
    num: '০২',
    title: 'সরাসরি কৃষকের MFS-এ পেমেন্ট',
    desc: 'বিক্রয়কেন্দ্রে কৃষকের উপস্থিতি ও OTP ভেরিফিকেশন ছাড়া Escrow টাকা রিলিজ হবে না। টাকা সরাসরি কৃষকের বিকাশ বা নগদ অ্যাকাউন্টে পৌঁছায়।',
    icon: Wallet,
  },
  {
    num: '০৩',
    title: 'সহজ UI + জোনাল ভয়েস নোট',
    desc: 'জটিল ভয়েস কমান্ড নয়—সহজ আইকন UI, ফিচার ফোন হটলাইন (১৬২৪৫) এবং এক চাপে এলাকার হেড রিপ্রেজেন্টেটিভের কাছে ভয়েস মেসেজ।',
    icon: Mic,
  },
  {
    num: '০৪',
    title: 'বায়ার-নির্দিষ্ট QR ব্যাগ/ক্রেট',
    desc: 'শেয়ার্ড ট্রাকে পণ্য আলাদা রাখতে ও সোর্স ট্রেস করতে প্রতিটি বায়ারের জন্য আলাদা কালার-কোডেড QR ট্যাগ (সবুজ ব্যাগ / নীল ক্রেট)।',
    icon: QrCode,
  },
];

const FEATURE_MATRIX = [
  {
    role: 'কৃষক (Farmer App)',
    targetView: 'farmer',
    icon: Sprout,
    color: 'text-emerald-500',
    badge: 'আইকন-প্রধান ও সহজ UI',
    features: [
      '১৬২৪৫ বাটন-ফোন হটলাইন সাপোর্ট',
      '২-সেকেন্ড AI ফসল গ্রেডিং ও আর্দ্রতা স্ক্যান',
      'প্রচলিত হাটের সাথে লাইভ বিড দাম তুলনা',
      'এক চাপে হেড রেপকে ভয়েস মেসেজ (Push-to-Talk)',
      '৪-ধাপের বিকাশ/নগদ Escrow পেমেন্ট ট্র্যাকার',
    ],
  },
  {
    role: 'বুথ প্রতিনিধি (Booth Rep)',
    targetView: 'booth',
    icon: Store,
    color: 'text-teal-500',
    badge: 'অফলাইন-ফার্স্ট ও কমপ্লায়েন্স',
    features: [
      'নিজস্ব অর্থে ক্রয়/মজুত নিষিদ্ধ কমপ্লায়েন্স বার',
      'নতুন লট এন্ট্রি ও B2B অকশন পাবলিশার',
      'বায়ার-নির্দিষ্ট কালার-কোডেড QR ব্যাগ/ক্রেট স্টুডিও',
      'থার্মাল প্রিন্টার QR স্টিকার প্রিভিউ মোডাল',
      'কৃষকের OTP (1234) যাচাইয়ে সরাসরি MFS রিলিজ',
    ],
  },
  {
    role: 'হেড রিপ্রেজেন্টেটিভ (Head Rep)',
    targetView: 'head',
    icon: Headset,
    color: 'text-amber-500',
    badge: 'জোনাল কমান্ড ও তদারকি',
    features: [
      'জোনাল ভয়েস ইনবক্স (ওয়েভফর্ম প্লেয়ার ও ফিল্টার)',
      'দ্রুত কলব্যাক ও "সমাধান হয়েছে" ওয়ার্কফ্লো',
      'স্থায়ী বুথ ও পিক-সিজন এজেন্ট (০ টাকা ক্যাশ) মনিটর',
      'সিজনাল মেগা বিডিং ফেয়ার কন্ট্রোল',
      'দৈনিক তাজা সবজি মাইক্রো-ইভেন্ট ক্রিয়েটর',
    ],
  },
  {
    role: 'বায়ার / কোম্পানি (B2B Buyer)',
    targetView: 'buyer',
    icon: Building2,
    color: 'text-blue-500',
    badge: 'বিডিং ও শেয়ার্ড লজিস্টিকস',
    features: [
      'লাইভ টাইমার ও ফসল ফিল্টারসহ B2B অকশন বোর্ড',
      '৮০% + ২০% AI ট্রাক শেয়ারিং (৳৬,৫০০ সাশ্রয়)',
      'বগুড়া → সিরাজগঞ্জ → ঢাকা → চট্টগ্রাম রুট সিঙ্ক',
      'জোন কনজেশন মনিটর (বগুড়া ৮৮% বনাম জয়পুরহাট ৩২%)',
      'ফিল্টারযোগ্য QR ব্যাগ/ক্রেট সোর্স ট্রেসিবিলিটি',
    ],
  },
];

const WEEKLY_DATA = [
  { day: 'শনি', sacks: 320 },
  { day: 'রবি', sacks: 410 },
  { day: 'সোম', sacks: 380 },
  { day: 'মঙ্গল', sacks: 520 },
  { day: 'বুধ', sacks: 490 },
  { day: 'বৃহঃ', sacks: 610 },
  { day: 'শুক্র', sacks: 680 },
];

export default function BlueprintView() {
  const { setActiveView, auctionLots, qrTags, voiceNotes, truckShare, activityLog } =
    useBepari();
  const [volumeSacks, setVolumeSacks] = useState(120);
  const [distanceKm, setDistanceKm] = useState(240);

  const avgPricePerSack = 1480;
  const gmv = volumeSacks * avgPricePerSack;
  const farmerExtraIncome = Math.round(gmv * 0.12);
  const standardTransport = Math.round(volumeSacks * (40 + distanceKm * 0.42));
  const buyerTransportSavings = Math.round(standardTransport * 0.35);

  const escrowFee = Math.round(gmv * 0.02);
  const logisticsQrFee = volumeSacks * 18;
  const sponsorshipShare = Math.round(volumeSacks * 7);
  const totalBepariRevenue = escrowFee + logisticsQrFee + sponsorshipShare;

  const maxSacks = Math.max(...WEEKLY_DATA.map((d) => d.sacks));

  return (
    <div className="space-y-7 pb-6">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#064E3B] via-[#065F46] to-[#0D9488] text-white p-6 sm:p-8 shadow-xl">
        <div className="absolute -right-16 -top-16 w-72 h-72 rounded-full bg-amber-400/15 blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/25 border border-white/20 text-amber-300 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            বাংলাদেশের প্রথম AI-অ্যাসিস্টেড B2B কৃষি মার্কেটপ্লেস ও শেয়ার্ড লজিস্টিকস
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
            ব্যাপারি — মধ্যস্বত্বভোগীমুক্ত স্বচ্ছ কৃষি বাজার, AI গ্রেডিং ও শেয়ার্ড ট্রাক লজিস্টিকস
          </h2>
          <p className="mt-2.5 text-emerald-100/90 text-xs sm:text-sm max-w-2xl leading-relaxed">
            বাম পাশের সাইডবার বা নিচের কার্ড থেকে যেকোনো রোল নির্বাচন করে লাইভ ফাংশনালিটি টেস্ট করুন—এক রোলে করা প্রতিটি অ্যাকশন সাথে সাথে অন্য সব রোলে আপডেট হয়।
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            <button
              onClick={() => setActiveView('farmer')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold text-xs sm:text-sm shadow-lg transition cursor-pointer"
            >
              <Sprout className="w-4 h-4" />
              কৃষক অ্যাপ
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setActiveView('booth')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/20 font-semibold text-xs sm:text-sm transition cursor-pointer"
            >
              <Store className="w-4 h-4 text-amber-300" />
              বুথ প্রতিনিধি
            </button>
            <button
              onClick={() => setActiveView('head')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/20 font-semibold text-xs sm:text-sm transition cursor-pointer"
            >
              <Headset className="w-4 h-4 text-amber-300" />
              হেড রেপ
            </button>
            <button
              onClick={() => setActiveView('buyer')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/20 font-semibold text-xs sm:text-sm transition cursor-pointer"
            >
              <Building2 className="w-4 h-4 text-amber-300" />
              বায়ার / কোম্পানি
            </button>
          </div>
        </div>

        {/* Live System Pulse Strip */}
        <div className="relative z-10 mt-6 pt-5 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-black/20 rounded-xl p-3 border border-white/10">
            <p className="text-[11px] text-emerald-200">সক্রিয় লাইভ অকশন</p>
            <p className="text-lg sm:text-xl font-bold tabular-nums text-amber-300 mt-0.5">
              {toBengaliNumber(auctionLots.length)} টি লট
            </p>
          </div>
          <div className="bg-black/20 rounded-xl p-3 border border-white/10">
            <p className="text-[11px] text-emerald-200">QR ট্যাগকৃত ব্যাগ/ক্রেট</p>
            <p className="text-lg sm:text-xl font-bold tabular-nums text-white mt-0.5">
              {toBengaliNumber(qrTags.length)} টি ব্যাচ
            </p>
          </div>
          <div className="bg-black/20 rounded-xl p-3 border border-white/10">
            <p className="text-[11px] text-emerald-200">জোনাল ভয়েস নোট</p>
            <p className="text-lg sm:text-xl font-bold tabular-nums text-white mt-0.5">
              {toBengaliNumber(voiceNotes.length)} টি মেসেজ
            </p>
          </div>
          <div className="bg-black/20 rounded-xl p-3 border border-white/10">
            <p className="text-[11px] text-emerald-200">ট্রাক লোড ক্ষমতা</p>
            <p className="text-lg sm:text-xl font-bold tabular-nums text-teal-300 mt-0.5">
              {truckShare.buyerB ? '১০০% পূর্ণ (শেয়ার্ড)' : '৮০% + ২০% খালি'}
            </p>
          </div>
        </div>
      </section>

      {/* Detailed Feature Matrix + Live Activity Feed */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <section className="xl:col-span-8 theme-card rounded-3xl border theme-border p-5 sm:p-6 shadow-sm">
          <div className="mb-5">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20 mb-1.5">
              <Cpu className="w-3.5 h-3.5" />
              সিস্টেম ফাংশনালিটি ম্যাট্রিক্স
            </span>
            <h3 className="text-xl font-bold">প্রতিটি রোলের বিস্তারিত কার্যকারিতা</h3>
            <p className="text-xs sm:text-sm theme-text-muted mt-0.5">
              ক্লিক করে সরাসরি যেকোনো রোলের সব ইন্টারেক্টিভ টুলস ব্যবহার করুন
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FEATURE_MATRIX.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.role}
                  className="theme-subtle rounded-2xl border theme-border p-4 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2">
                        <span className={`p-2 rounded-xl theme-card border theme-border ${item.color}`}>
                          <Icon className="w-4 h-4" />
                        </span>
                        <h4 className="font-bold text-sm">{item.role}</h4>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full theme-card border theme-border theme-text-muted">
                        {item.badge}
                      </span>
                    </div>
                    <ul className="space-y-1.5">
                      {item.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2 text-xs theme-text-muted">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveView(item.targetView)}
                    className="mt-4 w-full py-2 rounded-xl theme-card border theme-border hover:border-emerald-500 text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
                  >
                    এই রোল ওপেন করুন <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Live Cross-Role Activity Feed */}
        <section className="xl:col-span-4 theme-card rounded-3xl border theme-border p-5 sm:p-6 shadow-sm flex flex-col">
          <div className="mb-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20 mb-1.5">
              <Activity className="w-3.5 h-3.5" />
              রিয়েল-টাইম ইভেন্ট স্ট্রিম
            </span>
            <h3 className="text-lg font-bold">লাইভ সিস্টেম অ্যাক্টিভিটি</h3>
            <p className="text-xs theme-text-muted mt-0.5">
              সর্বশেষ ক্রস-রোল আপডেট ও লেনদেন
            </p>
          </div>

          <div className="flex-1 space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
            {activityLog.map((act) => (
              <div
                key={act.id}
                className="theme-subtle rounded-xl border theme-border p-3 text-xs"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="px-2 py-0.5 rounded-md bg-emerald-600 text-white font-bold text-[10px]">
                    {act.role}
                  </span>
                  <span className="text-[10px] theme-text-muted">{act.time}</span>
                </div>
                <p className="font-medium leading-snug">{act.text}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Interactive Impact & Revenue Simulator + Weekly Market Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-8 theme-card rounded-3xl border theme-border shadow-sm p-5 sm:p-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-600 bg-teal-500/10 px-2.5 py-1 rounded-full border border-teal-500/20 mb-1.5">
                <Calculator className="w-3.5 h-3.5" />
                ইকোনমিক ইঞ্জিন সিমুলেটর
              </div>
              <h3 className="text-xl font-bold">ইন্টারেক্টিভ লাভ ও সাশ্রয় ক্যালকুলেটর</h3>
            </div>
            <div className="theme-subtle px-4 py-2 rounded-2xl border theme-border">
              <p className="text-[11px] theme-text-muted">মোট লেনদেন মূল্য (GMV)</p>
              <p className="text-xl font-extrabold text-emerald-600 tabular-nums">{formatBDT(gmv)}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {[
              { label: 'ছোট লট (৫০ বস্তা)', sacks: 50, km: 120 },
              { label: 'মাঝারি (১২০ বস্তা)', sacks: 120, km: 240 },
              { label: 'মেগা ট্রাক (৪০০ বস্তা)', sacks: 400, km: 350 },
            ].map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setVolumeSacks(preset.sacks);
                  setDistanceKm(preset.km);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  volumeSacks === preset.sacks && distanceKm === preset.km
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'theme-subtle theme-border hover:border-emerald-500'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6 theme-subtle p-4 rounded-2xl border theme-border">
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs sm:text-sm font-bold">ফসলের পরিমাণ (বস্তা)</label>
                <span className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-xs font-bold tabular-nums">
                  {toBengaliNumber(volumeSacks)} বস্তা
                </span>
              </div>
              <input
                type="range"
                min={20}
                max={500}
                step={10}
                value={volumeSacks}
                onChange={(e) => setVolumeSacks(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer h-2 bg-slate-300 rounded-lg"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs sm:text-sm font-bold">গন্তব্য দূরত্ব (কিমি)</label>
                <span className="px-2.5 py-1 rounded-lg bg-amber-600 text-white text-xs font-bold tabular-nums">
                  {toBengaliNumber(distanceKm)} কিমি
                </span>
              </div>
              <input
                type="range"
                min={50}
                max={500}
                step={10}
                value={distanceKm}
                onChange={(e) => setDistanceKm(Number(e.target.value))}
                className="w-full accent-amber-600 cursor-pointer h-2 bg-slate-300 rounded-lg"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-2xl p-4 theme-subtle border theme-border">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold">কৃষকের অতিরিক্ত আয়</span>
                <TrendingUp className="w-4 h-4 text-emerald-500" />
              </div>
              <p className="text-2xl font-extrabold text-emerald-600 tabular-nums">
                +{formatBDT(farmerExtraIncome)}
              </p>
              <p className="text-[11px] theme-text-muted mt-1.5">
                মধ্যস্বত্বভোগী ছাড়াই ১২% বেশি দাম সরাসরি বিকাশ/নগদে।
              </p>
            </div>

            <div className="rounded-2xl p-4 theme-subtle border theme-border">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold">বায়ারের পরিবহন সাশ্রয়</span>
                <Truck className="w-4 h-4 text-teal-500" />
              </div>
              <p className="text-2xl font-extrabold text-teal-600 tabular-nums">
                {formatBDT(buyerTransportSavings)}
              </p>
              <p className="text-[11px] theme-text-muted mt-1.5">
                AI ট্রাক শেয়ারিংয়ে ৩৫% পরিবহন খরচ সাশ্রয়।
              </p>
            </div>

            <div className="rounded-2xl p-4 theme-subtle border theme-border">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold">ব্যাপারি প্ল্যাটফর্ম আয়</span>
                <Wallet className="w-4 h-4 text-amber-500" />
              </div>
              <p className="text-2xl font-extrabold text-amber-500 tabular-nums">
                {formatBDT(totalBepariRevenue)}
              </p>
              <p className="text-[11px] theme-text-muted mt-1.5 tabular-nums">
                ২% Escrow ({formatBDT(escrowFee)}) + QR ও ইভেন্ট ফি
              </p>
            </div>
          </div>
        </section>

        {/* 7-Day Live Market Volume Chart */}
        <section className="lg:col-span-4 theme-card rounded-3xl border theme-border shadow-sm p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20 mb-1.5">
              <BarChart3 className="w-3.5 h-3.5" />
              ৭ দিনের বাজার প্রবণতা
            </div>
            <h3 className="text-lg font-bold">সাপ্তাহিক লেনদেন ভলিউম</h3>
            <p className="text-xs theme-text-muted mt-0.5">বগুড়া ও জয়পুরহাট ক্লাস্টার (বস্তা)</p>
          </div>

          <div className="mt-6 flex items-end justify-between gap-2 h-44 pt-4 border-b theme-border">
            {WEEKLY_DATA.map((d) => {
              const heightPct = Math.round((d.sacks / maxSacks) * 100);
              return (
                <div
                  key={d.day}
                  className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group"
                >
                  <span className="text-[10px] font-bold theme-text-muted opacity-0 group-hover:opacity-100 transition tabular-nums">
                    {toBengaliNumber(d.sacks)}
                  </span>
                  <div
                    className="w-full max-w-[32px] rounded-t-lg bg-gradient-to-t from-emerald-700 to-emerald-400 group-hover:from-amber-600 group-hover:to-amber-400 transition-all"
                    style={{ height: `${heightPct}%` }}
                  />
                  <span className="text-[11px] font-bold pb-1">{d.day}</span>
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex items-center justify-between text-xs theme-subtle p-3 rounded-xl border theme-border">
            <span className="theme-text-muted font-medium">গড় মিনিকেট দর:</span>
            <span className="font-extrabold text-emerald-600 tabular-nums">
              ৳ ১,৪৫৮ → ৳ ১,৫০০ / মণ
            </span>
          </div>
        </section>
      </div>

      {/* 4 Anti-Fraud & Transparency Pillars */}
      <section>
        <div className="mb-4">
          <h3 className="text-xl font-bold">৪টি অ্যান্টি-ফ্রড ও স্বচ্ছতা স্তম্ভ</h3>
          <p className="text-sm theme-text-muted">
            সিন্ডিকেট, ওজনে কারচুপি এবং নগদ অর্থ আত্মসাৎ বন্ধে ব্যাপারি-র ৪ স্তরের সুরক্ষা ব্যবস্থা
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {ANTI_FRAUD_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.num}
                className="theme-card rounded-2xl p-5 border theme-border shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="p-2.5 rounded-xl theme-subtle border theme-border text-emerald-600">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="text-2xl font-extrabold opacity-20 tabular-nums">
                      {pillar.num}
                    </span>
                  </div>
                  <h4 className="font-bold text-base mb-2">{pillar.title}</h4>
                  <p className="text-xs sm:text-sm theme-text-muted leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t theme-border flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
                  <CheckCircle2 className="w-4 h-4" />
                  সিস্টেমে সক্রিয়
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
