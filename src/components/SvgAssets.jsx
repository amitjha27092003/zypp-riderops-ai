import React from 'react';

export function ZyppLogo({ className = 'w-9 h-9' }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Zypp RiderOps AI Logo"
    >
      <rect width="40" height="40" rx="11" fill="#090D16" />
      <rect
        x="0.75"
        y="0.75"
        width="38.5"
        height="38.5"
        rx="10.25"
        stroke="url(#zyppLogoStroke)"
        strokeWidth="1.5"
      />
      <path
        d="M12.5 13H26.5L17.5 22.5H27.5L13.5 31L18.2 21.8H11.5L12.5 13Z"
        fill="url(#zyppBoltGrad)"
      />
      <circle cx="29.5" cy="11.5" r="2.5" fill="#00D26A" />
      <defs>
        <linearGradient id="zyppLogoStroke" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00D26A" stopOpacity="0.65" />
          <stop offset="1" stopColor="#10B981" stopOpacity="0.12" />
        </linearGradient>
        <linearGradient id="zyppBoltGrad" x1="11.5" y1="13" x2="27.5" y2="31" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00D26A" />
          <stop offset="1" stopColor="#34D399" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function MiniQrCode({ seed = 'ZYP-904', className = 'w-14 h-14' }) {
  // Deterministic crisp SVG QR pattern
  const hash = seed.split('').reduce((acc, ch) => acc + ch.charCodeAt(0) * 7, 0);
  const cells = [];
  for (let r = 0; r < 7; r++) {
    for (let c = 0; c < 7; c++) {
      const isCorner =
        (r < 2 && c < 2) ||
        (r < 2 && c > 4) ||
        (r > 4 && c < 2);
      const active = isCorner || ((r * 13 + c * 7 + hash) % 3 !== 0);
      if (active) {
        cells.push(
          <rect
            key={`${r}-${c}`}
            x={4 + c * 5}
            y={4 + r * 5}
            width="4"
            height="4"
            rx="0.7"
            fill="#090D16"
          />
        );
      }
    }
  }

  return (
    <svg viewBox="0 0 43 43" className={className} aria-label={`QR Code ${seed}`}>
      <rect width="43" height="43" rx="6" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
      {cells}
      <rect x="17" y="17" width="9" height="9" rx="2" fill="#00D26A" />
      <path d="M20.5 19L23 21.2H21.4L22.4 24L19.8 21.8H21.3L20.5 19Z" fill="#090D16" />
    </svg>
  );
}

export function ScooterDiagnosticPhoto({ className = 'w-full h-36' }) {
  return (
    <svg
      viewBox="0 0 320 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Scooter Side Stand & Rear Brake Diagnostic Photo"
    >
      <defs>
        <linearGradient id="roadBg" x1="0" y1="0" x2="320" y2="150" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1E293B" />
          <stop offset="1" stopColor="#0F172A" />
        </linearGradient>
        <pattern id="gridOverlay" width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M 16 0 L 0 0 0 16" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="0.75" />
        </pattern>
      </defs>
      <rect width="320" height="150" rx="10" fill="url(#roadBg)" />
      <rect width="320" height="150" rx="10" fill="url(#gridOverlay)" />

      {/* Ground shadow & asphalt */}
      <ellipse cx="160" cy="126" rx="115" ry="10" fill="#020617" fillOpacity="0.65" />

      {/* Rear Wheel + Brake Drum */}
      <circle cx="88" cy="100" r="24" stroke="#475569" strokeWidth="9" />
      <circle cx="88" cy="100" r="14" stroke="#94A3B8" strokeWidth="2.5" fill="#1E293B" />
      <circle cx="88" cy="100" r="5" fill="#CBD5E1" />

      {/* Front Wheel */}
      <circle cx="232" cy="100" r="24" stroke="#475569" strokeWidth="9" />
      <circle cx="232" cy="100" r="14" stroke="#94A3B8" strokeWidth="2.5" fill="#1E293B" />
      <circle cx="232" cy="100" r="5" fill="#CBD5E1" />

      {/* EV Cargo Scooter Chassis */}
      <path
        d="M72 78 C84 62, 118 62, 134 78 L142 96 L196 96 L208 66 L228 96"
        stroke="#00D26A"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Floorboard & Battery Deck */}
      <rect x="136" y="88" width="58" height="11" rx="4" fill="#334155" stroke="#64748B" strokeWidth="1.2" />
      {/* Seat & Delivery Crate */}
      <path d="M84 64 H134 C138 64, 140 68, 138 72 H86 C82 72, 80 68, 84 64Z" fill="#0F172A" stroke="#475569" strokeWidth="1.5" />
      <rect x="64" y="38" width="40" height="24" rx="4" fill="#10B981" fillOpacity="0.22" stroke="#00D26A" strokeWidth="1.5" />
      <text x="84" y="53" textAnchor="middle" fill="#6EE7B7" fontSize="8" fontWeight="700" fontFamily="sans-serif">
        ZEPTO
      </text>

      {/* Handlebar Stem */}
      <path d="M208 66 L196 36 H212" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="215" cy="52" r="4" fill="#38BDF8" />

      {/* Broken Side Stand Highlight */}
      <path d="M148 99 L136 121" stroke="#EF4444" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="3 3" />
      <circle cx="144" cy="108" r="14" stroke="#EF4444" strokeWidth="1.5" strokeDasharray="4 3" fill="#EF4444" fillOpacity="0.14" />

      {/* Rear Brake Loose Highlight */}
      <circle cx="88" cy="100" r="19" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="4 3" fill="#F59E0B" fillOpacity="0.12" />

      {/* AI Vision Bounding Callout Tags */}
      <rect x="155" y="103" width="112" height="18" rx="4" fill="#EF4444" fillOpacity="0.92" />
      <text x="211" y="115" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="700" fontFamily="sans-serif">
        SIDE STAND SHEARED (98%)
      </text>

      <rect x="12" y="12" width="134" height="18" rx="4" fill="#F59E0B" fillOpacity="0.92" />
      <text x="79" y="24" textAnchor="middle" fill="#090D16" fontSize="8.5" fontWeight="700" fontFamily="sans-serif">
        REAR BRAKE CALIPER SLACK
      </text>

      {/* Camera HUD Timestamp */}
      <rect x="220" y="12" width="88" height="16" rx="4" fill="#090D16" fillOpacity="0.78" />
      <text x="264" y="23" textAnchor="middle" fill="#94A3B8" fontSize="7.5" fontFamily="monospace">
        IMG_WA_8842.JPG
      </text>
    </svg>
  );
}

