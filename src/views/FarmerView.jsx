import React, { useState, useRef, useEffect } from 'react';
import {
  PhoneCall,
  Camera,
  Sparkles,
  Mic,
  CheckCircle2,
  Upload,
  ShieldCheck,
  TrendingUp,
  Droplets,
  Award,
  Send,
  ArrowUpRight,
  Info,
} from 'lucide-react';
import { useBepari } from '../context/BepariContext';
import { formatBDT, toBengaliNumber } from '../utils/formatters';

const CROP_SAMPLES = [
  {
    key: 'rice',
    name: 'মিনিকেট ধান',
    emoji: '🌾',
    grade: 'Grade A',
    score: 95,
    moisture: '১২.২%',
    brokenPct: '২.১%',
    purity: '৯৮.৫%',
    storageTip: 'শুষ্ক বস্তায় ১৪ দিন নিরাপদ',
    localMarketPrice: 1320,
    fairPrice: 1460,
    unit: 'মণ',
    lotId: 'LOT-BOG-101',
  },
  {
    key: 'potato',
    name: 'ডায়মন্ড আলু',
    emoji: '🥔',
    grade: 'Grade A',
    score: 93,
    moisture: '১৪.০%',
    brokenPct: '১.৫%',
    purity: '৯৭.০%',
    storageTip: 'বাতাস চলাচলযুক্ত ক্রেটে রাখুন',
    localMarketPrice: 780,
    fairPrice: 890,
    unit: 'মণ',
    lotId: 'LOT-BOG-102',
  },
  {
    key: 'mustard',
    name: 'বারি সরিষা-১৪',
    emoji: '🌼',
    grade: 'Grade A+',
    score: 97,
    moisture: '৯.৮%',
    brokenPct: '০.৮%',
    purity: '৯৯.২%',
    storageTip: 'তেল উৎপাদনের জন্য সর্বোচ্চ মান',
    localMarketPrice: 2850,
    fairPrice: 3150,
    unit: 'মণ',
    lotId: 'LOT-JOY-205',
  },
  {
    key: 'veggie',
    name: 'দেশি সবজি',
    emoji: '🥒',
    grade: 'Grade A',
    score: 91,
    moisture: '৮৮.৫% তাজা',
    brokenPct: '২.০%',
    purity: '৯৬.৫%',
    storageTip: 'আজই মাইক্রো-ইভেন্ট ট্রাকে পাঠান',
    localMarketPrice: 1050,
    fairPrice: 1220,
    unit: 'ক্রেট',
    lotId: 'LOT-JOY-208',
  },
];

const VOICE_TOPICS = ['দর যাচাই', 'বুথ সহায়তা', 'বড় লট বিক্রি'];

const SALE_STAGES = [
  'বুথে জমা',
  'QR ট্যাগ যুক্ত',
  'OTP ভেরিফাইড',
  'বিকাশ/নগদে টাকা জমা',
];

