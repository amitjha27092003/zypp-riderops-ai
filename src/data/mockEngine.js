export const HUB_MODES = {
  owned: {
    id: 'owned',
    label: '🏢 Zypp Hub — Noida Sec-62 (Flagship)',
    shortLabel: '🏢 Zypp Hub (Sec-62)',
    liveBadge: 'LIVE HUB SYNC • NOIDA SEC-62',
    hubTag: 'NOIDA-HUB-01',
    subtitle: 'Real-time autonomous triage, Smart Job Cards & NCR swap grid orchestration',
    hubName: 'Noida Sec-62 Flagship Hub',
  },
  franchise: {
    id: 'franchise',
    label: '🤝 ZyppX Franchise Hub — Greater Noida West (#ZX-14)',
    shortLabel: '🤝 ZyppX (#ZX-14)',
    liveBadge: 'ZYPPX SYNC • #ZX-14',
    hubTag: 'ZX-14 • 120 EVs',
    subtitle: 'ZyppX Franchise Operations Console • Partner TAT & Spare Margin Guard',
    hubName: 'ZyppX Greater Noida West Hub (#ZX-14)',
  },
};

export const INITIAL_KPIS = {
  avgDowntimeSavedMins: 38,
  efficiencyBoostPct: 42,
  autoTriageAccuracy: 96.4,
  dailyEarningsProtected: 28450,
  swapReroutesCount: 23,
};

export const INITIAL_INVENTORY = [
  {
    id: 'throttle-sensor',
    name: 'Throttle Sensor / Hall-Effect Unit',
    sku: 'ZYP-ELC-TH04',
    hub: 'Noida Sec-62 Express Hub',
    stock: 6,
    maxStock: 12,
    reserved: 1,
    etaRestock: '2 Days',
  },
  {
    id: 'battery-pack',
    name: 'Charged 3.2kWh Battery Packs',
    sku: 'ZYP-BAT-32K',
    hub: 'Noida Sec-59 Swap Station',
    stock: 18,
    maxStock: 30,
    reserved: 2,
    etaRestock: 'Charging Live (6)',
  },
  {
    id: 'drive-belt',
    name: 'Kevlar Drive Belt + Tensioner Kit',
    sku: 'ZYP-RSA-KB19',
    hub: 'Noida Sec-62 RSA Van #02',
    stock: 5,
    maxStock: 10,
    reserved: 1,
    etaRestock: 'Sufficient',
  },
  {
    id: 'mcu-unit',
    name: 'MCU Controller Unit (EV 2W)',
    sku: 'ZYP-ELC-MC08',
    hub: 'Noida Sec-62 Express Hub',
    stock: 7,
    maxStock: 14,
    reserved: 1,
    etaRestock: 'Tomorrow 08:00 AM',
  },
  {
    id: 'brake-pad',
    name: 'Rear Ceramic Brake Pad Set',
    sku: 'ZYP-SPR-BP14',
    hub: 'Noida Sec-62 Express Hub',
    stock: 11,
    maxStock: 20,
    reserved: 0,
    etaRestock: 'In Transit (40 units)',
  },
];

export const INITIAL_SWAP_STATIONS = [
  {
    id: 'sec-62',
    name: 'Noida Sec-62',
    region: 'Noida NCR',
    distance: '0.6 km',
    loadPct: 92,
    waitMins: 18,
    queueRiders: 16,
    chargedBatteries: 2,
    status: 'Rerouting',
  },
  {
    id: 'sec-59',
    name: 'Noida Sec-59',
    region: 'Noida NCR',
    distance: '1.1 km',
    loadPct: 45,
    waitMins: 0,
    queueRiders: 2,
    chargedBatteries: 11,
    status: 'Optimal',
  },
  {
    id: 'dlf-ph3',
    name: 'Gurugram DLF Ph-3',
    region: 'Gurugram NCR',
    distance: '2.4 km',
    loadPct: 64,
    waitMins: 5,
    queueRiders: 5,
    chargedBatteries: 6,
    status: 'Moderate',
  },
  {
    id: 'udyog-vihar',
    name: 'Gurugram Udyog Vihar',
    region: 'Gurugram NCR',
    distance: '3.1 km',
    loadPct: 38,
    waitMins: 1,
    queueRiders: 2,
    chargedBatteries: 10,
    status: 'Healthy',
  },
];

