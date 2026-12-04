import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const BepariContext = createContext(null);

export const CROP_CATALOG = [
  {
    key: 'rice',
    name: 'ধান',
    unit: 'মণ',
    basePrice: 1420,
    varieties: ['মিনিকেট', 'বিআর-২৮', 'কাটারিভোগ', 'স্বর্ণা'],
  },
  {
    key: 'potato',
    name: 'আলু',
    unit: 'মণ',
    basePrice: 860,
    varieties: ['ডায়মন্ড', 'কার্ডিনাল', 'অ্যাস্টেরিক্স', 'দেশি লাল'],
  },
  {
    key: 'mustard',
    name: 'সরিষা',
    unit: 'মণ',
    basePrice: 3100,
    varieties: ['বারি সরিষা-১৪', 'বারি সরিষা-১৭', 'টরি-৭'],
  },
  {
    key: 'veggie',
    name: 'সবজি',
    unit: 'ক্রেট',
    basePrice: 1200,
    varieties: ['দেশি পটল', 'করলা', 'তাল বেগুন', 'টমেটো'],
  },
];

export const AI_GRADES = [
  { id: 'Grade A+', label: 'Grade A+ (প্রিমিয়াম — ৯৬%+)', multiplier: 1.08 },
  { id: 'Grade A', label: 'Grade A (উন্নত — ৯২%+)', multiplier: 1.0 },
  { id: 'Grade B', label: 'Grade B (সাধারণ — ৮৫%+)', multiplier: 0.91 },
];

export const BUYER_COMPANIES = [
  'প্রাণ এগ্রো লিমিটেড',
  'আকিজ ফুড অ্যান্ড বেভারেজ',
  'বসুন্ধরা ফুড',
  'স্বপ্ন সুপারশপ সোর্সিং',
];

export const ZONES_LIST = [
  'বগুড়া সদর',
  'শেরপুর জোন',
  'জয়পুরহাট জোন',
  'মহাস্থানগড়',
];

const INITIAL_BUYER_SETTINGS = {
  'প্রাণ এগ্রো লিমিটেড': {
    quotaLimit: 300,
    purchasedQty: 50,
    boothFunds: 220000,
    shippingMode: 'shared',
    allowedZones: ['বগুড়া সদর', 'শেরপুর জোন', 'জয়পুরহাট জোন'],
    buyingPaused: false,
  },
  'আকিজ ফুড অ্যান্ড বেভারেজ': {
    quotaLimit: 400,
    purchasedQty: 80,
    boothFunds: 310000,
    shippingMode: 'shared',
    allowedZones: ['বগুড়া সদর', 'শেরপুর জোন'],
    buyingPaused: false,
  },
  'বসুন্ধরা ফুড': {
    quotaLimit: 200,
    purchasedQty: 35,
    boothFunds: 165000,
    shippingMode: 'own',
    allowedZones: ['বগুড়া সদর', 'জয়পুরহাট জোন', 'মহাস্থানগড়'],
    buyingPaused: false,
  },
  'স্বপ্ন সুপারশপ সোর্সিং': {
    quotaLimit: 150,
    purchasedQty: 20,
    boothFunds: 120000,
    shippingMode: 'shared',
    allowedZones: ['বগুড়া সদর', 'মহাস্থানগড়'],
    buyingPaused: false,
  },
};

const INITIAL_BUYING_LEDGER = [
  {
    id: 'BUY-901',
    buyerName: 'প্রাণ এগ্রো লিমিটেড',
    cropName: 'ধান',
    variety: 'মিনিকেট',
    aiGrade: 'Grade A',
    quantity: 20,
    unit: 'মণ',
    unitPrice: 1470,
    totalAmount: 29400,
    farmerName: 'মোঃ আব্দুল করিম',
    boothCode: 'BOG-04',
    zone: 'বগুড়া সদর',
    shippingMode: 'shared',
    truckAssigned: 'TRK-DHK-9042 (শেয়ার্ড)',
    timestamp: 'সকাল ১০:১৫',
  },
  {
    id: 'BUY-902',
    buyerName: 'আকিজ ফুড অ্যান্ড বেভারেজ',
    cropName: 'আলু',
    variety: 'ডায়মন্ড',
    aiGrade: 'Grade A',
    quantity: 80,
    unit: 'মণ',
    unitPrice: 870,
    totalAmount: 69600,
    farmerName: 'মোঃ রফিকুল ইসলাম',
    boothCode: 'BOG-02',
    zone: 'শেরপুর জোন',
    shippingMode: 'shared',
    truckAssigned: 'TRK-DHK-9042 (শেয়ার্ড)',
    timestamp: 'সকাল ১১:০৫',
  },
  {
    id: 'BUY-903',
    buyerName: 'বসুন্ধরা ফুড',
    cropName: 'সরিষা',
    variety: 'বারি সরিষা-১৪',
    aiGrade: 'Grade A+',
    quantity: 35,
    unit: 'মণ',
    unitPrice: 3390,
    totalAmount: 118650,
    farmerName: 'মোছাঃ আমেনা বেগম',
    boothCode: 'JOY-01',
    zone: 'জয়পুরহাট জোন',
    shippingMode: 'own',
    truckAssigned: null,
    timestamp: 'দুপুর ১২:২০',
  },
  {
    id: 'BUY-904',
    buyerName: 'প্রাণ এগ্রো লিমিটেড',
    cropName: 'ধান',
    variety: 'বিআর-২৮',
    aiGrade: 'Grade A+',
    quantity: 30,
    unit: 'মণ',
    unitPrice: 1620,
    totalAmount: 48600,
    farmerName: 'মোঃ সাইফুল ইসলাম',
    boothCode: 'BOG-04',
    zone: 'বগুড়া সদর',
    shippingMode: 'shared',
    truckAssigned: null,
    timestamp: 'দুপুর ১:১০',
  },
];

