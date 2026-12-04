import React, { useState, useMemo } from 'react';
import {
  Headset,
  Play,
  Pause,
  CheckCircle2,
  ShieldCheck,
  Users,
  Calendar,
  Plus,
  Sparkles,
  MapPin,
  PhoneCall,
  Truck,
  ArrowUpDown,
  Package,
  AlertTriangle,
  ArrowRightLeft,
} from 'lucide-react';
import { useBepari, BUYER_COMPANIES } from '../context/BepariContext';
import AudioWaveformSvg from '../components/AudioWaveformSvg';
import TruckLoadSvg from '../components/TruckLoadSvg';
import { formatBDT, toBengaliNumber } from '../utils/formatters';

function SectionTitle({ icon: Icon, title, sub, tone = 'emerald' }) {
  const tile = {
    emerald: 'bg-emerald-600 text-white',
    teal: 'bg-teal-600 text-white',
    amber: 'bg-amber-500 text-emerald-950',
  }[tone];
  return (
    <div className="mb-5">
      <div className="flex items-center gap-3">
        <span className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${tile}`}>
          <Icon className="w-5 h-5" aria-hidden="true" />
        </span>
        <h2 className="text-lg sm:text-xl font-extrabold leading-snug">{title}</h2>
      </div>
      {sub && <p className="text-sm theme-text-muted mt-2 leading-relaxed max-w-3xl">{sub}</p>}
      <div
        className="mt-4 h-[2px] opacity-25"
        style={{
          backgroundImage: 'repeating-linear-gradient(90deg,currentColor 0 7px,transparent 7px 14px)',
        }}
        aria-hidden="true"
      />
    </div>
  );
}

export default function HeadRepView() {
  const {
    headSubView,
    voiceNotes,
    resolveVoiceNote,
    boothsAndAgents,
    events,
    toggleEventStatus,
    createEvent,
    buyingLedger,
    assignTruckToPurchase,
    truckShare,
    bookSharedTruckSpace,
    preferredZone,
    switchSourcingZone,
    addToast,
  } = useBepari();

  // Buying Ledger Sort & Filter State
  const [sortBy, setSortBy] = useState('latest'); // latest | company | product | quantity | amount
  const [companyFilter, setCompanyFilter] = useState('সবগুলো');

  // Voice & Events State
  const [playingId, setPlayingId] = useState(null);
  const [voiceFilter, setVoiceFilter] = useState('all');
  const [showNewEventForm, setShowNewEventForm] = useState(false);
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventType, setNewEventType] = useState('মাইক্রো ইভেন্ট (তাৎক্ষণিক অকশন ও ট্রাক)');
  const [newEventSponsor, setNewEventSponsor] = useState('প্রাণ এগ্রো লিমিটেড');

  const unresolvedCount = voiceNotes.filter((v) => !v.resolved).length;
  const resolvedCount = voiceNotes.filter((v) => v.resolved).length;

  // Company-wise Aggregated Summary
  const companySummary = useMemo(() => {
    const map = {};
    buyingLedger.forEach((item) => {
      if (!map[item.buyerName]) {
        map[item.buyerName] = { buyerName: item.buyerName, totalQty: 0, totalAmount: 0, count: 0 };
      }
      map[item.buyerName].totalQty += item.quantity;
      map[item.buyerName].totalAmount += item.totalAmount;
      map[item.buyerName].count += 1;
    });
    return Object.values(map).sort((a, b) => b.totalQty - a.totalQty);
  }, [buyingLedger]);

  // Sorted & Filtered Buying Ledger
  const sortedLedger = useMemo(() => {
    const list =
      companyFilter === 'সবগুলো'
        ? [...buyingLedger]
        : buyingLedger.filter((b) => b.buyerName === companyFilter);

    if (sortBy === 'company') {
      list.sort((a, b) => a.buyerName.localeCompare(b.buyerName));
    } else if (sortBy === 'product') {
      list.sort((a, b) => a.cropName.localeCompare(b.cropName));
    } else if (sortBy === 'quantity') {
      list.sort((a, b) => b.quantity - a.quantity);
    } else if (sortBy === 'amount') {
      list.sort((a, b) => b.totalAmount - a.totalAmount);
    }
    return list;
  }, [buyingLedger, companyFilter, sortBy]);

  const pendingTruckCount = buyingLedger.filter((b) => !b.truckAssigned).length;
  const totalBoughtQty = buyingLedger.reduce((acc, b) => acc + b.quantity, 0);

  const handlePlayToggle = (id) => {
    setPlayingId((prev) => (prev === id ? null : id));
  };

  const handleCreateEvent = (e) => {
    e.preventDefault();
    if (!newEventTitle.trim()) return;
    createEvent({
      title: newEventTitle.trim(),
      type: newEventType,
      sponsor: newEventSponsor,
      location: 'বগুড়া ও জয়পুরহাট জোন',
      date: 'আগামীকাল, সকাল ১০:০০',
      targetVolume: '১,২০০ বস্তা',
    });
    setNewEventTitle('');
    setShowNewEventForm(false);
  };

  const filteredVoiceNotes = voiceNotes.filter((vn) => {
    if (voiceFilter === 'pending') return !vn.resolved;
    if (voiceFilter === 'resolved') return vn.resolved;
    return true;
  });

  // =========================================================================
  // SUB-VIEW 1: TRUCK MANAGEMENT & BOOTH BUYING LEDGER (Default for Head Rep)
  // =========================================================================
  if (headSubView === 'trucks') {
    return (
      <div className="space-y-6 pb-8">
        {/* Joined KPI Strip */}
        <div className="theme-card rounded-2xl border theme-border grid grid-cols-3 divide-x theme-border">
          <div className="p-3.5 sm:p-5">
            <p className="text-xs sm:text-sm theme-text-muted font-medium">মোট ক্রয়কৃত পরিমাণ</p>
            <p className="text-xl sm:text-3xl font-extrabold text-emerald-600 tabular-nums mt-1">
              {toBengaliNumber(totalBoughtQty)}{' '}
              <span className="text-sm font-bold theme-text-muted">মণ/ক্রেট</span>
            </p>
          </div>
          <div className="p-3.5 sm:p-5">
            <p className="text-xs sm:text-sm theme-text-muted font-medium">ট্রাক অ্যাসাইন বাকি</p>
            <p className="text-xl sm:text-3xl font-extrabold text-amber-600 tabular-nums mt-1">
              {toBengaliNumber(pendingTruckCount)} টি
            </p>
          </div>
          <div className="p-3.5 sm:p-5">
            <p className="text-xs sm:text-sm theme-text-muted font-medium">সক্রিয় কোম্পানি</p>
            <p className="text-xl sm:text-3xl font-extrabold text-teal-600 tabular-nums mt-1">
              {toBengaliNumber(companySummary.length)} টি
            </p>
          </div>
        </div>

        {/* Company-Wise Buying Summary Cards */}
        <section className="theme-card rounded-3xl border theme-border p-5 sm:p-7">
          <SectionTitle
            icon={Package}
            tone="emerald"
            title="কোম্পানি অনুযায়ী বুথ ক্রয় সারসংক্ষেপ"
            sub="কোন কোম্পানির জন্য কতটুকু পণ্য কেনা হয়েছে তা দেখে ট্রাক লোডিং পরিকল্পনা করুন।"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {companySummary.map((comp) => (
              <div
                key={comp.buyerName}
                onClick={() =>
                  setCompanyFilter((prev) =>
                    prev === comp.buyerName ? 'সবগুলো' : comp.buyerName
                  )
                }
                className={`rounded-2xl border-2 p-4 cursor-pointer transition ${
                  companyFilter === comp.buyerName
                    ? 'border-emerald-500 bg-emerald-500/10'
                    : 'theme-subtle theme-border hover:border-emerald-400'
                }`}
              >
                <p className="text-xs font-extrabold truncate">{comp.buyerName}</p>
                <p className="text-2xl font-extrabold text-emerald-600 tabular-nums mt-1.5">
                  {toBengaliNumber(comp.totalQty)}{' '}
                  <span className="text-xs font-bold theme-text-muted">মণ/ক্রেট</span>
                </p>
                <div className="mt-2 pt-2 border-t theme-border flex items-center justify-between text-[11px] theme-text-muted tabular-nums">
                  <span>{toBengaliNumber(comp.count)} টি চালান</span>
                  <span className="font-bold">{formatBDT(comp.totalAmount)}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Sortable All-Booth Buying Ledger + Manual Truck Assignment */}
        <section className="theme-card rounded-3xl border theme-border p-5 sm:p-7">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 mb-5">
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold">
                বুথের সকল বায়িং হিসাব ও ম্যানুয়াল ট্রাক অ্যাসাইনমেন্ট
              </h2>
              <p className="text-xs sm:text-sm theme-text-muted mt-0.5">
                কোম্পানি, পণ্য বা পরিমাণ অনুযায়ী সর্ট করে প্রতিটি চালানের জন্য শেয়ার্ড বা নিজস্ব ট্রাক নির্ধারণ করুন।
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1.5 theme-subtle px-3 py-1.5 rounded-xl border theme-border">
                <ArrowUpDown className="w-3.5 h-3.5 text-emerald-600" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent text-xs font-bold focus:outline-none cursor-pointer"
                >
                  <option value="latest" className="text-slate-900">সর্ট: সর্বশেষ</option>
                  <option value="company" className="text-slate-900">সর্ট: কোম্পানি</option>
                  <option value="product" className="text-slate-900">সর্ট: পণ্য</option>
                  <option value="quantity" className="text-slate-900">সর্ট: পরিমাণ (বেশি→কম)</option>
                  <option value="amount" className="text-slate-900">সর্ট: মোট দাম (বেশি→কম)</option>
                </select>
              </div>

              <select
                value={companyFilter}
                onChange={(e) => setCompanyFilter(e.target.value)}
                className="theme-subtle px-3 py-1.5 rounded-xl border theme-border text-xs font-bold cursor-pointer"
              >
                <option value="সবগুলো" className="text-slate-900">সব কোম্পানি</option>
                {BUYER_COMPANIES.map((c) => (
                  <option key={c} value={c} className="text-slate-900">
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-3">
            {sortedLedger.map((item) => (
              <div
                key={item.id}
                className="theme-subtle rounded-2xl border theme-border p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-emerald-800 text-white text-xs font-extrabold tabular-nums">
                      {item.id}
                    </span>
                    <span className="font-extrabold text-sm sm:text-base">{item.buyerName}</span>
                    <span className="px-2 py-0.5 rounded-full bg-teal-500/15 text-teal-600 text-xs font-bold">
                      {item.aiGrade}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-600 text-xs font-bold">
                      {item.shippingMode === 'shared' ? 'বায়ার পছন্দ: শেয়ার্ড' : 'বায়ার পছন্দ: নিজস্ব'}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm font-bold">
                    পণ্য: {item.cropName} ({item.variety}) • পরিমাণ:{' '}
                    <span className="text-emerald-600 tabular-nums">
                      {toBengaliNumber(item.quantity)} {item.unit}
                    </span>{' '}
                    • মোট: <span className="tabular-nums">{formatBDT(item.totalAmount)}</span>
                  </p>
                  <p className="text-xs theme-text-muted">
                    কৃষক: {item.farmerName} • বুথ: {item.boothCode} ({item.zone}) • {item.timestamp}
                  </p>
                </div>

                {/* Head Rep Manual Truck Assignment Decision */}
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {item.truckAssigned ? (
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500/15 text-emerald-600 border border-emerald-500/30 text-xs font-extrabold">
                      <CheckCircle2 className="w-4 h-4" />
                      অ্যাসাইনড: {item.truckAssigned}
                    </span>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => assignTruckToPurchase(item.id, 'TRK-DHK-9042 (শেয়ার্ড)')}
                        className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer transition"
                      >
                        শেয়ার্ড ট্রাক দিন
                      </button>
                      <button
                        type="button"
                        onClick={() => assignTruckToPurchase(item.id, 'TRK-OWN-4410 (নিজস্ব)')}
                        className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 text-xs font-extrabold cursor-pointer transition"
                      >
                        নিজস্ব ট্রাক দিন
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* AI Truck Sharing Suggestions & Congestion Monitor */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className="lg:col-span-7 theme-card rounded-3xl border theme-border p-5 sm:p-6">
            <SectionTitle
              icon={Truck}
              tone="teal"
              title={`AI ট্রাক ম্যানেজমেন্ট পরামর্শ (${truckShare.truckId})`}
              sub={`করিডোর: ${truckShare.route} — খালি স্পেস পূরণ করে পরিবহন খরচ ৩৫% কমানোর AI প্রস্তাব।`}
            />

            <div className="theme-subtle rounded-2xl border theme-border p-4 mb-4">
              <TruckLoadSvg
                buyerA={truckShare.buyerA}
                buyerB={truckShare.buyerB}
                capacity={truckShare.capacity}
              />
            </div>

            {!truckShare.buyerB ? (
              <div className="rounded-2xl bg-amber-500/10 border-2 border-amber-500/40 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <Sparkles className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm">
                    <strong>AI পরামর্শ:</strong> এই ট্রাকে আরও ২০ বস্তার (২০%) জায়গা খালি আছে। প্রাণ এগ্রোর বগুড়া-ঢাকা চালানটি এতে যুক্ত করলে ৳ ৬,৫০০ সাশ্রয় হবে।
                  </p>
                </div>
                <button
                  type="button"
                  onClick={bookSharedTruckSpace}
                  className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 font-extrabold text-xs shrink-0 cursor-pointer"
                >
                  AI পরামর্শ প্রয়োগ করুন
                </button>
              </div>
            ) : (
              <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/30 p-4 flex items-center justify-between gap-3 text-xs sm:text-sm font-bold text-emerald-600">
                <span>১০০% পূর্ণ (Shared: ৮০% + ২০%) — ৳ ৬,৫০০ সাশ্রয় নিশ্চিত হয়েছে।</span>
                <CheckCircle2 className="w-5 h-5 shrink-0" />
              </div>
            )}
          </section>

          <section className="lg:col-span-5 theme-card rounded-3xl border theme-border p-5 sm:p-6">
            <SectionTitle
              icon={AlertTriangle}
              tone="amber"
              title="জোন কনজেশন ও রুট মনিটর"
              sub="ট্রাক জট এড়াতে কম ভিড়ের জোন থেকে ডিসপ্যাচ পরিচালনা করুন।"
            />

            <div className="space-y-3">
              <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-3.5">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-bold text-sm">বগুড়া সদর জোন</span>
                  <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-rose-600 text-white tabular-nums">
                    উচ্চ ভিড় — ৮৮%
                  </span>
                </div>
                <p className="text-xs theme-text-muted">অপেক্ষার সময়: ~৩.৫ ঘণ্টা (১৮টি ট্রাক)</p>
              </div>

              <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-3.5">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-bold text-sm">জয়পুরহাট জোন</span>
                  <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-emerald-600 text-white tabular-nums">
                    কম ভিড় — ৩২%
                  </span>
                </div>
                <p className="text-xs theme-text-muted mb-2.5">অপেক্ষার সময়: ~২৫ মিনিট</p>
                <button
                  type="button"
                  onClick={() => switchSourcingZone('জয়পুরহাট জোন')}
                  className="w-full py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <ArrowRightLeft className="w-3.5 h-3.5" />
                  {preferredZone === 'জয়পুরহাট জোন'
                    ? 'জয়পুরহাট জোন সক্রিয়'
                    : 'জয়পুরহাট জোনে ডাইভার্ট করুন'}
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
    );
  }

  // =========================================================================
  // SUB-VIEW 2: ZONAL VOICE INBOX, AGENT MONITOR & EVENTS (Sidebar Feature)
  // =========================================================================
  return (
    <div className="space-y-6 pb-8">
      {/* Zonal Performance KPI Strip */}
      <div className="theme-card rounded-2xl border theme-border grid grid-cols-2 lg:grid-cols-4 divide-x theme-border">
        <div className="p-4">
          <p className="text-xs theme-text-muted font-medium">সক্রিয় বুথ ও এজেন্ট</p>
          <p className="text-2xl font-extrabold text-emerald-600 tabular-nums mt-0.5">
            {toBengaliNumber(boothsAndAgents.length)} টি ইউনিট
          </p>
        </div>
        <div className="p-4">
          <p className="text-xs theme-text-muted font-medium">অমীমাংসিত ভয়েস নোট</p>
          <p className="text-2xl font-extrabold text-amber-500 tabular-nums mt-0.5">
            {toBengaliNumber(unresolvedCount)} টি
          </p>
        </div>
        <div className="p-4">
          <p className="text-xs theme-text-muted font-medium">ক্যাশ হ্যান্ডলিং কমপ্লায়েন্স</p>
          <p className="text-2xl font-extrabold text-teal-600 tabular-nums mt-0.5">১০০% (০ টাকা)</p>
        </div>
        <div className="p-4">
          <p className="text-xs theme-text-muted font-medium">চলমান ফেয়ার ও ইভেন্ট</p>
          <p className="text-2xl font-extrabold tabular-nums mt-0.5">
            {toBengaliNumber(events.filter((e) => e.active).length)} টি সক্রিয়
          </p>
        </div>
      </div>

      {/* Zonal Voice Inbox */}
      <section className="theme-card rounded-3xl border theme-border p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20 mb-1.5">
              <Headset className="w-3.5 h-3.5" />
              জোনাল ভয়েস-এস্কেলেশন ইনবক্স
            </span>
            <h2 className="text-xl font-bold">
              কৃষক ও বুথ প্রতিনিধির ভয়েস মেসেজ ({toBengaliNumber(unresolvedCount)} টি অমীমাংসিত)
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 theme-subtle p-1 rounded-xl border theme-border">
            {[
              { id: 'all', label: `সবগুলো (${toBengaliNumber(voiceNotes.length)})` },
              { id: 'pending', label: `অমীমাংসিত (${toBengaliNumber(unresolvedCount)})` },
              { id: 'resolved', label: `সমাধান (${toBengaliNumber(resolvedCount)})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setVoiceFilter(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                  voiceFilter === tab.id
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'theme-text-muted hover:opacity-80'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3.5">
          {filteredVoiceNotes.map((vn) => {
            const isPlaying = playingId === vn.id;
            return (
              <div
                key={vn.id}
                className={`rounded-2xl border p-4 transition-all ${
                  vn.resolved
                    ? 'theme-subtle theme-border opacity-75'
                    : 'theme-subtle border-amber-500/40 shadow-sm'
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-emerald-800 text-white tabular-nums">
                        {vn.id}
                      </span>
                      <h3 className="font-bold text-sm sm:text-base">{vn.senderName}</h3>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-600 bg-teal-500/10 px-2 py-0.5 rounded-full border border-teal-500/20">
                        <MapPin className="w-3 h-3" />
                        {vn.zone}
                      </span>
                      <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-600">
                        {vn.topic}
                      </span>
                      <span className="text-xs theme-text-muted">{vn.timestamp}</span>
                    </div>

                    <p className="text-xs sm:text-sm theme-card p-2.5 rounded-xl border theme-border">
                      "{vn.transcript}"
                    </p>
                  </div>

                  <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => handlePlayToggle(vn.id)}
                      className={`w-10 h-10 rounded-full flex items-center justify-center shadow transition cursor-pointer ${
                        isPlaying
                          ? 'bg-amber-500 text-emerald-950'
                          : 'bg-emerald-700 hover:bg-emerald-800 text-white'
                      }`}
                      aria-label={isPlaying ? 'বিরতি' : 'শুনুন'}
                    >
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                    </button>

                    <div className="flex flex-col">
                      <AudioWaveformSvg
                        bars={vn.bars}
                        playing={isPlaying}
                        resolved={vn.resolved}
                      />
                      <span className="text-[11px] theme-text-muted mt-0.5 tabular-nums text-right">
                        ০:{toBengaliNumber(vn.durationSec)} সেকেন্ড
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => addToast(`${vn.senderName}-কে কলব্যাক করা হচ্ছে...`, 'info')}
                      className="px-3 py-2 rounded-xl theme-card hover:border-emerald-500 border theme-border text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <PhoneCall className="w-3.5 h-3.5 text-emerald-600" />
                      কলব্যাক
                    </button>

                    {vn.resolved ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-500/15 text-emerald-600 text-xs font-bold">
                        <CheckCircle2 className="w-4 h-4" />
                        সমাধান হয়েছে
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => resolveVoiceNote(vn.id)}
                        className="px-3.5 py-2 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold shadow-sm flex items-center gap-1.5 transition cursor-pointer"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        সমাধান হয়েছে
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 theme-card rounded-3xl border theme-border p-5 sm:p-6 shadow-sm">
          <SectionTitle
            icon={Users}
            tone="teal"
            title="বুথ ও পিক-সিজন টেম্পোরারি এজেন্ট মনিটর"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {boothsAndAgents.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border theme-border theme-subtle p-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs font-extrabold px-2 py-0.5 rounded bg-emerald-700 text-white tabular-nums">
                      {item.id}
                    </span>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600">
                      {item.status}
                    </span>
                  </div>
                  <h3 className="font-bold text-sm">{item.name}</h3>
                  <p className="text-xs theme-text-muted mt-0.5">{item.repName}</p>
                  <p className="text-[11px] theme-text-muted mt-0.5">{item.type}</p>
                </div>

                <div className="mt-3 pt-3 border-t theme-border space-y-1.5">
                  <div className="flex justify-between text-xs tabular-nums">
                    <span className="theme-text-muted">ফিল্ড লিড সংগ্রহ:</span>
                    <span className="font-bold">{toBengaliNumber(item.fieldLeads)} টি</span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 w-full px-2.5 py-1 rounded-lg theme-card border border-emerald-500/25 text-[11px] font-bold text-emerald-600">
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                    {item.cashHandling}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="lg:col-span-5 theme-card rounded-3xl border theme-border p-5 sm:p-6 shadow-sm">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20 mb-1.5">
                <Calendar className="w-3.5 h-3.5" />
                ইভেন্ট ও স্পন্সরশিপ
              </span>
              <h2 className="text-xl font-bold">সিজনাল মেগা ফেয়ার ও মাইক্রো ইভেন্ট</h2>
            </div>

            <button
              type="button"
              onClick={() => setShowNewEventForm((v) => !v)}
              className="p-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white shadow-sm transition cursor-pointer"
              title="নতুন ইভেন্ট তৈরি করুন"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>

          {showNewEventForm && (
            <form
              onSubmit={handleCreateEvent}
              className="mb-4 p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-2.5"
            >
              <input
                type="text"
                required
                placeholder="ইভেন্টের নাম (যেমন: জয়পুরহাট আলু মেগা ফেয়ার)"
                value={newEventTitle}
                onChange={(e) => setNewEventTitle(e.target.value)}
                className="w-full rounded-xl border theme-border theme-card px-3 py-2 text-xs sm:text-sm font-medium"
              />
              <select
                value={newEventType}
                onChange={(e) => setNewEventType(e.target.value)}
                className="w-full rounded-xl border theme-border theme-card px-3 py-2 text-xs sm:text-sm font-medium"
              >
                <option value="সিজনাল মেগা বিডিং ফেয়ার (ধান, আলু, সরিষা)">
                  সিজনাল মেগা বিডিং ফেয়ার (ধান, আলু, সরিষা)
                </option>
                <option value="দৈনিক সবজি মাইক্রো ইভেন্ট (তাৎক্ষণিক অকশন ও ট্রাক)">
                  দৈনিক সবজি মাইক্রো ইভেন্ট (তাৎক্ষণিক অকশন ও ট্রাক)
                </option>
              </select>
              <input
                type="text"
                placeholder="স্পন্সর কোম্পানি"
                value={newEventSponsor}
                onChange={(e) => setNewEventSponsor(e.target.value)}
                className="w-full rounded-xl border theme-border theme-card px-3 py-2 text-xs sm:text-sm font-medium"
              />
              <button
                type="submit"
                className="w-full py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold text-xs sm:text-sm cursor-pointer"
              >
                ইভেন্ট চালু করুন
              </button>
            </form>
          )}

          <div className="space-y-3">
            {events.map((ev) => (
              <div
                key={ev.id}
                className={`rounded-2xl border p-4 transition ${
                  ev.active
                    ? 'theme-subtle theme-border'
                    : 'theme-subtle theme-border opacity-60'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-600">
                      <Sparkles className="w-3.5 h-3.5" />
                      {ev.type}
                    </div>
                    <h3 className="font-bold text-sm mt-1">{ev.title}</h3>
                    <p className="text-xs theme-text-muted mt-1">
                      স্পন্সর: <span className="font-semibold">{ev.sponsor}</span>
                    </p>
                    <p className="text-[11px] theme-text-muted mt-0.5 tabular-nums">
                      {ev.location} • {ev.date} • লক্ষ্য: {ev.targetVolume}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleEventStatus(ev.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 cursor-pointer transition ${
                      ev.active
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                        : 'bg-slate-500 text-white hover:bg-slate-600'
                    }`}
                  >
                    {ev.active ? 'সক্রিয়' : 'বন্ধ'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