export const INITIAL_TICKETS = [
  {
    id: 'ZYP-901',
    ecosystemType: '2W Express Hub + Smart Job Card',
    riderName: 'Suresh Yadav',
    riderId: 'ZYPP-UP16-7719',
    partner: 'Blinkit Dark Store #12',
    fleetBadge: '2W EXPRESS',
    city: 'Noida Sec-62',
    channel: 'WhatsApp Voice (0:08)',
    rawMessage:
      'Bhaiya accelerator lag kar raha hai aur Blinkit ka order active hai, Sec-62 hub pe part hai kya?',
    triageLatency: '1.0s',
    detectedIntent: '2W Express Hub • 1x Throttle Sensor Reserved',
    severity: 'P1 — Critical (Active Blinkit Order)',
    smartJobCard: {
      id: 'SJC-4410',
      summary:
        'Old Part QR #TH-882 Verified • Duplicate Claim Blocked • Mechanic Photo Proof Mandatory',
    },
    churnRisk: {
      level: 'high',
      label: '⚠️ High Churn Risk (2nd breakdown in 7 days)',
      rentShieldSummary:
        '🛡️ Zypp Rent & SLA Shield: ₹199/day Lower Slab Locked & Blinkit Dispatch Auto-Paused',
    },
    inventoryAction: '1x Throttle Sensor Reserved (Stock: 7 → 6)',
    inventoryId: 'throttle-sensor',
    partName: 'Throttle Sensor / Hall-Effect Unit',
    revenueSaved: 420,
    downtimeSavedMins: 38,
    turnaroundEta: '8 mins',
    hubName: 'Noida Sec-62 Express Hub',
    hubMeta: '1.4 km • 4 mins away',
    bay: 'Express Bay #01',
    tech: 'Arjun Mehta',
    status: 'in_repair',
    elapsedSeconds: 142,
    createdAt: '20:24',
    rentShieldEnabled: true,
    type: 'repair',
  },
  {
    id: 'ZYP-902',
    ecosystemType: '3W Cargo Fleet + Swap Reroute',
    riderName: 'Imran Khan',
    riderId: 'ZYPP-3W-409',
    partner: 'Flipkart BigBox Hub',
    fleetBadge: '🚛 3W CARGO FLEET',
    isCargo3W: true,
    city: 'Noida Sec-59',
    channel: 'WhatsApp + BMS Telemetry',
    rawMessage:
      '3W Cargo load full hai, Sec-62 swap dock par 18 min ki line dikha raha hai aur battery 14% hai!',
    triageLatency: '0.8s',
    detectedIntent:
      'Smart Battery Swap Reroute • Sec-62 Overloaded (18m wait) -> Locked 2x Charged 3.2kWh Packs @ Sec-59 Hub (Zero Wait)',
    severity: 'P1 — Heavy Cargo Fleet (14% SoC)',
    churnRisk: {
      level: 'medium',
      label: '🟡 Medium Churn Risk (Queue > 15 mins)',
      rentShieldSummary:
        '🛡️ Zypp Rent & SLA Shield: ₹199/day Lower Slab Locked & Flipkart Dispatch Auto-Paused',
    },
    inventoryAction: '2x Charged 3.2kWh Packs Locked @ Sec-59 Hub',
    inventoryId: 'battery-pack',
    partName: '2x Charged 3.2kWh LFP Cargo Packs',
    revenueSaved: 540,
    downtimeSavedMins: 18,
    turnaroundEta: '3 mins (Zero Wait)',
    hubName: 'Noida Sec-59 Swap Station',
    hubMeta: '1.1 km • 0 min wait',
    bay: '3W Cargo Dock #02',
    tech: 'Automated BMS Locker',
    status: 'rerouted',
    elapsedSeconds: 0,
    createdAt: '20:26',
    rentShieldEnabled: true,
    type: 'swap',
  },
  {
    id: 'ZYP-903',
    ecosystemType: '30-Min RSA + Mechanic App Sync',
    riderName: 'Deepak Verma',
    riderId: 'ZYPP-UP16-6621',
    partner: 'Zepto Express',
    fleetBadge: '🚐 30-MIN RSA DISPATCH',
    isRSA: true,
    rsaRemainingSeconds: 1365, // 22:45 countdown
    mechanicAppSync: {
      tech: 'Arjun Mehta',
      summary:
        'GPS Pin Pushed • Auto-Kit Packed: 1x Kevlar Belt + Tensioner Tool • ETA: 11 mins',
    },
    city: 'Noida Sec-63 Flyover',
    channel: 'WhatsApp Photo + GPS Pin',
    rawMessage:
      'Rear drive belt toot gayi hai Sector 63 flyover ke paas, scooter bilkul aage nahi badh raha!',
    triageLatency: '1.1s',
    detectedIntent: 'Rear Drive Belt Snap (Immobilized on road) • 30-Min RSA Dispatch',
    severity: 'P0 — Immobilized Roadside Breakdown',
    churnRisk: {
      level: 'high',
      label: '⚠️ High Churn Risk (Immobilized mid-order)',
      rentShieldSummary:
        '🛡️ Zypp Rent & SLA Shield: ₹199/day Lower Slab Locked & Zepto Dispatch Auto-Paused',
    },
    inventoryAction: '1x Kevlar Belt + Tensioner Tool Packed in RSA Van',
    inventoryId: 'drive-belt',
    partName: 'Kevlar Drive Belt + Tensioner Kit',
    revenueSaved: 490,
    downtimeSavedMins: 48,
    turnaroundEta: '11 mins ETA',
    hubName: 'Roadside GPS Pin • Sec-63 Flyover',
    hubMeta: 'RSA Van #02 en route • 11 mins ETA',
    bay: 'RSA Mobile Van #02',
    tech: 'Arjun Mehta',
    status: 'rsa_dispatched',
    elapsedSeconds: 0,
    createdAt: '20:28',
    rentShieldEnabled: true,
    type: 'rsa',
  },
  {
    id: 'ZYP-904',
    ecosystemType: 'Proactive IoT + AI Range Coaching',
    riderName: 'Ramesh Kumar',
    riderId: 'ZYPP-UP16-8842',
    partner: 'Swiggy Instamart',
    fleetBadge: '📡 PROACTIVE IOT',
    isProactiveIoT: true,
    telemetry: {
      batteryTemp: '46°C',
      mcuVoltage: '41.2V Drop',
      predictedFailure: 'Range -18% (Sport-mode + MCU drop)',
    },
    complianceBadge: '✅ Rider KYC & Geofence Active',
    city: 'Noida Sec-62',
    channel: 'IoT Telemetry + AI Range Coach',
    rawMessage:
      'AI Telemetry detected 18% range drop (Sport-mode usage + 41.2V MCU drop at 46°C) prior to rider complaint.',
    triageLatency: '0.7s',
    detectedIntent: 'Proactive MCU Checkup + AI Eco-Mode Range Coaching (+14 km / ₹40 Bonus)',
    severity: 'P1 — Pre-Failure IoT Alert',
    churnRisk: {
      level: 'medium',
      label: '🟡 Proactive Intervention (Breakdown prevented)',
      rentShieldSummary:
        '🛡️ Zypp Rent & SLA Shield: ₹199/day Lower Slab Locked & Swiggy Dispatch Protected',
    },
    inventoryAction: '1x MCU Controller Unit Reserved (Stock: 8 → 7)',
    inventoryId: 'mcu-unit',
    partName: 'MCU Controller Unit (EV 2W)',
    revenueSaved: 410,
    downtimeSavedMins: 44,
    turnaroundEta: '8 mins',
    hubName: 'Noida Sec-62 Express Hub',
    hubMeta: '1.4 km • 4 mins away',
    bay: 'Express Bay #02',
    tech: 'Vikram Singh',
    status: 'queued',
    elapsedSeconds: 0,
    createdAt: '20:31',
    rentShieldEnabled: true,
    type: 'repair',
  },
];