function buildInitialBuyerPrices() {
  const prices = {};
  BUYER_COMPANIES.forEach((buyer, bIdx) => {
    prices[buyer] = {};
    CROP_CATALOG.forEach((crop) => {
      prices[buyer][crop.key] = {};
      crop.varieties.forEach((variety, vIdx) => {
        prices[buyer][crop.key][variety] = {};
        const varietyOffset = vIdx * 35;
        const buyerOffset = (bIdx % 2 === 0 ? 25 : -10) + bIdx * 10;
        AI_GRADES.forEach((grade) => {
          const raw = (crop.basePrice + varietyOffset + buyerOffset) * grade.multiplier;
          prices[buyer][crop.key][variety][grade.id] = Math.round(raw / 10) * 10;
        });
      });
    });
  });
  return prices;
}

const INITIAL_AUCTION_LOTS = [
  {
    id: 'LOT-BOG-101',
    crop: 'মিনিকেট ধান (উন্নত মান)',
    cropKey: 'rice',
    farmerName: 'মোঃ আব্দুল করিম',
    farmerId: 'FRM-BOG-402',
    farmerPhone: '০১৭১১-২৩৪৫৬৭',
    boothCode: 'BOG-04 (বগুড়া সদর)',
    zone: 'বগুড়া সদর',
    weightSacks: 50,
    weightUnit: 'বস্তা',
    aiGrade: 'Grade A',
    aiScore: 95,
    moisture: '১২.২%',
    aiFairPrice: 1460,
    currentBid: 1500,
    leadingBuyer: 'প্রাণ এগ্রো লিমিটেড',
    timeLeftSeconds: 1845,
    status: 'বিক্রয়ের জন্য উন্মুক্ত',
    bidsCount: 7,
  },
  {
    id: 'LOT-BOG-102',
    crop: 'ডায়মন্ড আলু (রপ্তানি যোগ্য)',
    cropKey: 'potato',
    farmerName: 'মোঃ রফিকুল ইসলাম',
    farmerId: 'FRM-BOG-518',
    farmerPhone: '০১৮১২-৯৮৭৬৫৪',
    boothCode: 'BOG-02 (শেরপুর জোন)',
    zone: 'বগুড়া সদর',
    weightSacks: 80,
    weightUnit: 'বস্তা',
    aiGrade: 'Grade A',
    aiScore: 93,
    moisture: '১৪.০%',
    aiFairPrice: 890,
    currentBid: 940,
    leadingBuyer: 'আকিজ ফুড অ্যান্ড বেভারেজ',
    timeLeftSeconds: 2640,
    status: 'বিক্রয়ের জন্য উন্মুক্ত',
    bidsCount: 5,
  },
  {
    id: 'LOT-JOY-205',
    crop: 'বারি সরিষা-১৪ (খাঁটি তেলবীজ)',
    cropKey: 'mustard',
    farmerName: 'মোছাঃ আমেনা বেগম',
    farmerId: 'FRM-JOY-119',
    farmerPhone: '০১৯১৫-৪৫৬৭৮৯',
    boothCode: 'JOY-01 (জয়পুরহাট সদর)',
    zone: 'জয়পুরহাট জোন',
    weightSacks: 35,
    weightUnit: 'বস্তা',
    aiGrade: 'Grade A+',
    aiScore: 97,
    moisture: '৯.৮%',
    aiFairPrice: 3150,
    currentBid: 3260,
    leadingBuyer: 'বসুন্ধরা ফুড',
    timeLeftSeconds: 1120,
    status: 'বিক্রয়ের জন্য উন্মুক্ত',
    bidsCount: 9,
  },
  {
    id: 'LOT-JOY-208',
    crop: 'দেশি তাজা সবজি (পটল ও করলা)',
    cropKey: 'veggie',
    farmerName: 'শ্রী সুমন চন্দ্র দাস',
    farmerId: 'FRM-JOY-204',
    farmerPhone: '০১৭২২-৬৫৪৩২১',
    boothCode: 'JOY-03 (আক্কেলপুর)',
    zone: 'জয়পুরহাট জোন',
    weightSacks: 20,
    weightUnit: 'ক্রেট',
    aiGrade: 'Grade A',
    aiScore: 91,
    moisture: '৮৮.৫% তাজা',
    aiFairPrice: 1220,
    currentBid: 1280,
    leadingBuyer: 'স্বপ্ন সুপারশপ সোর্সিং',
    timeLeftSeconds: 780,
    status: 'বিক্রয়ের জন্য উন্মুক্ত',
    bidsCount: 4,
  },
];