export default function FarmerView() {
  const { auctionLots, farmerSales, sendVoiceNote, addToast } = useBepari();
  const fileInputRef = useRef(null);

  const [selectedCrop, setSelectedCrop] = useState(CROP_SAMPLES[0]);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState(CROP_SAMPLES[0]);
  const [uploadedPhotoName, setUploadedPhotoName] = useState('');

  const [voiceTopic, setVoiceTopic] = useState('দর যাচাই');
  const [customTranscript, setCustomTranscript] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [recordSec, setRecordSec] = useState(0);

  useEffect(() => {
    if (!isRecording) {
      setRecordSec(0);
      return;
    }
    const timer = setInterval(() => {
      setRecordSec((s) => s + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [isRecording]);

  const runAiScan = (crop, photoName = '') => {
    setSelectedCrop(crop);
    setUploadedPhotoName(photoName);
    setIsScanning(true);
    setTimeout(() => {
      setScanResult(crop);
      setIsScanning(false);
      addToast(`${crop.name} এর AI গ্রেডিং সম্পন্ন হয়েছে! (${crop.grade})`, 'info');
    }, 1500);
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    runAiScan(selectedCrop, file.name);
  };

  const matchingLot = auctionLots.find((l) => l.cropKey === scanResult.key) || auctionLots[0];
  const highestLiveBid = matchingLot ? matchingLot.currentBid : scanResult.fairPrice + 40;
  const extraProfitPerUnit = highestLiveBid - scanResult.localMarketPrice;

  const handleSendVoice = () => {
    if (isRecording) return;
    setIsRecording(true);
    setTimeout(() => {
      sendVoiceNote({
        senderName: 'মোঃ আব্দুল করিম (কৃষক)',
        zone: 'বগুড়া সদর (বুথ BOG-04)',
        topic: voiceTopic,
        transcript:
          customTranscript.trim() ||
          `আসসালামু আলাইকুম ভাই, আমার ${selectedCrop.name} (${voiceTopic}) নিয়ে কথা বলতে চাই। অনুগ্রহ করে জানাবেন।`,
      });
      setIsRecording(false);
      setCustomTranscript('');
    }, 1800);
  };

  return (
    <div className="space-y-6 pb-6">
      {/* Feature Phone Hotline Banner */}
      <div className="bg-gradient-to-r from-[#064E3B] to-[#059669] text-white rounded-2xl p-4 sm:p-5 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-amber-400 text-emerald-950 flex items-center justify-center shrink-0 shadow">
            <PhoneCall className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-lg sm:text-xl font-extrabold tracking-wide tabular-nums text-amber-300">
                ১৬২৪৫
              </span>
              <span className="text-base sm:text-lg font-bold">
                — বগুড়া সদর জোনাল বুথ হটলাইন
              </span>
            </div>
            <p className="text-xs sm:text-sm text-emerald-100 mt-0.5">
              বাটন ফোন থেকেও কল করে আজকের AI ন্যায্য দর জানুন এবং নিকটস্থ বুথে নমুনা নিয়ে আসুন।
            </p>
          </div>
        </div>
        <button
          onClick={() => addToast('হটলাইন ১৬২৪৫-এ কল সংযোগের অনুরোধ পাঠানো হয়েছে (সিমুলেটেড)', 'info')}
          className="px-4 py-2.5 rounded-xl bg-white text-emerald-900 font-bold text-sm hover:bg-amber-100 transition shrink-0 cursor-pointer shadow"
        >
          সরাসরি কল করুন
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: AI Crop Grading & Price Scanner */}
        <section className="lg:col-span-7 theme-card rounded-3xl border theme-border p-5 sm:p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-600 bg-teal-500/10 px-2.5 py-1 rounded-full border border-teal-500/20 mb-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                AI ফসল গ্রেডিং ও প্রাইস স্ক্যানার
              </span>
              <h2 className="text-xl font-bold">আপনার ফসলের ছবি দিন বা নমুনা বেছে নিন</h2>
            </div>

            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-600 border border-emerald-500/30 font-bold text-xs sm:text-sm transition cursor-pointer"
              >
                <Upload className="w-4 h-4" />
                ছবি আপলোড করুন
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
            {CROP_SAMPLES.map((crop) => {
              const isSelected = selectedCrop.key === crop.key;
              return (
                <button
                  key={crop.key}
                  onClick={() => runAiScan(crop)}
                  className={`p-3.5 rounded-2xl border-2 text-center transition-all cursor-pointer ${
                    isSelected
                      ? 'border-emerald-500 bg-emerald-500/10 shadow-sm scale-[1.02]'
                      : 'theme-border theme-subtle hover:border-emerald-400'
                  }`}
                >
                  <div className="text-3xl mb-1.5">{crop.emoji}</div>
                  <p className="font-bold text-sm">{crop.name}</p>
                  <p className="text-[11px] text-emerald-600 font-semibold mt-0.5">
                    স্ক্যান করতে ট্যাপ করুন
                  </p>
                </button>
              );
            })}
          </div>

          <div className="relative overflow-hidden rounded-2xl border theme-border theme-subtle p-5">
            {isScanning ? (
              <div className="relative py-10 flex flex-col items-center justify-center text-center">
                <div className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-teal-500 to-transparent animate-scan-beam" />
                <Camera className="w-12 h-12 text-teal-500 animate-pulse mb-3" />
                <p className="text-base font-bold">AI ফসলের মান ও আর্দ্রতা বিশ্লেষণ করছে...</p>
                <p className="text-xs theme-text-muted mt-1">
                  {selectedCrop.name} {uploadedPhotoName ? `(${uploadedPhotoName})` : ''}
                </p>
              </div>
            ) : (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b theme-border">
                  <div className="flex items-center gap-2.5">
                    <span className="text-3xl">{scanResult.emoji}</span>
                    <div>
                      <h3 className="font-bold text-lg">{scanResult.name}</h3>
                      <p className="text-xs theme-text-muted">
                        {uploadedPhotoName
                          ? `আপলোড করা ছবি: ${uploadedPhotoName}`
                          : 'বগুড়া সদর জোন AI ভিশন মডেল দ্বারা যাচাইকৃত'}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-600 text-white text-sm font-bold shadow-sm tabular-nums">
                    <Award className="w-4 h-4 text-amber-300" />
                    AI গ্রেড: {scanResult.grade} ({toBengaliNumber(scanResult.score)}%)
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
                  <div className="theme-card p-3.5 rounded-xl border theme-border">
                    <div className="flex items-center gap-1.5 text-xs theme-text-muted font-medium">
                      <Droplets className="w-4 h-4 text-teal-500" />
                      আর্দ্রতা (Moisture)
                    </div>
                    <p className="text-xl font-extrabold mt-1 tabular-nums">
                      {scanResult.moisture}
                    </p>
                  </div>

                  <div className="theme-card p-3.5 rounded-xl border theme-border">
                    <div className="flex items-center gap-1.5 text-xs theme-text-muted font-medium">
                      <ShieldCheck className="w-4 h-4 text-emerald-500" />
                      AI ন্যায্যমূল্য
                    </div>
                    <p className="text-xl font-extrabold text-emerald-600 mt-1 tabular-nums">
                      {formatBDT(scanResult.fairPrice)} / {scanResult.unit}
                    </p>
                  </div>

                  <div className="bg-amber-500/15 p-3.5 rounded-xl border border-amber-500/40">
                    <div className="flex items-center gap-1.5 text-xs text-amber-600 font-bold">
                      <TrendingUp className="w-4 h-4" />
                      সর্বোচ্চ বায়ার বিড (লাইভ)
                    </div>
                    <p className="text-xl font-extrabold text-amber-600 mt-1 tabular-nums">
                      {formatBDT(highestLiveBid)} / {scanResult.unit}
                    </p>
                  </div>
                </div>

                {/* Detailed AI Quality Breakdown */}
                <div className="mt-3 grid grid-cols-3 gap-2 text-xs theme-card p-3 rounded-xl border theme-border">
                  <div>
                    <span className="theme-text-muted block text-[11px]">ভাঙা/ক্ষতিগ্রস্ত:</span>
                    <span className="font-bold tabular-nums">{scanResult.brokenPct}</span>
                  </div>
                  <div>
                    <span className="theme-text-muted block text-[11px]">বিশুদ্ধতা:</span>
                    <span className="font-bold text-emerald-600 tabular-nums">{scanResult.purity}</span>
                  </div>
                  <div>
                    <span className="theme-text-muted block text-[11px]">সংরক্ষণ পরামর্শ:</span>
                    <span className="font-bold">{scanResult.storageTip}</span>
                  </div>
                </div>

                <div className="mt-3 rounded-xl bg-emerald-900 text-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="text-emerald-100">
                    প্রচলিত হাটের দর:{' '}
                    <strong className="line-through text-emerald-300 tabular-nums">
                      {formatBDT(scanResult.localMarketPrice)}
                    </strong>
                    /{scanResult.unit}
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-amber-300 tabular-nums">
                    <ArrowUpRight className="w-4 h-4" />
                    ব্যাপারিতে প্রতি {scanResult.unit}-এ +{formatBDT(extraProfitPerUnit)} বেশি লাভ!
                  </span>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Right: Push-to-Talk Voice Note */}
        <section className="lg:col-span-5 theme-card rounded-3xl border theme-border p-5 sm:p-6 shadow-sm flex flex-col justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20 mb-2">
              <Mic className="w-3.5 h-3.5" />
              সরাসরি জোনাল সহায়তা
            </span>
            <h2 className="text-xl font-bold">হেড রিপ্রেজেন্টেটিভকে সরাসরি ভয়েস মেসেজ</h2>
            <p className="text-xs sm:text-sm theme-text-muted mt-1">
              কোনো জটিল মেনু নয়—বিষয় বেছে নিয়ে নিচের মাইক্রোফোন বোতামে চাপ দিন। মেসেজটি সরাসরি হেড রেপের ইনবক্সে যাবে।
            </p>

            <div className="mt-4">
              <p className="text-xs font-bold mb-2">বিষয় নির্বাচন করুন:</p>
              <div className="flex flex-wrap gap-2">
                {VOICE_TOPICS.map((topic) => (
                  <button
                    key={topic}
                    onClick={() => setVoiceTopic(topic)}
                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition cursor-pointer ${
                      voiceTopic === topic
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                        : 'theme-subtle theme-border hover:border-emerald-400'
                    }`}
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <label className="text-xs font-bold block mb-1.5">সংক্ষিপ্ত বার্তা (ঐচ্ছিক):</label>
              <textarea
                rows={2}
                value={customTranscript}
                onChange={(e) => setCustomTranscript(e.target.value)}
                placeholder="যেমন: আমার ৫০ বস্তা ধান আছে, আজকের রেট যাচাই করতে চাই..."
                className="w-full rounded-xl border theme-border theme-subtle px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="mt-3 p-3 rounded-xl theme-subtle border theme-border flex items-start gap-2 text-[11px] theme-text-muted">
              <Info className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>মেসেজ পাঠালে হেড রিপ্রেজেন্টেটিভের ইনবক্সে অডিও ওয়েভফর্মসহ সাথে সাথে পৌঁছে যাবে।</span>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t theme-border flex flex-col items-center">
            <button
              onClick={handleSendVoice}
              disabled={isRecording}
              className={`w-full py-4 px-5 rounded-2xl font-bold text-base flex items-center justify-center gap-3 shadow-lg transition-all cursor-pointer ${
                isRecording
                  ? 'bg-amber-500 text-emerald-950 animate-pulse-ring'
                  : 'bg-[#059669] hover:bg-[#047857] text-white'
              }`}
            >
              {isRecording ? (
                <>
                  <Mic className="w-6 h-6 animate-bounce" />
                  <span className="tabular-nums">
                    রেকর্ড হচ্ছে (০:০{toBengaliNumber(recordSec)})...
                  </span>
                </>
              ) : (
                <>
                  <Mic className="w-6 h-6 text-amber-300" />
                  চেপে ধরে হেড রিপ্রেজেন্টেটিভকে ভয়েস মেসেজ পাঠান
                  <Send className="w-4 h-4 opacity-80" />
                </>
              )}
            </button>
          </div>
        </section>
      </div>

      {/* My Sales & Direct MFS Payment Tracker */}
      <section className="theme-card rounded-3xl border theme-border p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
          <div>
            <h2 className="text-xl font-bold">আমার বিক্রয় ও সরাসরি MFS পেমেন্ট ট্র্যাকার</h2>
            <p className="text-xs sm:text-sm theme-text-muted">
              বুথে পণ্য জমা থেকে শুরু করে QR ট্যাগ, OTP ভেরিফিকেশন এবং বিকাশ/নগদে টাকা জমার লাইভ অবস্থা
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 bg-emerald-500/10 px-3 py-1.5 rounded-xl border border-emerald-500/20">
            <ShieldCheck className="w-4 h-4" />
            ১০০% Escrow সুরক্ষিত
          </span>
        </div>

        <div className="space-y-4">
          {farmerSales.map((sale) => (
            <div key={sale.id} className="rounded-2xl border theme-border theme-subtle p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold px-2 py-0.5 rounded theme-card border theme-border tabular-nums">
                      {sale.id}
                    </span>
                    <h3 className="font-bold text-base">
                      {sale.crop} — {sale.quantity}
                    </h3>
                  </div>
                  <p className="text-xs theme-text-muted mt-1">
                    বায়ার: <span className="font-semibold">{sale.buyer}</span> • বুথ: {sale.boothCode} • {sale.date}
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <p className="text-xl font-extrabold text-emerald-600 tabular-nums">
                    {formatBDT(sale.amount)}
                  </p>
                  <p className="text-xs font-semibold theme-text-muted">{sale.mfsMethod}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {SALE_STAGES.map((label, idx) => {
                  const stepNum = idx + 1;
                  const completed = sale.stage >= stepNum;
                  return (
                    <div
                      key={label}
                      className={`flex items-center gap-2 p-2.5 rounded-xl border text-xs font-bold transition ${
                        completed
                          ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                          : 'theme-card theme-text-muted theme-border opacity-60'
                      }`}
                    >
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 ${
                          completed ? 'text-amber-300' : 'opacity-40'
                        }`}
                      />
                      <span>{label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