export const INITIAL_CHAT_THREADS = {
  'ZYP-901': [
    {
      id: 'zyp901-r1',
      sender: 'rider',
      hasVoice: true,
      voiceDuration: '0:08',
      voiceTranscriptBadge:
        '✨ Whisper Hinglish Transcript: "Bhaiya accelerator lag kar raha hai aur Blinkit ka order active hai, Sec-62 hub pe part hai kya?" • Triaged in 1.0s',
      text: 'Bhaiya accelerator lag kar raha hai aur Blinkit ka order active hai, Sec-62 hub pe part hai kya?',
      time: '20:24',
    },
    {
      id: 'zyp901-b1',
      sender: 'bot',
      text: 'Namaste Suresh ji! Express Bay #01 par 1x Throttle Sensor reserve kar diya gaya hai. Smart Job Card #SJC-4410 active hai aur Blinkit SLA pause + ₹199/day Rent Slab lock kar diya gaya hai.',
      time: '20:24',
      triageLatency: '1.0s',
      gatePass: {
        tokenId: 'ZYP-901',
        hubName: 'Noida Sec-62 Express Hub',
        hubMeta: '1.4 km • 4 mins away',
        bay: 'Express Bay #01',
        tech: 'Arjun Mehta',
        partName: 'Throttle Sensor / Hall-Effect Unit',
        turnaroundEta: '8 mins',
      },
    },
  ],
  'ZYP-902': [
    {
      id: 'zyp902-r1',
      sender: 'rider',
      text: '3W Cargo load full hai, Sec-62 swap dock par 18 min ki line dikha raha hai aur battery 14% hai!',
      time: '20:26',
    },
    {
      id: 'zyp902-b1',
      sender: 'bot',
      text: 'Imran ji, Sec-62 station par 18 min wait hai. Aapke 3W Cargo (ZYPP-3W-409) ke liye Sec-59 Hub par 2x Charged 3.2kWh Packs lock kar diye gaye hain — zero wait!',
      time: '20:26',
      triageLatency: '0.8s',
      gatePass: {
        tokenId: 'ZYP-902',
        hubName: 'Noida Sec-59 Swap Station',
        hubMeta: '1.1 km • Zero Wait',
        bay: '3W Cargo Dock #02',
        tech: 'Automated BMS Locker',
        partName: '2x Charged 3.2kWh LFP Cargo Packs',
        turnaroundEta: '3 mins',
        swapComparison: {
          avoid: { name: 'Noida Sec-62', detail: 'Overloaded (18m wait • 92% load) — Avoid' },
          recommended: { name: 'Noida Sec-59 Hub', detail: 'Zero Wait • 2x 3.2kWh Locked — Recommended' },
        },
      },
    },
  ],
  'ZYP-903': [
    {
      id: 'zyp903-r1',
      sender: 'rider',
      text: 'Rear drive belt toot gayi hai Sector 63 flyover ke paas, scooter bilkul aage nahi badh raha!',
      time: '20:28',
    },
    {
      id: 'zyp903-b1',
      sender: 'bot',
      text: 'Deepak ji, ghabrayein nahi — 30-Min RSA Van dispatch ho chuki hai! Mechanic Arjun Mehta (1x Kevlar Belt + Tensioner Tool ke saath) aapke GPS pin par 11 mins mein pahunch rahe hain.',
      time: '20:28',
      triageLatency: '1.1s',
      gatePass: {
        tokenId: 'ZYP-903',
        hubName: 'Roadside GPS Pin • Sec-63 Flyover',
        hubMeta: '30-Min RSA Van #02 En Route',
        bay: 'RSA Mobile Van #02',
        tech: 'Arjun Mehta',
        partName: '1x Kevlar Belt + Tensioner Tool',
        turnaroundEta: '11 mins ETA',
      },
    },
  ],
  'ZYP-904': [
    {
      id: 'zyp904-b1',
      sender: 'bot',
      variant: 'proactive_iot',
      text: '⚡ Zypp AI Range Coach & Health Alert: Ramesh ji, Sport-mode usage aur MCU voltage drop se battery range 18% kam hui hai. Eco-mode use karne par ~14 km extra range + ₹40 Green Bonus milega. Sec-62 Bay #02 par 8-min free checkup slot reserved hai.',
      time: '20:31',
      triageLatency: '0.7s IoT',
      telemetry: {
        batteryTemp: '46°C',
        mcuVoltage: '41.2V Drop',
      },
      gatePass: {
        tokenId: 'ZYP-904',
        hubName: 'Noida Sec-62 Express Hub',
        hubMeta: '1.4 km • 4 mins away',
        bay: 'Express Bay #02',
        tech: 'Vikram Singh',
        partName: 'MCU Controller Unit (EV 2W)',
        turnaroundEta: '8 mins',
      },
    },
  ],
};