export function TyreBrakeWearPhoto({ className = 'w-full h-36' }) {
  return (
    <svg
      viewBox="0 0 320 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Rear Tyre & Brake Pad Wear Vision AI Diagnostic"
    >
      <defs>
        <linearGradient id="brakeBg" x1="0" y1="0" x2="320" y2="150" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0F172A" />
          <stop offset="1" stopColor="#1E293B" />
        </linearGradient>
      </defs>
      <rect width="320" height="150" rx="10" fill="url(#brakeBg)" />

      {/* Rear Tyre Tread */}
      <circle cx="145" cy="82" r="56" stroke="#334155" strokeWidth="18" />
      <circle cx="145" cy="82" r="56" stroke="#475569" strokeWidth="14" strokeDasharray="6 4" />
      {/* Alloy Rim */}
      <circle cx="145" cy="82" r="36" fill="#090D16" stroke="#64748B" strokeWidth="2.5" />
      {/* Brake Disc Rotor */}
      <circle cx="145" cy="82" r="26" fill="#1E293B" stroke="#94A3B8" strokeWidth="2" />
      <circle cx="145" cy="82" r="10" fill="#334155" stroke="#CBD5E1" strokeWidth="1.5" />

      {/* Worn Brake Caliper & Pad */}
      <path d="M168 56 L192 64 L188 86 L166 82 Z" fill="#EF4444" fillOpacity="0.28" stroke="#EF4444" strokeWidth="2" />
      <rect x="155" y="54" width="38" height="36" rx="4" stroke="#EF4444" strokeWidth="1.5" strokeDasharray="4 3" />

      {/* Tyre Tread Thin Warning Box */}
      <rect x="86" y="102" width="44" height="30" rx="4" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="4 3" />

      {/* Vision AI Callouts */}
      <rect x="198" y="48" width="112" height="28" rx="5" fill="#EF4444" fillOpacity="0.92" />
      <text x="254" y="60" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700" fontFamily="sans-serif">
        BRAKE PAD: 85% WORN
      </text>
      <text x="254" y="71" textAnchor="middle" fill="#FEE2E2" fontSize="7" fontWeight="600" fontFamily="monospace">
        CONF: 97.8% • CRITICAL
      </text>

      <rect x="10" y="104" width="112" height="22" rx="4" fill="#F59E0B" fillOpacity="0.92" />
      <text x="66" y="118" textAnchor="middle" fill="#090D16" fontSize="8" fontWeight="700" fontFamily="sans-serif">
        TREAD DEPTH: 1.4mm
      </text>

      <rect x="10" y="12" width="122" height="16" rx="4" fill="#090D16" fillOpacity="0.82" />
      <text x="71" y="23" textAnchor="middle" fill="#00D26A" fontSize="7.5" fontWeight="700" fontFamily="monospace">
        VISION_AI • BAY #03 LOCK
      </text>
    </svg>
  );
}

export function VoiceWaveform({ playing = false }) {
  const heights = [38, 65, 92, 48, 84, 56, 98, 72, 44, 88, 60, 76, 40, 86, 54, 94, 62, 42, 74, 50, 68, 36];
  return (
    <div className="flex items-center gap-[2.5px] h-6" aria-hidden="true">
      {heights.map((h, i) => (
        <span
          key={i}
          className={`w-[2.5px] rounded-full transition-all duration-200 ${
            playing ? 'bg-[#00D26A] animate-pulse' : 'bg-[#64748B]/70'
          }`}
          style={{
            height: `${playing ? Math.max(28, ((h + (i % 3) * 15) % 100)) : h}%`,
            animationDelay: `${i * 45}ms`,
          }}
        />
      ))}
    </div>
  );
}

export function WhatsAppPatternBg() {
  return (
    <svg
      className="absolute inset-0 w-full h-full opacity-[0.045] pointer-events-none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="wa-doodle" width="48" height="48" patternUnits="userSpaceOnUse">
          <circle cx="10" cy="10" r="2" fill="#090D16" />
          <path d="M28 8 L33 13 L28 18" stroke="#090D16" strokeWidth="1.5" fill="none" />
          <rect x="8" y="28" width="8" height="6" rx="1.5" stroke="#090D16" strokeWidth="1.3" fill="none" />
          <path d="M30 34 Q35 29 40 34" stroke="#090D16" strokeWidth="1.3" fill="none" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#wa-doodle)" />
    </svg>
  );
}
