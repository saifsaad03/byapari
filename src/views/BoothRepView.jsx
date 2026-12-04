import React, { useState, useRef } from 'react';
import {
  WifiOff,
  Lock,
  PlusCircle,
  QrCode,
  CheckCircle2,
  KeyRound,
  Sparkles,
  Tag,
  MapPin,
  Wallet,
  Printer,
  X,
  Building2,
  Award,
  ShoppingBag,
  Upload,
  Camera,
  Check,
} from 'lucide-react';
import {
  useBepari,
  CROP_CATALOG,
  AI_GRADES,
  BUYER_COMPANIES,
} from '../context/BepariContext';
import QrCodeSvg from '../components/QrCodeSvg';
import { formatBDT, toBengaliNumber } from '../utils/formatters';

const BUYER_ALLOCATIONS = [
  {
    id: 'BYR-01',
    buyerName: 'প্রাণ এগ্রো লিমিটেড',
    bagColorName: 'সবুজ ব্যাগ',
    bagColorHex: '#059669',
    bagType: 'ব্যাগ',
    defaultQty: 20,
    route: 'বগুড়া সদর → ঢাকা (গাজীপুর হাব)',
  },
  {
    id: 'BYR-02',
    buyerName: 'আকিজ ফুড অ্যান্ড বেভারেজ',
    bagColorName: 'নীল ক্রেট',
    bagColorHex: '#2563EB',
    bagType: 'ক্রেট',
    defaultQty: 80,
    route: 'বগুড়া সদর → চট্টগ্রাম বন্দর হাব',
  },
  {
    id: 'BYR-03',
    buyerName: 'বসুন্ধরা ফুড',
    bagColorName: 'সোনালি বস্তা',
    bagColorHex: '#D97706',
    bagType: 'বস্তা',
    defaultQty: 35,
    route: 'জয়পুরহাট → নারায়ণগঞ্জ মিল',
  },
];

/* ------------------------------------------------------------------ */
/* Presentation-only helpers (no business logic)                       */
/* ------------------------------------------------------------------ */

// Each buyer gets a colour AND a pattern so colour-blind staff can still match bag to buyer.
const buyerIndexById = (buyerId) =>
  Math.max(0, BUYER_ALLOCATIONS.findIndex((b) => b.id === buyerId));

function patternStyle(hex, idx) {
  const kind = idx % 3;
  if (kind === 0) {
    return {
      backgroundColor: hex,
      backgroundImage:
        'repeating-linear-gradient(45deg, rgba(255,255,255,.22) 0 7px, transparent 7px 14px)',
    };
  }
  if (kind === 1) {
    return {
      backgroundColor: hex,
      backgroundImage: 'radial-gradient(rgba(255,255,255,.34) 2px, transparent 2.5px)',
      backgroundSize: '12px 12px',
    };
  }
  return {
    backgroundColor: hex,
    backgroundImage:
      'conic-gradient(rgba(255,255,255,.2) 25%, transparent 0 50%, rgba(255,255,255,.2) 0 75%, transparent 0)',
    backgroundSize: '18px 18px',
  };
}

const TONES = {
  emerald: {
    dot: 'bg-emerald-600 text-white',
    text: 'text-emerald-700',
    ring: 'ring-emerald-500/25',
  },
  teal: {
    dot: 'bg-teal-600 text-white',
    text: 'text-teal-700',
    ring: 'ring-teal-500/25',
  },
  amber: {
    dot: 'bg-amber-500 text-emerald-950',
    text: 'text-amber-700',
    ring: 'ring-amber-500/25',
  },
};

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
      <div className="bv-stitch mt-4" aria-hidden="true" />
    </div>
  );
}