export const SCENARIO_PRESETS = [
  {
    id: 'voice-throttle',
    chipLabel: '🎙️ Voice Note (Throttle)',
    channel: 'WhatsApp Voice (0:08)',
    hasPhoto: false,
    hasVoice: true,
    voiceDuration: '0:08',
    voiceTranscriptBadge:
      '✨ Whisper Hinglish Transcript: "Bhaiya accelerator lag kar raha hai aur Blinkit ka order active hai, Sec-62 hub pe part hai kya?" • Triaged in 1.0s',
    riderMessage:
      'Bhaiya accelerator lag kar raha hai aur Blinkit ka order active hai, Sec-62 hub pe part hai kya?',
    aiSummary:
      'Whisper Hinglish ASR confirmed throttle lag during active Blinkit delivery. Reserved 1x Throttle Sensor & Express Bay #01 with Smart Job Card anti-leakage audit!',
    detectedIntent: '2W Express Hub • 1x Throttle Sensor Reserved',
    severity: 'P1 — Critical (Active Delivery Order)',
    smartJobCard: {
      id: 'SJC-4418',
      summary:
        'Old Part QR #TH-882 Verified • Duplicate Claim Blocked • Mechanic Photo Proof Mandatory',
    },
    churnRisk: {
      level: 'high',
      label: '⚠️ High Churn Risk (2nd breakdown in 7 days)',
      rentShieldSummary:
        '🛡️ Zypp Rent & SLA Shield: ₹199/day Lower Slab Locked & Blinkit Dispatch Auto-Paused',
    },
    inventoryId: 'throttle-sensor',
    partName: 'Throttle Sensor / Hall-Effect Unit',
    revenueSaved: 420,
    downtimeSavedMins: 38,
    turnaroundEta: '8 mins',
    hubName: 'Noida Sec-62 Express Hub',
    hubMeta: '1.4 km • 4 mins away',
    bay: 'Express Bay #01',
    tech: 'Arjun Mehta',
    type: 'repair',
    triageLatency: '1.0s',
  },
  {
    id: 'photo-brake-wear',
    chipLabel: '📸 Photo (Brake Wear)',
    channel: 'WhatsApp Vision AI',
    hasPhoto: true,
    photoType: 'tyre-brake',
    visionBadge: '🔍 Vision AI: Rear Brake Pad 85% Worn • Auto-locked 1x Ceramic Pad at Bay #03',
    hasVoice: false,
    riderMessage:
      'Sir rear wheel brake lagane par slip ho raha hai, brake pad aur tyre ki photo bheji hai.',
    aiSummary:
      'Vision AI detected 85% rear brake pad wear & 1.4mm tread depth. Auto-locked 1x Ceramic Brake Pad Set at Express Bay #03 with Smart Job Card verification.',
    detectedIntent: 'Brake Pad Replacement + Rear Tyre Inspection',
    severity: 'P1 — Safety Critical (85% Pad Wear)',
    smartJobCard: {
      id: 'SJC-4421',
      summary:
        'Old Brake Pad Photo Verified • Duplicate Claim Blocked • Torque Check Mandatory',
    },
    churnRisk: {
      level: 'high',
      label: '⚠️ High Churn Risk (Safety brake issue)',
      rentShieldSummary:
        '🛡️ Zypp Rent & SLA Shield: ₹199/day Lower Slab Locked & Partner Dispatch Auto-Paused',
    },
    inventoryId: 'brake-pad',
    partName: 'Rear Ceramic Brake Pad Set',
    revenueSaved: 380,
    downtimeSavedMins: 42,
    turnaroundEta: '10 mins',
    hubName: 'Noida Sec-62 Express Hub',
    hubMeta: '1.4 km • 4 mins away',
    bay: 'Express Bay #03',
    tech: 'Rohit Sharma',
    type: 'repair',
    triageLatency: '1.0s',
  },
  {
    id: 'proactive-iot',
    chipLabel: '📡 Proactive IoT Alert',
    channel: 'IoT Telemetry + AI Range Coach',
    isProactiveIoT: true,
    forceRider: {
      riderName: 'Ramesh Kumar',
      riderId: 'ZYPP-UP16-8842',
      partner: 'Swiggy Instamart',
      city: 'Noida Sec-62',
      fleetBadge: '📡 PROACTIVE IOT',
    },
    telemetry: {
      batteryTemp: '46°C',
      mcuVoltage: '41.2V Drop',
      predictedFailure: 'Range -18% (Sport-mode + MCU drop)',
    },
    complianceBadge: '✅ Rider KYC & Geofence Active',
    riderMessage:
      'AI Telemetry detected 18% range drop (Sport-mode usage + 41.2V MCU drop at 46°C) prior to rider complaint.',
    aiSummary:
      '⚡ Zypp AI Range Coach & Health Alert: Ramesh ji, Sport-mode usage aur MCU voltage drop se battery range 18% kam hui hai. Eco-mode use karne par ~14 km extra range + ₹40 Green Bonus milega. Sec-62 Bay #02 par 8-min free checkup slot reserved hai.',
    detectedIntent: 'Proactive MCU Checkup + AI Eco-Mode Range Coaching (+14 km / ₹40 Bonus)',
    severity: 'P1 — Pre-Failure IoT Alert',
    churnRisk: {
      level: 'medium',
      label: '🟡 Proactive Intervention (Breakdown prevented)',
      rentShieldSummary:
        '🛡️ Zypp Rent & SLA Shield: ₹199/day Lower Slab Locked & Swiggy Dispatch Protected',
    },
    inventoryId: 'mcu-unit',
    partName: 'MCU Controller Unit (EV 2W)',
    revenueSaved: 410,
    downtimeSavedMins: 44,
    turnaroundEta: '8 mins',
    hubName: 'Noida Sec-62 Express Hub',
    hubMeta: '1.4 km • 4 mins away',
    bay: 'Express Bay #02',
    tech: 'Vikram Singh',
    type: 'repair',
    triageLatency: '0.7s',
  },
  {
    id: 'swap-rush-alert',
    chipLabel: '🔋 Swap Rush Alert',
    channel: 'WhatsApp + BMS SoC Sync',
    hasPhoto: false,
    hasVoice: false,
    riderMessage:
      'Battery 13% bachi hai, Noida Sec-62 swap station par 18 minute ki lambi line lagi hai!',
    aiSummary:
      'Confirmed Noida Sec-62 is overloaded (92% load, 18m wait). Locked charged battery pack(s) at Noida Sec-59 Hub (45% load) — zero wait!',
    detectedIntent:
      'Smart Battery Swap Reroute • Sec-62 Overloaded (18m wait) -> Locked Charged Packs @ Sec-59 Hub (Zero Wait)',
    severity: 'P1 — Urgent (13% SoC • Low Range)',
    churnRisk: {
      level: 'medium',
      label: '🟡 Medium Churn Risk (Queue > 15 mins)',
      rentShieldSummary:
        '🛡️ Zypp Rent & SLA Shield: ₹199/day Lower Slab Locked & Order Dispatch Protected',
    },
    inventoryId: 'battery-pack',
    partName: 'Charged 3.2kWh / 2.5kWh Battery Pack',
    revenueSaved: 360,
    downtimeSavedMins: 18,
    turnaroundEta: '3 mins',
    hubName: 'Noida Sec-59 Swap Station',
    hubMeta: '1.1 km • Zero Wait',
    bay: 'Swap Slot #B07',
    tech: 'Automated BMS Locker',
    type: 'swap',
    swapComparison: {
      avoid: { name: 'Noida Sec-62', detail: 'Overloaded (18m wait • 92% load) — Avoid' },
      recommended: { name: 'Noida Sec-59 Hub', detail: 'Zero Wait • 45% load — Recommended' },
    },
    triageLatency: '0.8s',
  },
];