const INITIAL_QR_TAGS = [
  {
    qrId: 'QR-BP-8801',
    buyerName: 'প্রাণ এগ্রো লিমিটেড',
    buyerId: 'BYR-01',
    bagColorName: 'সবুজ ব্যাগ',
    bagColorHex: '#059669',
    bagType: 'ব্যাগ',
    quantity: 20,
    crop: 'মিনিকেট ধান',
    farmerName: 'মোঃ আব্দুল করিম',
    farmerId: 'FRM-BOG-402',
    boothCode: 'BOG-04',
    aiGrade: 'Grade A (৯৫%)',
    route: 'বগুড়া সদর → ঢাকা (গাজীপুর হাব)',
    timestamp: 'আজ, সকাল ১০:১৫',
    status: 'ট্রাকে লোড সম্পন্ন',
  },
  {
    qrId: 'QR-BP-8802',
    buyerName: 'আকিজ ফুড অ্যান্ড বেভারেজ',
    buyerId: 'BYR-02',
    bagColorName: 'নীল ক্রেট',
    bagColorHex: '#2563EB',
    bagType: 'ক্রেট',
    quantity: 80,
    crop: 'ডায়মন্ড আলু',
    farmerName: 'মোঃ রফিকুল ইসলাম',
    farmerId: 'FRM-BOG-518',
    boothCode: 'BOG-02',
    aiGrade: 'Grade A (৯৩%)',
    route: 'বগুড়া সদর → চট্টগ্রাম বন্দর হাব',
    timestamp: 'আজ, সকাল ১১:০৫',
    status: 'যাত্রাপথে (সিরাজগঞ্জ)',
  },
];

const INITIAL_FARMER_SALES = [
  {
    id: 'SALE-701',
    crop: 'মিনিকেট ধান',
    quantity: '২০ বস্তা',
    amount: 30000,
    buyer: 'প্রাণ এগ্রো লিমিটেড',
    boothCode: 'BOG-04',
    mfsMethod: 'বিকাশ (০১৭১১-XXX৫৬৭)',
    otp: '1234',
    stage: 2,
    date: 'আজ, দুপুর ১২:১০',
  },
  {
    id: 'SALE-698',
    crop: 'ডায়মন্ড আলু',
    quantity: '১৫ বস্তা',
    amount: 14100,
    buyer: 'আকিজ ফুড অ্যান্ড বেভারেজ',
    boothCode: 'BOG-02',
    mfsMethod: 'নগদ (০১৭১১-XXX৫৬৭)',
    otp: '5678',
    stage: 4,
    date: 'গতকাল, বিকাল ৪:৩০',
  },
];

const INITIAL_VOICE_NOTES = [
  {
    id: 'VN-301',
    senderName: 'মোঃ আব্দুল করিম (কৃষক)',
    senderRole: 'কৃষক',
    zone: 'বগুড়া সদর (বুথ BOG-04)',
    topic: 'বড় লট বিক্রি',
    durationSec: 18,
    transcript:
      'আসসালামু আলাইকুম ভাই, আমার ৫০ বস্তা মিনিকেট ধান আছে। আজকে প্রাণ কোম্পানির রেটটা একটু যাচাই করে দেবেন?',
    timestamp: '১০ মিনিট আগে',
    resolved: false,
    bars: [35, 70, 50, 90, 60, 80, 45, 75, 95, 55, 40, 85, 65, 50, 70, 30],
  },
  {
    id: 'VN-302',
    senderName: 'তানভীর আহমেদ (বুথ প্রতিনিধি)',
    senderRole: 'বুথ প্রতিনিধি',
    zone: 'শেরপুর বুথ (BOG-02)',
    topic: 'বুথ সহায়তা',
    durationSec: 24,
    transcript:
      'স্যার, শেরপুর বুথে আজ আলুর প্রচুর চাপ। অতিরিক্ত ৫০টি নীল ক্রেট ও একটি শেয়ার্ড ট্রাক স্লট দ্রুত লাগবে।',
    timestamp: '২৮ মিনিট আগে',
    resolved: false,
    bars: [45, 65, 85, 40, 75, 90, 55, 60, 80, 50, 70, 95, 45, 60, 40, 55],
  },
  {
    id: 'VN-303',
    senderName: 'মোছাঃ আমেনা বেগম (কৃষক)',
    senderRole: 'কৃষক',
    zone: 'জয়পুরহাট সদর (JOY-01)',
    topic: 'দর যাচাই',
    durationSec: 14,
    transcript:
      'সরিষার AI গ্রেড A+ আসছে। বসুন্ধরা ফুড ৩,২৬০ টাকা বলছে, আমি কি এখনই লক করব?',
    timestamp: '১ ঘণ্টা আগে',
    resolved: true,
    bars: [30, 55, 75, 65, 85, 50, 45, 70, 60, 80, 40, 65, 55, 75, 45, 35],
  },
];