// A real sequence (steps 1-4), so a numbered rail is meaningful here.
function Step({ n, title, tone = 'emerald', action, last = false, children }) {
  const t = TONES[tone];
  return (
    <div className="flex gap-3 sm:gap-4">
      <div className="flex flex-col items-center shrink-0">
        <span
          className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-extrabold ring-4 ${t.dot} ${t.ring}`}
        >
          {toBengaliNumber(n)}
        </span>
        {!last && <span className="flex-1 w-px mt-2 bg-current opacity-15" aria-hidden="true" />}
      </div>
      <div className={`min-w-0 flex-1 ${last ? '' : 'pb-6'}`}>
        <div className="flex flex-wrap items-center justify-between gap-2 min-h-9 mb-3">
          <h3 className={`text-sm sm:text-base font-extrabold ${t.text}`}>{title}</h3>
          {action}
        </div>
        {children}
      </div>
    </div>
  );
}

export default function BoothRepView() {
  const {
    auctionLots,
    publishLot,
    generateQrTag,
    qrTags,
    farmerSales,
    releaseOtpPayout,
    buyerPrices,
    buyerSettings,
    sellToBuyerFromBooth,
    addToast,
  } = useBepari();

  // Step 1: Farmer + Crop + Variety
  const [farmerName, setFarmerName] = useState('মোঃ জহিরুল হক');
  const [farmerPhone, setFarmerPhone] = useState('০১৭১৫-৮৮৯৯০০');
  const [selectedCropKey, setSelectedCropKey] = useState(CROP_CATALOG[0].key);
  const currentCrop = CROP_CATALOG.find((c) => c.key === selectedCropKey) || CROP_CATALOG[0];
  const [selectedVariety, setSelectedVariety] = useState(CROP_CATALOG[0].varieties[0]);

  // Step 2: AI Grade / Category + Picture Upload
  const sampleFileRef = useRef(null);
  const [aiScanning, setAiScanning] = useState(false);
  const [aiChecked, setAiChecked] = useState(true);
  const [selectedGrade, setSelectedGrade] = useState('Grade A');
  const [samplePhotoUrl, setSamplePhotoUrl] = useState('');
  const [samplePhotoName, setSamplePhotoName] = useState('');

  // Step 3 & 4: Business Selection & Sell Quantity
  const [selectedBuyer, setSelectedBuyer] = useState(BUYER_COMPANIES[0]);
  const [sellQuantity, setSellQuantity] = useState(40);

  // QR Tagging Studio State
  const [selectedBuyerIdx, setSelectedBuyerIdx] = useState(0);
  const [qrCrop, setQrCrop] = useState('মিনিকেট ধান');
  const [qrQty, setQrQty] = useState(20);
  const [latestTag, setLatestTag] = useState(qrTags[0]);
  const [showPrintModal, setShowPrintModal] = useState(false);

  // OTP Payout State
  const [otpInputs, setOtpInputs] = useState({});

  const pendingPayouts = farmerSales.filter((s) => s.stage < 4).length;

  const handleCropChange = (cropKey) => {
    setSelectedCropKey(cropKey);
    const cropObj = CROP_CATALOG.find((c) => c.key === cropKey);
    if (cropObj) {
      setSelectedVariety(cropObj.varieties[0]);
    }
    setAiChecked(false);
  };

  const handleVarietyChange = (variety) => {
    setSelectedVariety(variety);
    setAiChecked(false);
  };

  const handleRunAiGrade = () => {
    setAiScanning(true);
    setTimeout(() => {
      setAiScanning(false);
      setAiChecked(true);
      addToast(
        `${currentCrop.name} (${selectedVariety}) AI যাচাই সম্পন্ন: ${selectedGrade}`,
        'info'
      );
    }, 1000);
  };

  const handleSamplePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const previewUrl = URL.createObjectURL(file);
    setSamplePhotoUrl(previewUrl);
    setSamplePhotoName(file.name);
    setAiScanning(true);
    setAiChecked(false);
    setTimeout(() => {
      // Deterministic AI grade from file size for realistic demo
      const detectedGrade =
        file.size % 3 === 0 ? 'Grade A+' : file.size % 2 === 0 ? 'Grade A' : 'Grade B';
      setSelectedGrade(detectedGrade);
      setAiScanning(false);
      setAiChecked(true);
      addToast(
        `ছবি (${file.name}) স্ক্যান সম্পন্ন! AI গ্রেড: ${detectedGrade}`,
        'success'
      );
    }, 1200);
  };

  // Compute sorted business offers for current (cropKey, variety, selectedGrade)
  const businessOffers = BUYER_COMPANIES.map((buyer) => {
    const price =
      buyerPrices?.[buyer]?.[currentCrop.key]?.[selectedVariety]?.[selectedGrade] ||
      currentCrop.basePrice;
    return { buyer, price };
  }).sort((a, b) => b.price - a.price);

  const selectedOffer =
    businessOffers.find((o) => o.buyer === selectedBuyer) || businessOffers[0];
  const totalSellPrice = (selectedOffer?.price || 0) * Number(sellQuantity || 0);
  const topPrice = businessOffers[0]?.price || 1;

  const handleConfirmDirectSell = () => {
    if (!aiChecked) {
      addToast('অনুগ্রহ করে প্রথমে AI গ্রেড যাচাই করুন।', 'error');
      return;
    }
    if (!sellQuantity || Number(sellQuantity) <= 0) {
      addToast('সঠিক বিক্রয়ের পরিমাণ লিখুন।', 'error');
      return;
    }
    sellToBuyerFromBooth({
      farmerName,
      farmerPhone,
      cropName: currentCrop.name,
      variety: selectedVariety,
      aiGrade: selectedGrade,
      buyerName: selectedOffer.buyer,
      unitPrice: selectedOffer.price,
      quantity: sellQuantity,
      unit: currentCrop.unit,
    });
  };

  const handlePublishToAuction = () => {
    publishLot({
      farmerName,
      farmerPhone,
      crop: `${currentCrop.name} (${selectedVariety})`,
      cropKey: currentCrop.key,
      weightSacks: sellQuantity,
      aiFairPrice: selectedOffer.price,
      aiGrade: selectedGrade,
      aiScore: selectedGrade === 'Grade A+' ? 97 : selectedGrade === 'Grade A' ? 94 : 87,
      moisture: '১২.১%',
    });
  };

  const handleGenerateQr = () => {
    const buyer = BUYER_ALLOCATIONS[selectedBuyerIdx];
    const created = generateQrTag({
      buyerName: buyer.buyerName,
      buyerId: buyer.id,
      bagColorName: buyer.bagColorName,
      bagColorHex: buyer.bagColorHex,
      bagType: buyer.bagType,
      quantity: qrQty,
      crop: qrCrop,
      farmerName: farmerName || 'মোঃ আব্দুল করিম',
      farmerId: 'FRM-BOG-402',
      boothCode: 'BOG-04',
      aiGrade: `${selectedGrade} (৯৫%)`,
      route: buyer.route,
    });
    setLatestTag(created);
  };

  const tagIdx = latestTag ? buyerIndexById(latestTag.buyerId) : 0;

  return (
    <div className="bv-root space-y-5 pb-8">
      {/* Scoped styles: running-stitch divider, focus ring, reduced motion */}
      <style>{`
        .bv-stitch{height:2px;opacity:.28;background-image:repeating-linear-gradient(90deg,currentColor 0 7px,transparent 7px 14px)}
        .bv-root button:focus-visible,.bv-root input:focus-visible{outline:3px solid #f59e0b;outline-offset:2px}
        .bv-notch{position:relative}
        .bv-notch::before,.bv-notch::after{content:"";position:absolute;top:-10px;width:20px;height:20px;border-radius:9999px;background:var(--bv-bg,rgba(15,23,42,.06))}
        .bv-notch::before{left:-10px}.bv-notch::after{right:-10px}
        @keyframes bv-pulse{0%,100%{opacity:1}50%{opacity:.35}}
        .bv-pulse{animation:bv-pulse 1.8s ease-in-out infinite}
        @media (prefers-reduced-motion:reduce){.bv-pulse{animation:none}}
      `}</style>

      {/* Booth identity + compliance strip */}
      <header className="theme-card rounded-2xl border theme-border overflow-hidden">
        <div className="flex flex-col lg:flex-row">
          <div className="flex items-center gap-4 p-4 sm:p-5 flex-1">
            <div className="shrink-0 rounded-xl border-2 border-emerald-600 text-emerald-700 px-3.5 py-2 text-center leading-tight">
              <p className="text-xs font-bold">বুথ</p>
              <p className="text-lg font-extrabold tabular-nums tracking-wide">BOG-04</p>
            </div>
            <div className="min-w-0">
              <p className="text-base font-extrabold">সাজ্জাদ হোসেন</p>
              <p className="text-xs theme-text-muted">বুথ প্রতিনিধি • বেতনভুক্ত কর্মী</p>
              <p className="inline-flex items-center gap-2 mt-2 text-xs sm:text-sm font-bold text-teal-700">
                <span className="bv-pulse w-2 h-2 rounded-full bg-teal-500" aria-hidden="true" />
                <WifiOff className="w-4 h-4" aria-hidden="true" />
                অফলাইন-ফার্স্ট সিঙ্ক সক্রিয়
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 px-4 sm:px-5 py-3.5 bg-rose-500/10 border-t lg:border-t-0 lg:border-l border-rose-500/25 text-rose-600 lg:max-w-sm">
            <Lock className="w-5 h-5 shrink-0" aria-hidden="true" />
            <p className="text-sm font-bold leading-snug">
              নীতিমালা: নিজস্ব অর্থে ক্রয় বা মজুত সম্পূর্ণ নিষিদ্ধ
            </p>
          </div>
        </div>
      </header>

      {/* Live counters: one joined strip instead of three identical cards */}
      <div className="theme-card rounded-2xl border theme-border grid grid-cols-3 divide-x theme-border">
        {[
          {
            label: 'সক্রিয় অকশন লট',
            value: auctionLots.length,
            icon: ShoppingBag,
            color: 'text-emerald-600',
          },
          {
            label: 'জেনারেটেড QR ব্যাচ',
            value: qrTags.length,
            icon: QrCode,
            color: 'text-teal-600',
          },
          {
            label: 'OTP পেমেন্ট অপেক্ষমাণ',
            value: pendingPayouts,
            icon: KeyRound,
            color: 'text-amber-600',
          },
        ].map((k) => (
          <div key={k.label} className="p-3.5 sm:p-5">
            <div className="flex items-center gap-1.5 theme-text-muted">
              <k.icon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <p className="text-xs sm:text-sm font-medium leading-tight">{k.label}</p>
            </div>
            <p className={`text-2xl sm:text-3xl font-extrabold tabular-nums mt-1.5 ${k.color}`}>
              {toBengaliNumber(k.value)}{' '}
              <span className="text-sm font-bold theme-text-muted">টি</span>
            </p>
          </div>
        ))}
      </div>

      {/* 4-step procurement & selling studio */}
      <section className="theme-card rounded-3xl border theme-border p-5 sm:p-7">
        <SectionTitle
          icon={ShoppingBag}
          title="ফসল ও জাত নির্বাচন → AI ক্যাটাগরি → বিজনেস দরে বিক্রয়"
          sub="৪ ধাপে কৃষকের ফসল এন্ট্রি, AI গ্রেডিং ও সর্বোচ্চ দরে বিক্রয় সম্পন্ন করুন।"
        />

        {/* Farmer identity */}
        <div className="theme-subtle rounded-2xl border theme-border p-4 mb-6 flex flex-col sm:flex-row sm:items-end gap-4">
          <div
            className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center text-lg font-extrabold shrink-0"
            aria-hidden="true"
          >
            {(farmerName || '?').trim().replace(/^মোঃ\s*/, '').charAt(0) || '?'}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
            <div>
              <label htmlFor="bv-farmer-name" className="block text-sm font-bold mb-1.5">
                কৃষকের নাম
              </label>
              <input
                id="bv-farmer-name"
                type="text"
                value={farmerName}
                onChange={(e) => setFarmerName(e.target.value)}
                className="w-full min-h-11 rounded-xl border theme-border theme-card px-3.5 py-2 text-base font-semibold"
              />
            </div>
            <div>
              <label htmlFor="bv-farmer-phone" className="block text-sm font-bold mb-1.5">
                মোবাইল (MFS)
              </label>
              <input
                id="bv-farmer-phone"
                type="text"
                value={farmerPhone}
                onChange={(e) => setFarmerPhone(e.target.value)}
                className="w-full min-h-11 rounded-xl border theme-border theme-card px-3.5 py-2 text-base font-semibold tabular-nums"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-10">
          {/* Left column: steps 1-2 */}
          <div>
            <Step n={1} title="ফসল ও জাত নির্বাচন করুন" tone="emerald">
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-bold mb-2">ফসল বাছাই করুন</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {CROP_CATALOG.map((crop) => {
                      const on = selectedCropKey === crop.key;
                      return (
                        <button
                          key={crop.key}
                          type="button"
                          aria-pressed={on}
                          onClick={() => handleCropChange(crop.key)}
                          className={`relative min-h-12 px-2 py-2 rounded-xl text-sm font-bold border-2 transition cursor-pointer ${on
                              ? 'bg-emerald-600 text-white border-emerald-600'
                              : 'theme-card theme-border hover:border-emerald-400'
                            }`}
                        >
                          {on && (
                            <Check
                              className="absolute top-1 right-1 w-3.5 h-3.5 text-amber-300"
                              aria-hidden="true"
                            />
                          )}
                          {crop.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-bold mb-2">{currentCrop.name}-এর জাত (Variety) বাছাই করুন</p>
                  <div className="flex flex-wrap gap-2">
                    {currentCrop.varieties.map((v) => {
                      const on = selectedVariety === v;
                      return (
                        <button
                          key={v}
                          type="button"
                          aria-pressed={on}
                          onClick={() => handleVarietyChange(v)}
                          className={`min-h-11 px-4 py-2 rounded-full text-sm font-bold border-2 transition cursor-pointer ${on
                              ? 'bg-amber-500 text-emerald-950 border-amber-500'
                              : 'theme-card theme-border hover:border-amber-400'
                            }`}
                        >
                          {v}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </Step>

            <Step
              n={2}
              tone="teal"
              last
              title="ছবি আপলোড ও AI গ্রেড যাচাই"
              action={
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    ref={sampleFileRef}
                    type="file"
                    accept="image/*"
                    onChange={handleSamplePhotoUpload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => sampleFileRef.current?.click()}
                    disabled={aiScanning}
                    className="inline-flex items-center gap-1.5 min-h-11 px-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-sm font-bold cursor-pointer transition"
                  >
                    <Upload className="w-4 h-4" aria-hidden="true" />
                    {samplePhotoUrl ? 'ছবি পরিবর্তন' : 'ছবি আপলোড করুন'}
                  </button>
                  <button
                    type="button"
                    onClick={handleRunAiGrade}
                    disabled={aiScanning}
                    className="inline-flex items-center gap-1.5 min-h-11 px-3.5 rounded-xl bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white text-sm font-bold cursor-pointer transition"
                  >
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                    {aiScanning ? 'AI স্ক্যান চলছে...' : 'AI গ্রেড যাচাই করুন'}
                  </button>
                </div>
              }
            >
              <div className="space-y-3">
                {(samplePhotoUrl || aiScanning) && (
                  <div className="relative overflow-hidden rounded-2xl border theme-border theme-subtle p-3 flex items-center gap-3.5">
                    {aiScanning && (
                      <div className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-teal-500 to-transparent animate-scan-beam z-10" />
                    )}
                    {samplePhotoUrl ? (
                      <img
                        src={samplePhotoUrl}
                        alt="ফসলের নমুনা"
                        className="w-20 h-20 rounded-xl object-cover border-2 border-teal-500/40 shrink-0"
                      />
                    ) : (
                      <div className="w-20 h-20 rounded-xl theme-card border theme-border flex items-center justify-center shrink-0">
                        <Camera className="w-7 h-7 text-teal-500 animate-pulse" aria-hidden="true" />
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold truncate">
                        {samplePhotoName || `${currentCrop.name} (${selectedVariety})`}
                      </p>
                      <p className="text-xs theme-text-muted mt-1 leading-relaxed">
                        {aiScanning
                          ? 'AI ভিশন মডেল ফসলের দানা, রঙ ও আর্দ্রতা বিশ্লেষণ করছে...'
                          : `AI ভিশন দ্বারা যাচাইকৃত • ফলাফল: ${selectedGrade}`}
                      </p>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {AI_GRADES.map((g) => {
                    const on = selectedGrade === g.id && aiChecked;
                    return (
                      <button
                        key={g.id}
                        type="button"
                        aria-pressed={on}
                        onClick={() => {
                          setSelectedGrade(g.id);
                          setAiChecked(true);
                        }}
                        className={`flex sm:flex-col items-center sm:items-start gap-3 sm:gap-2 p-3 rounded-2xl border-2 text-left transition cursor-pointer ${on
                            ? 'bg-teal-600 text-white border-teal-600'
                            : 'theme-card theme-border hover:border-teal-400'
                          }`}
                      >
                        <span
                          className={`w-10 h-10 rounded-full border-2 flex items-center justify-center shrink-0 ${on ? 'border-white/70 bg-white/15' : 'border-teal-500/50 text-teal-700'
                            }`}
                        >
                          <Award className="w-5 h-5" aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-extrabold">{g.id}</span>
                          <span
                            className={`block text-xs mt-0.5 leading-snug ${on ? 'text-teal-50' : 'theme-text-muted'
                              }`}
                          >
                            {g.label}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </Step>
          </div>

          {/* Right column: steps 3-4 */}
          <div>
            <Step n={3} tone="amber" title={`বিজনেসগুলোর অফার করা দাম`}>
              <p className="text-xs theme-text-muted -mt-1 mb-3">
                {currentCrop.name} • {selectedVariety} • {selectedGrade}
              </p>
              {!aiChecked ? (
                <div className="rounded-2xl border-2 border-dashed theme-border theme-subtle py-9 px-5 text-center text-sm theme-text-muted leading-relaxed">
                  দাম দেখতে বাম পাশ থেকে <strong>"AI গ্রেড যাচাই করুন"</strong> বা একটি গ্রেড নির্বাচন
                  করুন।
                </div>
              ) : (
                <div className="space-y-2">
                  {businessOffers.map((offer, idx) => {
                    const isSelected = selectedOffer.buyer === offer.buyer;
                    const pct = Math.max(8, Math.round((offer.price / topPrice) * 100));
                    const bSet = buyerSettings?.[offer.buyer];
                    const isPaused = bSet?.buyingPaused;
                    const zoneAllowed = bSet ? bSet.allowedZones.includes('বগুড়া সদর') : true;
                    const remQuota = bSet ? Math.max(0, bSet.quotaLimit - bSet.purchasedQty) : 100;
                    const disabled = isPaused || !zoneAllowed;
                    return (
                      <button
                        key={offer.buyer}
                        type="button"
                        aria-pressed={isSelected}
                        disabled={disabled}
                        onClick={() => setSelectedBuyer(offer.buyer)}
                        className={`relative w-full text-left rounded-2xl border-2 overflow-hidden transition ${
                          disabled
                            ? 'opacity-55 cursor-not-allowed theme-subtle theme-border'
                            : isSelected
                            ? 'border-emerald-500 bg-emerald-500/10 cursor-pointer'
                            : 'theme-card theme-border hover:border-emerald-400 cursor-pointer'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3 p-3.5">
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                                isSelected && !disabled
                                  ? 'bg-emerald-600 text-white'
                                  : 'theme-subtle theme-text-muted'
                              }`}
                            >
                              {isSelected && !disabled ? (
                                <Check className="w-5 h-5" aria-hidden="true" />
                              ) : (
                                <Building2 className="w-5 h-5" aria-hidden="true" />
                              )}
                            </span>
                            <div className="min-w-0">
                              <p className="text-sm sm:text-base font-bold truncate">{offer.buyer}</p>
                              <div className="flex flex-wrap items-center gap-1.5 mt-0.5">
                                {idx === 0 && !disabled && (
                                  <span className="inline-block px-2 py-0.5 rounded-md bg-amber-500 text-emerald-950 text-xs font-extrabold">
                                    সর্বোচ্চ দর
                                  </span>
                                )}
                                {isPaused ? (
                                  <span className="inline-block px-2 py-0.5 rounded-md bg-rose-600 text-white text-[11px] font-bold">
                                    ক্রয় স্থগিত (Buyer দ্বারা বন্ধ)
                                  </span>
                                ) : !zoneAllowed ? (
                                  <span className="inline-block px-2 py-0.5 rounded-md bg-rose-600 text-white text-[11px] font-bold">
                                    বগুড়া সদর অনুমোদিত নয়
                                  </span>
                                ) : (
                                  <span className="text-[11px] theme-text-muted tabular-nums">
                                    কোটা বাকি: {toBengaliNumber(remQuota)} • তহবিল: {formatBDT(bSet?.boothFunds || 0)}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                          <div className="text-right shrink-0">
                            <p className="text-lg sm:text-xl font-extrabold text-emerald-700 tabular-nums">
                              {formatBDT(offer.price)}
                            </p>
                            <p className="text-xs theme-text-muted">প্রতি {currentCrop.unit}</p>
                          </div>
                        </div>
                        {/* price bar relative to the top offer */}
                        <div className="h-1.5 bg-emerald-500/10" aria-hidden="true">
                          <div
                            className={`h-full ${idx === 0 ? 'bg-amber-500' : 'bg-emerald-500/60'}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </Step>

            <Step n={4} tone="emerald" last title="বিক্রয়ের পরিমাণ ও মোট দাম নিশ্চিত করুন">
              <div className="space-y-4">
                <div>
                  <label htmlFor="bv-sell-qty" className="block text-sm font-bold mb-1.5">
                    বিক্রয়ের পরিমাণ ({currentCrop.unit})
                  </label>
                  <input
                    id="bv-sell-qty"
                    type="number"
                    min={1}
                    max={1000}
                    value={sellQuantity}
                    onChange={(e) => setSellQuantity(Number(e.target.value))}
                    className="w-full min-h-14 rounded-xl border-2 theme-border theme-card px-4 py-2 text-2xl font-extrabold tabular-nums"
                  />
                </div>

                {/* receipt */}
                <div className="rounded-2xl border theme-border theme-subtle p-4">
                  <div className="flex items-center justify-between gap-3 text-sm theme-text-muted">
                    <span>
                      {toBengaliNumber(sellQuantity)} {currentCrop.unit} × {formatBDT(selectedOffer.price)}
                    </span>
                    <span className="truncate font-semibold">{selectedOffer.buyer}</span>
                  </div>
                  <div className="bv-stitch my-3" aria-hidden="true" />
                  <div className="flex items-end justify-between gap-3">
                    <span className="text-sm font-bold">মোট বিক্রয় মূল্য</span>
                    <span className="text-3xl font-extrabold text-amber-600 tabular-nums">
                      {formatBDT(totalSellPrice)}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={handleConfirmDirectSell}
                    aria-disabled={!aiChecked}
                    className={`w-full min-h-14 px-4 rounded-2xl bg-[#059669] hover:bg-[#047857] text-white font-extrabold text-base shadow-md flex items-center justify-center gap-2 transition cursor-pointer ${aiChecked ? '' : 'opacity-60'
                      }`}
                  >
                    <CheckCircle2 className="w-5 h-5 text-amber-300" aria-hidden="true" />
                    {selectedOffer.buyer}-এ বিক্রি করুন
                  </button>
                  <button
                    type="button"
                    onClick={handlePublishToAuction}
                    className="w-full min-h-12 px-4 rounded-2xl theme-card border-2 theme-border hover:border-emerald-500 font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition cursor-pointer"
                  >
                    <PlusCircle className="w-5 h-5 text-emerald-600" aria-hidden="true" />
                    অকশনে দিন
                  </button>
                </div>
              </div>
            </Step>
          </div>
        </div>
      </section>

      {/* Buyer-specific QR tagging studio */}
      <section className="theme-card rounded-3xl border theme-border p-5 sm:p-7">
        <SectionTitle
          icon={QrCode}
          tone="teal"
          title="বায়ার-নির্দিষ্ট QR ব্যাগ / ক্রেট ট্যাগিং স্টুডিও"
          sub="রঙ ও প্যাটার্ন দেখে ব্যাগ ঠিক বায়ারের কাছে পাঠান। রঙ চেনা কঠিন হলে প্যাটার্ন মিলিয়ে নিন।"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Controls */}
          <div className="space-y-4">
            <div>
              <p className="text-sm font-bold mb-2">বায়ার ও কালার-কোডেড পাত্র নির্বাচন করুন</p>
              <div className="space-y-2">
                {BUYER_ALLOCATIONS.map((b, idx) => {
                  const on = selectedBuyerIdx === idx;
                  return (
                    <button
                      key={b.id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => {
                        setSelectedBuyerIdx(idx);
                        setQrQty(b.defaultQty);
                      }}
                      className={`w-full text-left rounded-2xl border-2 flex items-stretch overflow-hidden transition cursor-pointer ${on
                          ? 'border-emerald-500 bg-emerald-500/10'
                          : 'theme-border theme-card hover:border-emerald-400'
                        }`}
                    >
                      <span
                        className="w-14 sm:w-16 shrink-0 flex items-center justify-center"
                        style={patternStyle(b.bagColorHex, idx)}
                        aria-hidden="true"
                      >
                        {on && <Check className="w-6 h-6 text-white drop-shadow" />}
                      </span>
                      <span className="flex-1 min-w-0 p-3">
                        <span className="block text-sm sm:text-base font-bold">{b.buyerName}</span>
                        <span className="block text-xs theme-text-muted mt-0.5">{b.route}</span>
                      </span>
                      <span className="self-center mr-3 px-2.5 py-1 rounded-lg text-xs font-bold text-white shrink-0 bg-black/60">
                        {b.bagColorName}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="bv-qr-crop" className="block text-sm font-bold mb-1.5">
                  পণ্য
                </label>
                <input
                  id="bv-qr-crop"
                  type="text"
                  value={qrCrop}
                  onChange={(e) => setQrCrop(e.target.value)}
                  className="w-full min-h-11 rounded-xl border theme-border theme-subtle px-3.5 py-2 text-base font-semibold"
                />
              </div>
              <div>
                <label htmlFor="bv-qr-qty" className="block text-sm font-bold mb-1.5">
                  পরিমাণ
                </label>
                <input
                  id="bv-qr-qty"
                  type="number"
                  value={qrQty}
                  onChange={(e) => setQrQty(e.target.value)}
                  className="w-full min-h-11 rounded-xl border theme-border theme-subtle px-3.5 py-2 text-base font-extrabold tabular-nums"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={handleGenerateQr}
              className="w-full min-h-14 rounded-2xl bg-amber-500 hover:bg-amber-400 text-emerald-950 font-extrabold text-base shadow flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <QrCode className="w-5 h-5" aria-hidden="true" />
              QR ট্যাগ জেনারেট করুন
            </button>
          </div>

          {/* Tag ticket: buyer colour + pattern is the dominant visual */}
          {latestTag ? (
            <div className="rounded-3xl border-2 theme-border theme-card overflow-hidden self-start shadow-sm">
              <div
                style={patternStyle(latestTag.bagColorHex, tagIdx)}
                className="px-5 py-4 flex items-center justify-between gap-3"
              >
                <div className="rounded-xl bg-black/35 px-3 py-1.5 text-white min-w-0">
                  <p className="text-base sm:text-lg font-extrabold truncate">{latestTag.buyerName}</p>
                </div>
                <div className="rounded-xl bg-black/35 px-3 py-1.5 text-white text-right shrink-0">
                  <p className="text-sm font-extrabold">{latestTag.bagColorName}</p>
                  <p className="text-xs font-semibold">
                    {toBengaliNumber(latestTag.quantity)} {latestTag.bagType}
                  </p>
                </div>
              </div>

              <div className="p-5 flex items-start gap-4">
                <div className="rounded-xl border-2 theme-border bg-white p-2 shrink-0">
                  <QrCodeSvg seed={latestTag.qrId} color={latestTag.bagColorHex} size={104} />
                </div>
                <dl className="text-sm space-y-1.5 min-w-0">
                  <div>
                    <dt className="text-xs theme-text-muted">ট্যাগ নম্বর</dt>
                    <dd className="font-extrabold tabular-nums break-all">{latestTag.qrId}</dd>
                  </div>
                  <div className="flex flex-wrap gap-x-5 gap-y-1.5">
                    <div>
                      <dt className="text-xs theme-text-muted">বায়ার ID</dt>
                      <dd className="font-bold">{latestTag.buyerId}</dd>
                    </div>
                    <div>
                      <dt className="text-xs theme-text-muted">কৃষক ID</dt>
                      <dd className="font-bold">{latestTag.farmerId}</dd>
                    </div>
                    <div>
                      <dt className="text-xs theme-text-muted">বুথ</dt>
                      <dd className="font-bold">{latestTag.boothCode}</dd>
                    </div>
                  </div>
                  <dd className="inline-block px-2.5 py-1 rounded-lg bg-teal-500/15 text-teal-700 font-bold text-xs">
                    {latestTag.aiGrade}
                  </dd>
                </dl>
              </div>

              {/* perforation */}
              <div className="bv-notch" style={{ '--bv-bg': 'transparent' }}>
                <div className="border-t-2 border-dashed theme-border mx-4" />
              </div>

              <div className="px-5 py-3.5 flex items-center justify-between gap-3">
                <p className="flex items-center gap-1.5 text-sm font-semibold theme-text-muted min-w-0">
                  <MapPin className="w-4 h-4 text-emerald-500 shrink-0" aria-hidden="true" />
                  <span className="truncate">{latestTag.route}</span>
                </p>
                <button
                  type="button"
                  onClick={() => setShowPrintModal(true)}
                  className="inline-flex items-center gap-1.5 min-h-11 px-4 rounded-xl theme-card border-2 theme-border hover:border-emerald-500 text-sm font-bold shrink-0 cursor-pointer"
                >
                  <Printer className="w-4 h-4" aria-hidden="true" />
                  প্রিভিউ
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-3xl border-2 border-dashed theme-border theme-subtle p-8 text-center self-start">
              <QrCode className="w-10 h-10 mx-auto theme-text-muted" aria-hidden="true" />
              <p className="text-sm theme-text-muted mt-3">
                বায়ার বেছে নিয়ে "QR ট্যাগ জেনারেট করুন" চাপলে এখানে ট্যাগ দেখা যাবে।
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Farmer OTP verified payment release */}
      <section className="theme-card rounded-3xl border theme-border p-5 sm:p-7">
        <SectionTitle
          icon={KeyRound}
          tone="amber"
          title="কৃষক OTP ভেরিফাইড পেমেন্ট রিলিজ"
          sub={
            <>
              কৃষকের উপস্থিতিতে তার মোবাইলে পাঠানো ৪-ডিজিটের OTP (ডেমো OTP:{' '}
              <code className="font-bold theme-subtle px-1.5 py-0.5 rounded border theme-border">
                1234
              </code>
              ) প্রবেশ করিয়ে সরাসরি MFS পেমেন্ট রিলিজ করুন।
            </>
          }
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {farmerSales.map((sale) => {
            const isPaid = sale.stage >= 4;
            const filled = Math.max(0, Math.min(4, sale.stage));
            return (
              <div
                key={sale.id}
                className={`rounded-2xl border-2 p-4 sm:p-5 flex flex-col gap-4 ${isPaid
                    ? 'bg-emerald-500/10 border-emerald-500/40'
                    : 'theme-subtle theme-border'
                  }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <Tag className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                      <h3 className="font-extrabold text-base">
                        {sale.crop} ({sale.quantity})
                      </h3>
                    </div>
                    <p className="text-sm theme-text-muted mt-1">
                      বায়ার: {sale.buyer} • MFS:{' '}
                      <span className="font-semibold">{sale.mfsMethod}</span>
                    </p>
                  </div>
                  <p className="text-2xl font-extrabold text-emerald-700 tabular-nums shrink-0">
                    {formatBDT(sale.amount)}
                  </p>
                </div>

                {/* progress toward payout */}
                <div className="flex gap-1.5" aria-hidden="true">
                  {[0, 1, 2, 3].map((i) => (
                    <span
                      key={i}
                      className={`h-1.5 flex-1 rounded-full ${i < filled ? 'bg-emerald-500' : 'bg-slate-500/20'
                        }`}
                    />
                  ))}
                </div>

                {isPaid ? (
                  <div className="flex items-center gap-2.5 text-sm font-bold text-emerald-700 theme-card px-3.5 py-3 rounded-xl border border-emerald-500/30">
                    <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                    OTP ভেরিফাইড ও সরাসরি কৃষকের MFS-এ টাকা পাঠানো হয়েছে
                  </div>
                ) : (
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={4}
                      aria-label="OTP"
                      placeholder="OTP দিন (1234)"
                      value={otpInputs[sale.id] || ''}
                      onChange={(e) =>
                        setOtpInputs((prev) => ({ ...prev, [sale.id]: e.target.value }))
                      }
                      className="sm:flex-1 min-w-0 min-h-12 rounded-xl border-2 theme-border theme-card px-3 text-center text-lg font-extrabold tracking-[0.35em] tabular-nums placeholder:tracking-normal placeholder:text-sm placeholder:font-medium"
                    />
                    <button
                      type="button"
                      onClick={() => releaseOtpPayout(sale.id, otpInputs[sale.id] || '')}
                      className="min-h-12 px-5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm sm:text-base font-extrabold flex items-center justify-center gap-2 transition cursor-pointer shrink-0"
                    >
                      <Wallet className="w-5 h-5 text-amber-300" aria-hidden="true" />
                      টাকা রিলিজ করুন
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Thermal QR sticker print preview */}
      {showPrintModal && latestTag && (
        <div
          className="fixed inset-0 z-[70] bg-slate-950/65 backdrop-blur-sm flex items-end sm:items-center justify-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="থার্মাল QR ব্যাগ স্টিকার প্রিভিউ"
        >
          <div className="theme-card rounded-t-3xl sm:rounded-3xl max-w-sm w-full p-5 sm:p-6 shadow-2xl border theme-border animate-fade-in max-h-[95vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b theme-border">
              <h3 className="font-extrabold">থার্মাল QR ব্যাগ স্টিকার প্রিভিউ</h3>
              <button
                type="button"
                aria-label="বন্ধ করুন"
                onClick={() => setShowPrintModal(false)}
                className="w-11 h-11 -mr-2 rounded-xl hover:bg-slate-500/10 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="my-4 rounded-2xl border-2 border-slate-900 bg-white text-slate-900 overflow-hidden">
              <div
                style={patternStyle(latestTag.bagColorHex, tagIdx)}
                className="px-4 py-3 text-white text-center"
              >
                <p className="inline-block rounded-lg bg-black/40 px-3 py-1 text-base font-extrabold">
                  {latestTag.bagColorName} — {toBengaliNumber(latestTag.quantity)} {latestTag.bagType}
                </p>
              </div>

              <div className="p-4 text-center space-y-2.5">
                <div className="flex items-center justify-between text-xs font-extrabold border-b border-slate-200 pb-2">
                  <span>ব্যাপারি (BEPARI)</span>
                  <span className="tabular-nums">{latestTag.qrId}</span>
                </div>
                <div className="flex justify-center py-1">
                  <QrCodeSvg seed={latestTag.qrId} color={latestTag.bagColorHex} size={130} />
                </div>
                <p className="text-base font-extrabold">{latestTag.buyerName}</p>
                <p className="text-sm text-slate-700">
                  পণ্য: {latestTag.crop} • {latestTag.aiGrade}
                </p>
                <p className="text-xs text-slate-600">
                  কৃষক: {latestTag.farmerId} • বুথ: {latestTag.boothCode}
                </p>
                <p className="text-xs font-bold text-emerald-800 border-t border-dashed border-slate-300 pt-2.5">
                  রুট: {latestTag.route}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setShowPrintModal(false);
                addToast(`${latestTag.qrId} স্টিকার প্রিন্ট কিউতে পাঠানো হয়েছে!`, 'success');
              }}
              className="w-full min-h-14 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-base flex items-center justify-center gap-2 cursor-pointer"
            >
              <Printer className="w-5 h-5" aria-hidden="true" />
              থার্মাল প্রিন্টারে প্রিন্ট করুন
            </button>
          </div>
        </div>
      )}
    </div>
  );
}