export function analyzeCustomRiderMessage(text) {
  const lower = text.toLowerCase();

  if (
    lower.includes('battery') ||
    lower.includes('swap') ||
    lower.includes('charge') ||
    lower.includes('line') ||
    lower.includes('queue') ||
    lower.includes('%')
  ) {
    return {
      ...SCENARIO_PRESETS[3],
      id: 'custom-swap',
      riderMessage: text,
      channel: 'WhatsApp Hinglish AI',
      hasPhoto: false,
      hasVoice: false,
      aiSummary:
        'Detected battery swap urgency. Bypassing Noida Sec-62 (92% load, 18m wait) — charged pack reserved at Noida Sec-59 Hub with zero wait.',
    };
  }

  if (
    lower.includes('brake') ||
    lower.includes('tyre') ||
    lower.includes('tire') ||
    lower.includes('pad') ||
    lower.includes('belt') ||
    lower.includes('puncture')
  ) {
    return {
      ...SCENARIO_PRESETS[1],
      id: 'custom-brake',
      riderMessage: text,
      channel: 'WhatsApp Hinglish AI',
      hasPhoto: false,
      visionBadge: null,
      hasVoice: false,
      aiSummary:
        'Detected mechanical/brake issue from Hinglish input. Locked 1x Ceramic Brake Pad Set & Express Bay #03 with Smart Job Card verification.',
    };
  }

  return {
    ...SCENARIO_PRESETS[0],
    id: 'custom-throttle',
    riderMessage: text,
    channel: 'WhatsApp Hinglish AI',
    hasPhoto: false,
    hasVoice: false,
    voiceTranscriptBadge: null,
    aiSummary:
      'Triaged Hinglish complaint via LLM + BMS check. Reserved 1x Throttle Sensor & Express Bay #01 with B2B Rent Shield active.',
  };
}