const INITIAL_BOOTHS_AND_AGENTS = [
  {
    id: 'BOG-04',
    name: 'বগুড়া সদর মেইন বুথ',
    repName: 'সাজ্জাদ হোসেন (বেতনভুক্ত)',
    type: 'স্থায়ী বুথ',
    activeLots: 14,
    fieldLeads: 42,
    cashHandling: '০ টাকা (সম্পূর্ণ Escrow)',
    status: 'সক্রিয়',
  },
  {
    id: 'BOG-02',
    name: 'শেরপুর কালেকশন পয়েন্ট',
    repName: 'তানভীর আহমেদ (বেতনভুক্ত)',
    type: 'স্থায়ী বুথ',
    activeLots: 11,
    fieldLeads: 35,
    cashHandling: '০ টাকা (সম্পূর্ণ Escrow)',
    status: 'সক্রিয়',
  },
  {
    id: 'AGT-19',
    name: 'মহাস্থানগড় পিক-সিজন ইউনিট',
    repName: 'মাহমুদুল হাসান (সিজনাল এজেন্ট)',
    type: 'টেম্পোরারি এজেন্ট (কমিশন)',
    activeLots: 0,
    fieldLeads: 29,
    cashHandling: '০ টাকা (শুধু লিড সংগ্রহ)',
    status: 'সক্রিয়',
  },
  {
    id: 'JOY-01',
    name: 'জয়পুরহাট সদর হাব',
    repName: 'নুসরাত জাহান (বেতনভুক্ত)',
    type: 'স্থায়ী বুথ',
    activeLots: 8,
    fieldLeads: 24,
    cashHandling: '০ টাকা (সম্পূর্ণ Escrow)',
    status: 'সক্রিয়',
  },
];

const INITIAL_EVENTS = [
  {
    id: 'EVT-01',
    title: 'বগুড়া সিজনাল মেগা বিডিং ফেয়ার — ২০২৬',
    type: 'মেগা ফেয়ার (ধান, আলু, সরিষা)',
    sponsor: 'এসিআই এগ্রিবিজনেস ও প্রাণ এগ্রো',
    location: 'বগুড়া সদর ও শেরপুর জোন',
    date: 'আগামী শুক্রবার, সকাল ৯:০০',
    targetVolume: '৫,০০০ বস্তা',
    active: true,
  },
  {
    id: 'EVT-02',
    title: 'দৈনিক তাজা সবজি মাইক্রো ইভেন্ট',
    type: 'মাইক্রো ইভেন্ট (তাৎক্ষণিক অকশন ও ট্রাক)',
    sponsor: 'স্বপ্ন ও মীনা বাজার সোর্সিং',
    location: 'মহাস্থানগড় ও আক্কেলপুর বুথ',
    date: 'প্রতিদিন বিকাল ৪:০০ - ৬:০০',
    targetVolume: '৪৫০ ক্রেট',
    active: true,
  },
];

const INITIAL_ACTIVITY_LOG = [
  {
    id: 'ACT-1',
    role: 'বায়ার',
    text: 'প্রাণ এগ্রো লিমিটেড LOT-BOG-101-এ ৳ ১,৫০০/মণ বিড করেছে',
    time: '২ মিনিট আগে',
  },
  {
    id: 'ACT-2',
    role: 'বুথ',
    text: 'BOG-04 বুথ থেকে ২০টি সবুজ ব্যাগের QR-BP-8801 ট্যাগ তৈরি হয়েছে',
    time: '১৫ মিনিট আগে',
  },
  {
    id: 'ACT-3',
    role: 'কৃষক',
    text: 'মোঃ আব্দুল করিম হেড রেপের কাছে ভয়েস মেসেজ পাঠিয়েছেন',
    time: '১৮ মিনিট আগে',
  },
];

