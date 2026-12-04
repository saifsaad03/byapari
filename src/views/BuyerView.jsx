import React, { useState } from 'react';
import {
  Gavel,
  Clock,
  Truck,
  QrCode,
  MapPin,
  Filter,
  Award,
  SlidersHorizontal,
  Save,
  Wallet,
  PauseCircle,
  PlayCircle,
  Send,
  PackageCheck,
  Check,
  ShieldAlert,
} from 'lucide-react';
import {
  useBepari,
  CROP_CATALOG,
  AI_GRADES,
  BUYER_COMPANIES,
  ZONES_LIST,
} from '../context/BepariContext';
import QrCodeSvg from '../components/QrCodeSvg';
import { formatBDT, formatTimer, toBengaliNumber } from '../utils/formatters';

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

const CROP_FILTERS = [
  { key: 'all', label: 'সব ফসল' },
  { key: 'rice', label: 'ধান' },
  { key: 'potato', label: 'আলু' },
  { key: 'mustard', label: 'সরিষা' },
  { key: 'veggie', label: 'সবজি' },
];

export default function BuyerView() {
  const {
    currentUser,
    auctionLots,
    placeBid,
    qrTags,
    buyerPrices,
    updateBuyerPrice,
    buyerSettings,
    updateBuyerQuota,
    sendFundsToBooth,
    updateBuyerShippingMode,
    toggleBuyerAllowedZone,
    toggleBuyerBuyingPaused,
    buyingLedger,
  } = useBepari();

  const [activeBuyerName, setActiveBuyerName] = useState(
    currentUser?.buyerCompany || BUYER_COMPANIES[0]
  );
  const [cropFilter, setCropFilter] = useState('all');
  const [qrFilter, setQrFilter] = useState('সবগুলো');

  // Business Controls State
  const settings = buyerSettings[activeBuyerName] || {
    quotaLimit: 200,
    purchasedQty: 0,
    boothFunds: 150000,
    shippingMode: 'shared',
    allowedZones: ['বগুড়া সদর'],
    buyingPaused: false,
  };
  const [quotaInput, setQuotaInput] = useState(settings.quotaLimit);
  const [fundAmountInput, setFundAmountInput] = useState(50000);

  // Product-wise Price Editor State
  const [editCropKey, setEditCropKey] = useState(CROP_CATALOG[0].key);
  const editCropObj = CROP_CATALOG.find((c) => c.key === editCropKey) || CROP_CATALOG[0];
  const [editVariety, setEditVariety] = useState(CROP_CATALOG[0].varieties[0]);
  const currentSavedGrades =
    buyerPrices?.[activeBuyerName]?.[editCropKey]?.[editVariety] || {};
  const [draftGrades, setDraftGrades] = useState({
    'Grade A+': currentSavedGrades['Grade A+'] || 1550,
    'Grade A': currentSavedGrades['Grade A'] || 1450,
    'Grade B': currentSavedGrades['Grade B'] || 1320,
  });

  const syncForBuyer = (nextBuyer, cKey = editCropKey, variety = editVariety) => {
    const nextSettings = buyerSettings[nextBuyer];
    if (nextSettings) setQuotaInput(nextSettings.quotaLimit);
    const saved = buyerPrices?.[nextBuyer]?.[cKey]?.[variety] || {};
    setDraftGrades({
      'Grade A+': saved['Grade A+'] || 1550,
      'Grade A': saved['Grade A'] || 1450,
      'Grade B': saved['Grade B'] || 1320,
    });
  };

  const handleSaveBuyerPrices = (e) => {
    e.preventDefault();
    updateBuyerPrice(activeBuyerName, editCropKey, editVariety, {
      'Grade A+': Number(draftGrades['Grade A+']),
      'Grade A': Number(draftGrades['Grade A']),
      'Grade B': Number(draftGrades['Grade B']),
    });
  };

  const myPurchases = buyingLedger.filter((b) => b.buyerName === activeBuyerName);
  const remainingQuota = Math.max(0, settings.quotaLimit - settings.purchasedQty);
  const quotaPct = Math.min(100, Math.round((settings.purchasedQty / (settings.quotaLimit || 1)) * 100));

  const filteredLots =
    cropFilter === 'all'
      ? auctionLots
      : auctionLots.filter((lot) => lot.cropKey === cropFilter);

  const filteredQrTags =
    qrFilter === 'সবগুলো'
      ? qrTags
      : qrTags.filter((tag) => tag.buyerName.includes(qrFilter));

  return (
    <div className="space-y-6 pb-8">
      {/* Buyer Identity & Emergency Pause Strip */}
      <header className="theme-card rounded-2xl border theme-border p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-bold theme-text-muted">কোম্পানি অ্যাকাউন্ট:</span>
          <select
            value={activeBuyerName}
            onChange={(e) => {
              const next = e.target.value;
              setActiveBuyerName(next);
              syncForBuyer(next);
            }}
            className="rounded-xl border-2 border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2 text-sm font-extrabold focus:outline-none cursor-pointer"
          >
            {BUYER_COMPANIES.map((c) => (
              <option key={c} value={c} className="text-slate-900">
                {c}
              </option>
            ))}
          </select>

          <span
            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold ${
              settings.buyingPaused
                ? 'bg-rose-500/15 text-rose-600 border border-rose-500/30'
                : 'bg-emerald-500/15 text-emerald-600 border border-emerald-500/30'
            }`}
          >
            {settings.buyingPaused ? 'ক্রয় স্থগিত (STOPPED)' : 'বুথ ক্রয় সক্রিয় (ACTIVE)'}
          </span>
        </div>

        <button
          type="button"
          onClick={() => toggleBuyerBuyingPaused(activeBuyerName)}
          className={`px-4 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition cursor-pointer shadow-sm ${
            settings.buyingPaused
              ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
              : 'bg-rose-600 hover:bg-rose-700 text-white'
          }`}
        >
          {settings.buyingPaused ? (
            <>
              <PlayCircle className="w-4 h-4" />
              পণ্য কেনা পুনরায় চালু করুন
            </>
          ) : (
            <>
              <PauseCircle className="w-4 h-4" />
              বুথ থেকে পণ্য কেনা থামান (STOP)
            </>
          )}
        </button>
      </header>

      {/* Joined KPI Strip */}
      <div className="theme-card rounded-2xl border theme-border grid grid-cols-3 divide-x theme-border">
        <div className="p-3.5 sm:p-5">
          <p className="text-xs sm:text-sm theme-text-muted font-medium">বুথে পাঠানো তহবিল (Escrow)</p>
          <p className="text-xl sm:text-3xl font-extrabold text-emerald-600 tabular-nums mt-1">
            {formatBDT(settings.boothFunds)}
          </p>
        </div>
        <div className="p-3.5 sm:p-5">
          <p className="text-xs sm:text-sm theme-text-muted font-medium">কেনা হয়েছে / মোট কোটা</p>
          <p className="text-xl sm:text-3xl font-extrabold text-amber-600 tabular-nums mt-1">
            {toBengaliNumber(settings.purchasedQty)} / {toBengaliNumber(settings.quotaLimit)}
          </p>
        </div>
        <div className="p-3.5 sm:p-5">
          <p className="text-xs sm:text-sm theme-text-muted font-medium">শিপিং পছন্দ</p>
          <p className="text-lg sm:text-2xl font-extrabold text-teal-600 mt-1">
            {settings.shippingMode === 'shared' ? 'শেয়ার্ড শিপিং' : 'নিজস্ব শিপিং'}
          </p>
        </div>
      </div>

      {/* Buyer Operations Control Center: Quota, Booth Funds, Shipping Mode, Allowed Zones */}
      <section className="theme-card rounded-3xl border theme-border p-5 sm:p-7">
        <SectionTitle
          icon={SlidersHorizontal}
          tone="teal"
          title="কোটা, বুথ তহবিল, শিপিং ও জোন কন্ট্রোল প্যানেল"
          sub="বুথ প্রতিনিধি আপনার নির্ধারিত কোটা, তহবিল এবং অনুমোদিত জোনের বাইরে কোনো পণ্য কিনতে পারবেন না।"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* 1. Buying Quota Limit */}
          <div className="theme-subtle rounded-2xl border theme-border p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold">১. কতটুকু কিনতে পারবেন (ক্রয় কোটা)</h3>
              <span className="text-xs font-bold text-emerald-600 tabular-nums">
                বাকি: {toBengaliNumber(remainingQuota)} মণ/ক্রেট
              </span>
            </div>
            <div className="w-full h-2.5 bg-slate-500/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-600 rounded-full transition-all"
                style={{ width: `${quotaPct}%` }}
              />
            </div>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min={10}
                max={5000}
                value={quotaInput}
                onChange={(e) => setQuotaInput(e.target.value)}
                className="flex-1 min-h-11 rounded-xl border theme-border theme-card px-3 text-sm font-extrabold tabular-nums"
              />
              <button
                type="button"
                onClick={() => updateBuyerQuota(activeBuyerName, quotaInput)}
                className="min-h-11 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold cursor-pointer"
              >
                কোটা সেভ
              </button>
            </div>
          </div>

          {/* 2. Send Buying Funds to Booth Agent */}
          <div className="theme-subtle rounded-2xl border theme-border p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold">২. বুথ এজেন্টকে কেনার জন্য টাকা পাঠান</h3>
              <Wallet className="w-4 h-4 text-amber-500" />
            </div>
            <p className="text-xs theme-text-muted">
              বর্তমান বুথ তহবিল: <strong className="tabular-nums">{formatBDT(settings.boothFunds)}</strong>
            </p>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min={5000}
                step={5000}
                value={fundAmountInput}
                onChange={(e) => setFundAmountInput(e.target.value)}
                className="flex-1 min-h-11 rounded-xl border theme-border theme-card px-3 text-sm font-extrabold tabular-nums"
              />
              <button
                type="button"
                onClick={() => sendFundsToBooth(activeBuyerName, fundAmountInput)}
                className="min-h-11 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 text-xs sm:text-sm font-extrabold flex items-center gap-1.5 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                টাকা পাঠান
              </button>
            </div>
          </div>

          {/* 3. Shipping Preference (Own vs Shared) */}
          <div className="theme-subtle rounded-2xl border theme-border p-4 space-y-3">
            <h3 className="text-sm font-extrabold">৩. শিপিং ধরন আপডেট করুন</h3>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => updateBuyerShippingMode(activeBuyerName, 'shared')}
                className={`p-3 rounded-xl border-2 text-left transition cursor-pointer ${
                  settings.shippingMode === 'shared'
                    ? 'border-emerald-500 bg-emerald-500/10'
                    : 'theme-card theme-border'
                }`}
              >
                <div className="flex items-center justify-between">
                  <Truck className="w-4 h-4 text-emerald-600" />
                  {settings.shippingMode === 'shared' && <Check className="w-4 h-4 text-emerald-600" />}
                </div>
                <p className="text-xs sm:text-sm font-extrabold mt-1.5">শেয়ার্ড শিপিং</p>
                <p className="text-[11px] theme-text-muted">৩৫% পর্যন্ত পরিবহন সাশ্রয়</p>
              </button>

              <button
                type="button"
                onClick={() => updateBuyerShippingMode(activeBuyerName, 'own')}
                className={`p-3 rounded-xl border-2 text-left transition cursor-pointer ${
                  settings.shippingMode === 'own'
                    ? 'border-amber-500 bg-amber-500/10'
                    : 'theme-card theme-border'
                }`}
              >
                <div className="flex items-center justify-between">
                  <Truck className="w-4 h-4 text-amber-600" />
                  {settings.shippingMode === 'own' && <Check className="w-4 h-4 text-amber-600" />}
                </div>
                <p className="text-xs sm:text-sm font-extrabold mt-1.5">নিজস্ব শিপিং</p>
                <p className="text-[11px] theme-text-muted">একক ডেডিকেটেড ট্রাক</p>
              </button>
            </div>
          </div>

          {/* 4. Allowed Sourcing Zones */}
          <div className="theme-subtle rounded-2xl border theme-border p-4 space-y-3">
            <h3 className="text-sm font-extrabold">৪. কোন কোন জোনের পণ্য কিনবেন (জোন নির্বাচন)</h3>
            <div className="flex flex-wrap gap-2">
              {ZONES_LIST.map((zone) => {
                const active = settings.allowedZones.includes(zone);
                return (
                  <button
                    key={zone}
                    type="button"
                    onClick={() => toggleBuyerAllowedZone(activeBuyerName, zone)}
                    className={`min-h-10 px-3 py-1.5 rounded-xl text-xs font-bold border-2 flex items-center gap-1.5 transition cursor-pointer ${
                      active
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'theme-card theme-border theme-text-muted'
                    }`}
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    {zone}
                    {active && <Check className="w-3.5 h-3.5" />}
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] theme-text-muted">
              নির্বাচিত জোনের বাইরের বুথ প্রতিনিধি আপনার নামে পণ্য কিনতে পারবেন না।
            </p>
          </div>
        </div>
      </section>

      {/* Live Tracking of Booth Purchases made in Buyer's Name */}
      <section className="theme-card rounded-3xl border theme-border p-5 sm:p-7">
        <SectionTitle
          icon={PackageCheck}
          tone="amber"
          title="বিজনেস লাইভ ট্র্যাকিং — বুথ থেকে আপনার নামে কেনা পণ্য"
          sub="বুথ প্রতিনিধিরা আপনার নামে যে পণ্যগুলো কিনছেন তা এখানে রিয়েল-টাইমে দেখতে ও যাচাই করতে পারবেন।"
        />

        {settings.buyingPaused && (
          <div className="mb-4 p-3.5 rounded-2xl bg-rose-500/15 border border-rose-500/30 text-rose-600 flex items-center gap-2.5 text-xs sm:text-sm font-bold">
            <ShieldAlert className="w-5 h-5 shrink-0" />
            আপনার অ্যাকাউন্ট থেকে বুথ পর্যায়ে নতুন পণ্য কেনা বর্তমানে স্থগিত (STOP) করা আছে।
          </div>
        )}

        {myPurchases.length === 0 ? (
          <div className="theme-subtle rounded-2xl border-2 border-dashed theme-border p-8 text-center text-sm theme-text-muted">
            এখনও আপনার নামে কোনো পণ্য কেনা হয়নি। বুথ প্রতিনিধি পণ্য কিনলে এখানে লাইভ দেখা যাবে।
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {myPurchases.map((item) => (
              <div
                key={item.id}
                className="theme-subtle rounded-2xl border theme-border p-4 flex flex-col justify-between gap-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-emerald-700 text-white text-[11px] font-bold tabular-nums">
                        {item.id}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-teal-500/15 text-teal-600 text-[11px] font-bold">
                        {item.aiGrade}
                      </span>
                      <span className="text-[11px] theme-text-muted">{item.timestamp}</span>
                    </div>
                    <h3 className="font-extrabold text-base mt-1.5">
                      {item.cropName} ({item.variety}) — {toBengaliNumber(item.quantity)} {item.unit}
                    </h3>
                    <p className="text-xs theme-text-muted mt-0.5">
                      কৃষক: {item.farmerName} • বুথ: {item.boothCode} ({item.zone})
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-extrabold text-emerald-600 tabular-nums">
                      {formatBDT(item.totalAmount)}
                    </p>
                    <p className="text-[11px] theme-text-muted tabular-nums">
                      {formatBDT(item.unitPrice)}/{item.unit}
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t theme-border flex items-center justify-between text-xs">
                  <span className="font-semibold theme-text-muted">
                    শিপিং: {item.shippingMode === 'shared' ? 'শেয়ার্ড' : 'নিজস্ব'}
                  </span>
                  <span
                    className={`font-bold ${
                      item.truckAssigned ? 'text-emerald-600' : 'text-amber-600'
                    }`}
                  >
                    {item.truckAssigned
                      ? `ট্রাক: ${item.truckAssigned}`
                      : 'হেড রেপ ট্রাক অ্যাসাইনের অপেক্ষায়'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Product-Wise Procurement Price Upload */}
      <section className="theme-card rounded-3xl border theme-border p-5 sm:p-7">
        <SectionTitle
          icon={Save}
          tone="emerald"
          title="পণ্য, জাত ও গ্রেড অনুযায়ী ক্রয়মূল্য আপলোড করুন"
          sub="এখানে আপডেট করা দাম সাথে সাথে বুথ প্রতিনিধির ক্রয় স্ক্রিনে কার্যকর হবে।"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <form
            onSubmit={handleSaveBuyerPrices}
            className="lg:col-span-6 theme-subtle rounded-2xl border theme-border p-4 space-y-4"
          >
            <div>
              <label className="block text-xs font-bold mb-1.5">১. ফসল (Category) নির্বাচন:</label>
              <div className="grid grid-cols-4 gap-2">
                {CROP_CATALOG.map((c) => (
                  <button
                    key={c.key}
                    type="button"
                    onClick={() => {
                      setEditCropKey(c.key);
                      const firstVar = c.varieties[0];
                      setEditVariety(firstVar);
                      syncForBuyer(activeBuyerName, c.key, firstVar);
                    }}
                    className={`py-2 px-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                      editCropKey === c.key
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'theme-card theme-border hover:border-emerald-400'
                    }`}
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1.5">
                ২. {editCropObj.name}-এর জাত (Variety) নির্বাচন:
              </label>
              <div className="flex flex-wrap gap-2">
                {editCropObj.varieties.map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => {
                      setEditVariety(v);
                      syncForBuyer(activeBuyerName, editCropKey, v);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                      editVariety === v
                        ? 'bg-amber-500 text-emerald-950 border-amber-500'
                        : 'theme-card theme-border hover:border-amber-400'
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold mb-2">
                ৩. গ্রেড অনুযায়ী ক্রয়মূল্য (৳ / {editCropObj.unit}):
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                {AI_GRADES.map((g) => (
                  <div key={g.id} className="theme-card rounded-xl border theme-border p-2.5">
                    <span className="text-[11px] font-extrabold text-teal-600 block mb-1">
                      {g.id}
                    </span>
                    <input
                      type="number"
                      min={100}
                      step={10}
                      required
                      value={draftGrades[g.id] ?? ''}
                      onChange={(e) =>
                        setDraftGrades((prev) => ({
                          ...prev,
                          [g.id]: e.target.value,
                        }))
                      }
                      className="w-full rounded-lg border theme-border theme-subtle px-2 py-1.5 text-sm font-extrabold tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-xl bg-[#059669] hover:bg-[#047857] text-white font-bold text-sm shadow flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <Save className="w-4 h-4 text-amber-300" />
              ক্রয়মূল্য সেভ ও আপডেট করুন
            </button>
          </form>

          <div className="lg:col-span-6 theme-subtle rounded-2xl border theme-border p-4 flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-bold mb-3">
                বর্তমান রেট কার্ড: {activeBuyerName} ({editCropObj.name})
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead>
                    <tr className="border-b theme-border theme-text-muted">
                      <th className="py-2 pr-2 font-bold">জাত (Variety)</th>
                      <th className="py-2 px-2 font-bold text-right">Grade A+</th>
                      <th className="py-2 px-2 font-bold text-right">Grade A</th>
                      <th className="py-2 pl-2 font-bold text-right">Grade B</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y theme-border">
                    {editCropObj.varieties.map((v) => {
                      const rowPrices = buyerPrices?.[activeBuyerName]?.[editCropKey]?.[v] || {};
                      const isRowActive = v === editVariety;
                      return (
                        <tr
                          key={v}
                          onClick={() => {
                            setEditVariety(v);
                            syncForBuyer(activeBuyerName, editCropKey, v);
                          }}
                          className={`cursor-pointer transition ${
                            isRowActive ? 'bg-emerald-500/10 font-bold' : 'hover:bg-black/5'
                          }`}
                        >
                          <td className="py-2.5 pr-2">{v}</td>
                          <td className="py-2.5 px-2 text-right tabular-nums text-emerald-600 font-bold">
                            {formatBDT(rowPrices['Grade A+'])}
                          </td>
                          <td className="py-2.5 px-2 text-right tabular-nums">
                            {formatBDT(rowPrices['Grade A'])}
                          </td>
                          <td className="py-2.5 pl-2 text-right tabular-nums theme-text-muted">
                            {formatBDT(rowPrices['Grade B'])}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
            <p className="text-[11px] theme-text-muted mt-3">
              টিপস: যেকোনো জাতের সারিতে ক্লিক করে সরাসরি তার গ্রেডভিত্তিক দাম এডিট করতে পারেন।
            </p>
          </div>
        </div>
      </section>

      {/* B2B Live Bidding Board + QR Tracker */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 theme-card rounded-3xl border theme-border p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <Gavel className="w-5 h-5 text-amber-500" />
              <h2 className="text-lg font-extrabold">B2B লাইভ অকশন বিডিং</h2>
            </div>

            <div className="flex flex-wrap gap-1 theme-subtle p-1 rounded-xl border theme-border">
              {CROP_FILTERS.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setCropFilter(f.key)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                    cropFilter === f.key ? 'bg-emerald-600 text-white' : 'theme-text-muted'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filteredLots.map((lot) => (
              <div
                key={lot.id}
                className="theme-subtle rounded-2xl border theme-border p-4 flex flex-wrap items-center justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-extrabold px-2 py-0.5 rounded bg-emerald-800 text-white tabular-nums">
                      {lot.id}
                    </span>
                    <span className="text-xs font-bold text-teal-600 flex items-center gap-1">
                      <Award className="w-3.5 h-3.5" />
                      {lot.aiGrade}
                    </span>
                    <span className="text-xs font-bold text-rose-500 flex items-center gap-1 tabular-nums">
                      <Clock className="w-3.5 h-3.5" />
                      {formatTimer(lot.timeLeftSeconds)}
                    </span>
                  </div>
                  <h3 className="font-bold text-sm mt-1">{lot.crop}</h3>
                  <p className="text-xs theme-text-muted">
                    {toBengaliNumber(lot.weightSacks)} {lot.weightUnit} • {lot.boothCode}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-lg font-extrabold text-amber-500 tabular-nums">
                      {formatBDT(lot.currentBid)}
                    </p>
                    <p className="text-[10px] theme-text-muted">{lot.leadingBuyer}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => placeBid(lot.id, 20, activeBuyerName)}
                    className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer tabular-nums"
                  >
                    +৳২০
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="lg:col-span-5 theme-card rounded-3xl border theme-border p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2">
              <QrCode className="w-5 h-5 text-teal-600" />
              <h2 className="text-lg font-extrabold">QR ব্যাগ / ক্রেট ট্র্যাকার</h2>
            </div>
            <div className="flex items-center gap-1">
              <Filter className="w-3.5 h-3.5 theme-text-muted" />
              <select
                value={qrFilter}
                onChange={(e) => setQrFilter(e.target.value)}
                className="rounded-lg border theme-border theme-subtle px-2 py-1 text-xs font-bold"
              >
                <option value="সবগুলো">সবগুলো</option>
                <option value="প্রাণ">প্রাণ এগ্রো</option>
                <option value="আকিজ">আকিজ ফুড</option>
              </select>
            </div>
          </div>

          <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
            {filteredQrTags.map((tag) => (
              <div
                key={tag.qrId}
                className="rounded-2xl border theme-border theme-subtle p-3 flex items-center gap-3"
              >
                <QrCodeSvg seed={tag.qrId} color={tag.bagColorHex} size={56} />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-extrabold tabular-nums">
                    {tag.qrId} • {tag.bagColorName}
                  </p>
                  <p className="text-xs font-bold truncate">{tag.buyerName}</p>
                  <p className="text-[11px] theme-text-muted truncate">
                    {tag.crop} • {tag.route}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