export function BepariProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null); // null => 1-Click Login Page
  const [activeView, setActiveView] = useState('blueprint');
  const [headSubView, setHeadSubView] = useState('trucks'); // trucks | voice_events
  const [theme, setTheme] = useState('harvest'); // harvest | dark | teal
  const [auctionLots, setAuctionLots] = useState(INITIAL_AUCTION_LOTS);
  const [qrTags, setQrTags] = useState(INITIAL_QR_TAGS);
  const [farmerSales, setFarmerSales] = useState(INITIAL_FARMER_SALES);
  const [voiceNotes, setVoiceNotes] = useState(INITIAL_VOICE_NOTES);
  const [boothsAndAgents] = useState(INITIAL_BOOTHS_AND_AGENTS);
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [preferredZone, setPreferredZone] = useState('বগুড়া সদর');
  const [activityLog, setActivityLog] = useState(INITIAL_ACTIVITY_LOG);
  const [buyerPrices, setBuyerPrices] = useState(() => buildInitialBuyerPrices());
  const [buyerSettings, setBuyerSettings] = useState(INITIAL_BUYER_SETTINGS);
  const [buyingLedger, setBuyingLedger] = useState(INITIAL_BUYING_LEDGER);

  const [truckShare, setTruckShare] = useState({
    truckId: 'TRK-DHK-9042',
    route: 'বগুড়া → ঢাকা → চট্টগ্রাম',
    capacity: 100,
    buyerA: {
      name: 'আকিজ ফুড অ্যান্ড বেভারেজ',
      sacks: 80,
      destination: 'চট্টগ্রাম',
      colorHex: '#2563EB',
    },
    buyerB: null,
  });

  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const pushActivity = useCallback((role, text) => {
    setActivityLog((prev) => [
      { id: `ACT-${Date.now()}`, role, text, time: 'এইমাত্র' },
      ...prev.slice(0, 14),
    ]);
  }, []);

  const addToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setAuctionLots((prev) =>
        prev.map((lot) => ({
          ...lot,
          timeLeftSeconds: lot.timeLeftSeconds > 1 ? lot.timeLeftSeconds - 1 : 1800,
        }))
      );
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const placeBid = useCallback(
    (lotId, increment = 20, buyerName = 'প্রাণ এগ্রো লিমিটেড') => {
      setAuctionLots((prev) =>
        prev.map((lot) => {
          if (lot.id !== lotId) return lot;
          return {
            ...lot,
            currentBid: lot.currentBid + increment,
            leadingBuyer: buyerName,
            bidsCount: lot.bidsCount + 1,
          };
        })
      );
      pushActivity('বায়ার', `${buyerName} ${lotId} লটে +৳${increment} বিড বাড়িয়েছে`);
      addToast(`সফলভাবে +৳ ${increment} বিড করা হয়েছে! (${buyerName})`, 'success');
    },
    [addToast, pushActivity]
  );

  const publishLot = useCallback(
    (newLotData) => {
      const lotId = `LOT-BOG-${Math.floor(110 + Math.random() * 880)}`;
      const farmerId = `FRM-BOG-${Math.floor(600 + Math.random() * 390)}`;
      const lot = {
        id: lotId,
        crop: newLotData.crop,
        cropKey: newLotData.cropKey || 'rice',
        farmerName: newLotData.farmerName,
        farmerId,
        farmerPhone: newLotData.farmerPhone,
        boothCode: 'BOG-04 (বগুড়া সদর)',
        zone: 'বগুড়া সদর',
        weightSacks: Number(newLotData.weightSacks),
        weightUnit: 'বস্তা',
        aiGrade: newLotData.aiGrade || 'Grade A',
        aiScore: newLotData.aiScore || 94,
        moisture: newLotData.moisture || '১২.০%',
        aiFairPrice: Number(newLotData.aiFairPrice),
        currentBid: Number(newLotData.aiFairPrice),
        leadingBuyer: 'বিডিং চলমান',
        timeLeftSeconds: 2400,
        status: 'বিক্রয়ের জন্য উন্মুক্ত',
        bidsCount: 1,
      };
      setAuctionLots((prev) => [lot, ...prev]);
      setFarmerSales((prev) => [
        {
          id: `SALE-${Math.floor(710 + Math.random() * 200)}`,
          crop: newLotData.crop,
          quantity: `${newLotData.weightSacks} বস্তা`,
          amount: Number(newLotData.weightSacks) * Number(newLotData.aiFairPrice),
          buyer: 'লাইভ অকশন চলমান',
          boothCode: 'BOG-04',
          mfsMethod: `বিকাশ (${newLotData.farmerPhone})`,
          otp: '1234',
          stage: 1,
          date: 'এইমাত্র',
        },
        ...prev,
      ]);
      pushActivity('বুথ', `নতুন লট ${lotId} (${newLotData.crop}) লাইভ অকশনে প্রকাশিত হয়েছে`);
      addToast(`নতুন লট (${lotId}) সফলভাবে B2B লাইভ অকশনে প্রকাশিত হয়েছে!`, 'success');
      return lot;
    },
    [addToast, pushActivity]
  );

  const generateQrTag = useCallback(
    ({
      buyerName,
      buyerId,
      bagColorName,
      bagColorHex,
      bagType,
      quantity,
      crop,
      farmerName,
      farmerId,
      boothCode,
      aiGrade,
      route,
    }) => {
      const qrId = `QR-BP-${Math.floor(8810 + Math.random() * 1180)}`;
      const newTag = {
        qrId,
        buyerName,
        buyerId,
        bagColorName,
        bagColorHex,
        bagType,
        quantity: Number(quantity),
        crop,
        farmerName,
        farmerId,
        boothCode,
        aiGrade,
        route,
        timestamp: 'এইমাত্র',
        status: 'QR ট্যাগ যুক্ত ও রেডি',
      };
      setQrTags((prev) => [newTag, ...prev]);
      setFarmerSales((prev) =>
        prev.map((sale, idx) => (idx === 0 && sale.stage < 2 ? { ...sale, stage: 2 } : sale))
      );
      pushActivity('বুথ', `${buyerName}-এর জন্য ${qrId} (${bagColorName}) জেনারেট হয়েছে`);
      addToast(`QR ট্যাগ (${qrId}) জেনারেট হয়েছে — ${buyerName} (${bagColorName})`, 'info');
      return newTag;
    },
    [addToast, pushActivity]
  );

  const releaseOtpPayout = useCallback(
    (saleId, enteredOtp) => {
      const target = farmerSales.find((s) => s.id === saleId);
      if (!target) return false;
      if (enteredOtp !== target.otp && enteredOtp !== '1234') {
        addToast('ভুল OTP! অনুগ্রহ করে কৃষকের মোবাইলের সঠিক OTP (1234) দিন।', 'error');
        return false;
      }
      setFarmerSales((prev) =>
        prev.map((sale) => (sale.id === saleId ? { ...sale, stage: 4 } : sale))
      );
      pushActivity('বুথ', `${saleId} OTP ভেরিফাইড হয়ে কৃষকের MFS-এ টাকা রিলিজ হয়েছে`);
      addToast(`OTP ভেরিফাইড! ${target.mfsMethod}-এ সরাসরি টাকা পাঠানো হয়েছে।`, 'success');
      return true;
    },
    [farmerSales, addToast, pushActivity]
  );

  const sendVoiceNote = useCallback(
    ({ senderName, zone, topic, transcript }) => {
      const newNote = {
        id: `VN-${Math.floor(310 + Math.random() * 680)}`,
        senderName: senderName || 'মোঃ আব্দুল করিম (কৃষক)',
        senderRole: 'কৃষক',
        zone: zone || 'বগুড়া সদর (বুথ BOG-04)',
        topic: topic || 'দর যাচাই',
        durationSec: Math.floor(12 + Math.random() * 15),
        transcript:
          transcript ||
          `হ্যালো হেড রিপ্রেজেন্টেটিভ ভাই, ${topic} বিষয়ে একটু জরুরি সাহায্য দরকার। অনুগ্রহ করে কলব্যাক করবেন।`,
        timestamp: 'এইমাত্র',
        resolved: false,
        bars: Array.from({ length: 16 }, () => Math.floor(30 + Math.random() * 65)),
      };
      setVoiceNotes((prev) => [newNote, ...prev]);
      pushActivity('কৃষক', `হেড রেপ ইনবক্সে নতুন ভয়েস নোট (${topic}) পাঠানো হয়েছে`);
      addToast('ভয়েস মেসেজ সরাসরি জোনাল হেড রিপ্রেজেন্টেটিভের ইনবক্সে পাঠানো হয়েছে!', 'success');
      return newNote;
    },
    [addToast, pushActivity]
  );

  const resolveVoiceNote = useCallback(
    (noteId) => {
      setVoiceNotes((prev) =>
        prev.map((vn) => (vn.id === noteId ? { ...vn, resolved: true } : vn))
      );
      pushActivity('হেড রেপ', `ভয়েস নোট ${noteId} সমাধান হিসেবে চিহ্নিত হয়েছে`);
      addToast('ভয়েস মেসেজটি সমাধান হিসেবে চিহ্নিত করা হয়েছে।', 'info');
    },
    [addToast, pushActivity]
  );

  const toggleEventStatus = useCallback(
    (eventId) => {
      setEvents((prev) =>
        prev.map((ev) => (ev.id === eventId ? { ...ev, active: !ev.active } : ev))
      );
      addToast('ইভেন্টের স্ট্যাটাস আপডেট করা হয়েছে।', 'info');
    },
    [addToast]
  );

  const createEvent = useCallback(
    (eventData) => {
      const newEvt = {
        id: `EVT-${Math.floor(10 + Math.random() * 89)}`,
        ...eventData,
        active: true,
      };
      setEvents((prev) => [newEvt, ...prev]);
      pushActivity('হেড রেপ', `নতুন ইভেন্ট "${eventData.title}" চালু হয়েছে`);
      addToast(`নতুন ইভেন্ট "${eventData.title}" চালু করা হয়েছে!`, 'success');
    },
    [addToast, pushActivity]
  );

  const bookSharedTruckSpace = useCallback(() => {
    if (truckShare.buyerB) {
      addToast('এই ট্রাকটি ইতিমধ্যেই ১০০% পূর্ণ হয়ে গেছে।', 'info');
      return;
    }
    setTruckShare((prev) => ({
      ...prev,
      buyerB: {
        name: 'প্রাণ এগ্রো লিমিটেড',
        sacks: 20,
        destination: 'ঢাকা',
        savings: 6500,
        colorHex: '#059669',
      },
    }));
    const qrId = `QR-BP-${Math.floor(8900 + Math.random() * 999)}`;
    setQrTags((prev) => [
      {
        qrId,
        buyerName: 'প্রাণ এগ্রো লিমিটেড (Shared ২০%)',
        buyerId: 'BYR-01',
        bagColorName: 'সবুজ ব্যাগ (শেয়ার্ড)',
        bagColorHex: '#059669',
        bagType: 'ব্যাগ',
        quantity: 20,
        crop: 'মিনিকেট ধান',
        farmerName: 'মোঃ আব্দুল করিম',
        farmerId: 'FRM-BOG-402',
        boothCode: 'BOG-04',
        aiGrade: 'Grade A (৯৫%)',
        route: 'বগুড়া সদর → ঢাকা (ট্রাক TRK-DHK-9042)',
        timestamp: 'এইমাত্র',
        status: 'শেয়ার্ড ট্রাকে যুক্ত',
      },
      ...prev,
    ]);
    pushActivity('বায়ার', `২০% শেয়ার্ড ট্রাক স্পেস বুক সম্পন্ন ও ${qrId} তৈরি হয়েছে`);
    addToast('২০% ট্রাক স্পেস বুক সম্পন্ন! ৳ ৬,৫০০ সাশ্রয় ও নতুন QR ট্যাগ তৈরি হয়েছে।', 'success');
  }, [truckShare.buyerB, addToast, pushActivity]);

  const switchSourcingZone = useCallback(
    (zoneName) => {
      setPreferredZone(zoneName);
      pushActivity('বায়ার', `সোর্সিং জোন পরিবর্তন করে "${zoneName}" করা হয়েছে`);
      addToast(`সোর্সিং জোন পরিবর্তন করে "${zoneName}" নির্বাচন করা হয়েছে।`, 'success');
    },
    [addToast, pushActivity]
  );

  // Business Owner updates procurement price by Crop + Variety + Grade
  const updateBuyerPrice = useCallback(
    (buyerName, cropKey, variety, gradePrices) => {
      setBuyerPrices((prev) => ({
        ...prev,
        [buyerName]: {
          ...prev[buyerName],
          [cropKey]: {
            ...prev[buyerName]?.[cropKey],
            [variety]: {
              ...prev[buyerName]?.[cropKey]?.[variety],
              ...gradePrices,
            },
          },
        },
      }));
      const cropObj = CROP_CATALOG.find((c) => c.key === cropKey);
      pushActivity(
        'বায়ার',
        `${buyerName} "${cropObj?.name || cropKey} (${variety})" এর গ্রেডভিত্তিক ক্রয়মূল্য আপডেট করেছে`
      );
      addToast(`${buyerName}-এর ${variety} ক্রয়মূল্য সফলভাবে আপডেট হয়েছে!`, 'success');
    },
    [addToast, pushActivity]
  );

  const loginAsRole = useCallback(
    (role, buyerCompany = BUYER_COMPANIES[0]) => {
      const roleNames = {
        blueprint: 'সিস্টেম অ্যাডমিন (বিজনেস মডেল)',
        farmer: 'মোঃ আব্দুল করিম (কৃষক)',
        booth: 'সাজ্জাদ হোসেন (বুথ BOG-04)',
        head: 'জোনাল হেড রিপ্রেজেন্টেটিভ',
        buyer: buyerCompany,
      };
      setCurrentUser({
        role,
        name: roleNames[role] || role,
        buyerCompany: role === 'buyer' ? buyerCompany : null,
      });
      setActiveView(role);
      if (role === 'head') {
        setHeadSubView('trucks');
      }
      addToast(`স্বাগতম! ${roleNames[role]} হিসেবে লগইন সম্পন্ন হয়েছে।`, 'success');
    },
    [addToast]
  );

  const logout = useCallback(() => {
    setCurrentUser(null);
    addToast('সফলভাবে লগআউট হয়েছে। অন্য রোল নির্বাচন করুন।', 'info');
  }, [addToast]);

  const updateBuyerQuota = useCallback(
    (buyerName, newLimit) => {
      setBuyerSettings((prev) => ({
        ...prev,
        [buyerName]: {
          ...prev[buyerName],
          quotaLimit: Number(newLimit),
        },
      }));
      pushActivity('বায়ার', `${buyerName} ক্রয় কোটা ${newLimit} মণ/ক্রেট সেট করেছে`);
      addToast(`${buyerName}-এর ক্রয় সীমা (${newLimit}) আপডেট হয়েছে!`, 'success');
    },
    [addToast, pushActivity]
  );

  const sendFundsToBooth = useCallback(
    (buyerName, amount) => {
      const numericAmount = Number(amount);
      if (!numericAmount || numericAmount <= 0) return;
      setBuyerSettings((prev) => ({
        ...prev,
        [buyerName]: {
          ...prev[buyerName],
          boothFunds: (prev[buyerName]?.boothFunds || 0) + numericAmount,
        },
      }));
      pushActivity(
        'বায়ার',
        `${buyerName} বুথ এজেন্টকে পণ্য কেনার জন্য ৳${numericAmount.toLocaleString('en-IN')} পাঠিয়েছে`
      );
      addToast(`বুথ এজেন্টের Escrow-তে ৳${numericAmount.toLocaleString('en-IN')} পাঠানো হয়েছে!`, 'success');
    },
    [addToast, pushActivity]
  );

  const updateBuyerShippingMode = useCallback(
    (buyerName, mode) => {
      setBuyerSettings((prev) => ({
        ...prev,
        [buyerName]: {
          ...prev[buyerName],
          shippingMode: mode,
        },
      }));
      const label = mode === 'shared' ? 'শেয়ার্ড শিপিং (৩৫% সাশ্রয়)' : 'নিজস্ব শিপিং';
      pushActivity('বায়ার', `${buyerName} শিপিং মোড "${label}" আপডেট করেছে`);
      addToast(`শিপিং মোড "${label}" সেট করা হয়েছে।`, 'info');
    },
    [addToast, pushActivity]
  );

  const toggleBuyerAllowedZone = useCallback(
    (buyerName, zone) => {
      setBuyerSettings((prev) => {
        const currentZones = prev[buyerName]?.allowedZones || [];
        const exists = currentZones.includes(zone);
        const nextZones = exists
          ? currentZones.filter((z) => z !== zone)
          : [...currentZones, zone];
        return {
          ...prev,
          [buyerName]: {
            ...prev[buyerName],
            allowedZones: nextZones,
          },
        };
      });
      addToast(`"${zone}" জোন সোর্সিং সেটিংস আপডেট হয়েছে।`, 'info');
    },
    [addToast]
  );

  const toggleBuyerBuyingPaused = useCallback(
    (buyerName) => {
      setBuyerSettings((prev) => {
        const nextPaused = !prev[buyerName]?.buyingPaused;
        pushActivity(
          'বায়ার',
          `${buyerName} বুথ প্রতিনিধির পণ্য কেনা ${nextPaused ? 'স্থগিত (STOP)' : 'পুনরায় চালু'} করেছে`
        );
        addToast(
          nextPaused
            ? `${buyerName}-এর নামে বুথ থেকে পণ্য কেনা থামানো হয়েছে!`
            : `${buyerName}-এর নামে পণ্য কেনা পুনরায় চালু করা হয়েছে।`,
          nextPaused ? 'error' : 'success'
        );
        return {
          ...prev,
          [buyerName]: {
            ...prev[buyerName],
            buyingPaused: nextPaused,
          },
        };
      });
    },
    [addToast, pushActivity]
  );

  const assignTruckToPurchase = useCallback(
    (ledgerId, truckLabel) => {
      setBuyingLedger((prev) =>
        prev.map((item) =>
          item.id === ledgerId ? { ...item, truckAssigned: truckLabel } : item
        )
      );
      pushActivity('হেড রেপ', `${ledgerId} ক্রয়ের জন্য ট্রাক "${truckLabel}" অ্যাসাইন করা হয়েছে`);
      addToast(`সফলভাবে ট্রাক (${truckLabel}) অ্যাসাইন করা হয়েছে!`, 'success');
    },
    [addToast, pushActivity]
  );

  // Booth Rep sells directly to a selected Business Owner based on Crop + Variety + AI Grade + Quantity
  const sellToBuyerFromBooth = useCallback(
    ({ farmerName, farmerPhone, cropName, variety, aiGrade, buyerName, unitPrice, quantity, unit }) => {
      const qtyNum = Number(quantity);
      const totalAmount = Number(unitPrice) * qtyNum;
      const settings = buyerSettings[buyerName];
      const currentBoothZone = 'বগুড়া সদর';

      if (settings?.buyingPaused) {
        addToast(`${buyerName} সাময়িকভাবে পণ্য কেনা বন্ধ রেখেছে!`, 'error');
        return null;
      }
      if (settings && !settings.allowedZones.includes(currentBoothZone)) {
        addToast(`${buyerName} "${currentBoothZone}" জোন থেকে কেনা অনুমোদন করেনি!`, 'error');
        return null;
      }
      if (settings && settings.purchasedQty + qtyNum > settings.quotaLimit) {
        addToast(`${buyerName}-এর নির্ধারিত ক্রয় কোটা (${settings.quotaLimit}) অতিক্রম করেছে!`, 'error');
        return null;
      }
      if (settings && totalAmount > settings.boothFunds) {
        addToast(`${buyerName}-এর বুথ তহবিলে পর্যাপ্ত টাকা নেই!`, 'error');
        return null;
      }

      setBuyerSettings((prev) => ({
        ...prev,
        [buyerName]: {
          ...prev[buyerName],
          purchasedQty: (prev[buyerName]?.purchasedQty || 0) + qtyNum,
          boothFunds: Math.max(0, (prev[buyerName]?.boothFunds || 0) - totalAmount),
        },
      }));

      const saleId = `SALE-${Math.floor(720 + Math.random() * 250)}`;
      const newSale = {
        id: saleId,
        crop: `${cropName} (${variety}) — ${aiGrade}`,
        quantity: `${qtyNum} ${unit}`,
        amount: totalAmount,
        buyer: buyerName,
        boothCode: 'BOG-04',
        mfsMethod: `বিকাশ (${farmerPhone})`,
        otp: '1234',
        stage: 2,
        date: 'এইমাত্র',
      };
      setFarmerSales((prev) => [newSale, ...prev]);

      const ledgerEntry = {
        id: `BUY-${Math.floor(910 + Math.random() * 89)}`,
        buyerName,
        cropName,
        variety,
        aiGrade,
        quantity: qtyNum,
        unit,
        unitPrice: Number(unitPrice),
        totalAmount,
        farmerName,
        boothCode: 'BOG-04',
        zone: currentBoothZone,
        shippingMode: settings?.shippingMode || 'shared',
        truckAssigned: null,
        timestamp: 'এইমাত্র',
      };
      setBuyingLedger((prev) => [ledgerEntry, ...prev]);

      pushActivity(
        'বুথ',
        `${farmerName}-এর ${qtyNum} ${unit} ${variety} (${aiGrade}) ${buyerName}-এর নামে কেনা হয়েছে`
      );
      addToast(
        `ক্রয় সম্পন্ন! ${buyerName}-এর নামে ${qtyNum} ${unit} (${aiGrade}) মোট ৳${totalAmount.toLocaleString('en-IN')}-এ লক হয়েছে।`,
        'success'
      );
      return newSale;
    },
    [buyerSettings, addToast, pushActivity]
  );

  return (
    <BepariContext.Provider
      value={{
        currentUser,
        loginAsRole,
        logout,
        headSubView,
        setHeadSubView,
        activeView,
        setActiveView,
        theme,
        setTheme,
        auctionLots,
        placeBid,
        publishLot,
        qrTags,
        generateQrTag,
        farmerSales,
        releaseOtpPayout,
        voiceNotes,
        sendVoiceNote,
        resolveVoiceNote,
        boothsAndAgents,
        events,
        toggleEventStatus,
        createEvent,
        truckShare,
        bookSharedTruckSpace,
        preferredZone,
        switchSourcingZone,
        buyerPrices,
        updateBuyerPrice,
        buyerSettings,
        updateBuyerQuota,
        sendFundsToBooth,
        updateBuyerShippingMode,
        toggleBuyerAllowedZone,
        toggleBuyerBuyingPaused,
        buyingLedger,
        assignTruckToPurchase,
        sellToBuyerFromBooth,
        activityLog,
        toasts,
        addToast,
      }}
    >
      {children}
    </BepariContext.Provider>
  );
}

export function useBepari() {
  const ctx = useContext(BepariContext);
  if (!ctx) throw new Error('useBepari must be used inside BepariProvider');
  return ctx;
}
