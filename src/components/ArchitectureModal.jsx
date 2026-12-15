import React from 'react';
import {
  X,
  MessageSquare,
  Cpu,
  Database,
  Wrench,
  ArrowRight,
  Zap,
  Shield,
  CheckCircle2,
  Smartphone,
  QrCode,
} from 'lucide-react';

export function ArchitectureModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const pipelineNodes = [
    {
      label: 'WhatsApp Cloud API (Voice/Photo/Text)',
      badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    },
    {
      label: 'Hinglish ASR + Vision AI',
      badge: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
    },
    {
      label: 'Zypp IoT & LLM Triage',
      badge: 'bg-violet-500/15 text-violet-300 border-violet-500/30',
    },
    {
      label: 'Hub Spare Inventory Lock',
      badge: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    },
    {
      label: 'Two-Way Digital Rider Pass',
      badge: 'bg-[#00D26A]/20 text-[#00D26A] border-[#00D26A]/40',
    },
  ];

  const layers = [
    {
      step: '01',
      title: 'WhatsApp Cloud API (Voice / Text / Image)',
      icon: MessageSquare,
      accent: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
      specs: [
        '100% WhatsApp native — zero app-download friction for 20,000+ EV riders',
        'Ingests Hinglish text, .ogg voice notes, and brake/tyre diagnostic photos (<120ms)',
        'Auto-binds phone number to Zypp Rider ID & active Zepto/Blinkit order SLA',
      ],
    },
    {
      step: '02',
      title: 'Whisper Hinglish ASR + Vision AI',
      icon: Cpu,
      accent: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
      specs: [
        'Fine-tuned Whisper Hinglish transcribes noisy roadside audio in <350ms',
        'Vision AI quantifies brake pad wear %, side-stand shear, and tyre tread depth',
        'Fuses BMS SoC% and Controller OBD codes (E-04) with rider inputs',
      ],
    },
    {
      step: '03',
      title: 'LLM Intent & Severity + Churn Classifier',
      icon: Database,
      accent: 'text-violet-400 bg-violet-500/10 border-violet-500/20',
      specs: [
        'Structured JSON extraction for P1/P2 severity & 7-day repeat-breakdown churn risk',
        'Auto-triggers ₹50 rental extension shield for high-churn riders',
        'Seamless API sync with Zypp Hub Operations ticketing & mechanic bay routing',
      ],
    },
    {
      step: '04',
      title: 'Hub ERP Inventory Lock & Two-Way Rider Pass',
      icon: Wrench,
      accent: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
      specs: [
        'Atomic spare-part reservation eliminates missing-part bay idle delays',
        'Dynamic swap congestion rerouter shifts load (Sec-62 92% → Sec-59 45%)',
        'Pushes green Express Hub Digital Gate Pass + QR directly back to WhatsApp',
      ],
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#090D16]/65 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl bg-[#090D16] text-white rounded-2xl border border-white/10 shadow-2xl overflow-hidden animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-gradient-to-r from-[#090D16] via-[#0F172A] to-[#090D16]">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-[#00D26A]/15 text-[#00D26A] border border-[#00D26A]/30">
                Executive Production Architecture
              </span>
              <span className="text-xs text-slate-400 font-mono">
                Sub-1.5s E2E Latency • Zypp Electric Native
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold tracking-tight mt-1">
              Zypp RiderOps AI — End-to-End Pipeline &amp; Tech Stack
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-300 transition-colors"
            aria-label="Close Architecture Modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* End-to-End 5-Stage Pipeline Diagram */}
        <div className="px-6 py-4 bg-white/[0.025] border-b border-white/10">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
            End-to-End Autonomous Triage Pipeline
          </div>
          <div className="flex items-center gap-2 flex-wrap text-[11px] font-bold">
            {pipelineNodes.map((node, i) => (
              <React.Fragment key={node.label}>
                <span className={`px-2.5 py-1.5 rounded-lg border ${node.badge}`}>
                  {node.label}
                </span>
                {i < pipelineNodes.length - 1 && (
                  <ArrowRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* 3 Production Readiness Highlight Pills */}
        <div className="px-6 pt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="px-3.5 py-2.5 rounded-xl bg-[#00D26A]/10 border border-[#00D26A]/25 flex items-center gap-2.5">
            <Zap className="w-4 h-4 text-[#00D26A] shrink-0" />
            <div className="text-xs">
              <div className="font-bold text-white">Sub-1.5s Autonomous Latency</div>
              <div className="text-[11px] text-slate-400">1.1s avg Hinglish + Vision triage</div>
            </div>
          </div>
          <div className="px-3.5 py-2.5 rounded-xl bg-sky-500/10 border border-sky-500/25 flex items-center gap-2.5">
            <Smartphone className="w-4 h-4 text-sky-400 shrink-0" />
            <div className="text-xs">
              <div className="font-bold text-white">Zero App-Download Friction</div>
              <div className="text-[11px] text-slate-400">100% WhatsApp native for every rider</div>
            </div>
          </div>
          <div className="px-3.5 py-2.5 rounded-xl bg-violet-500/10 border border-violet-500/25 flex items-center gap-2.5">
            <QrCode className="w-4 h-4 text-violet-300 shrink-0" />
            <div className="text-xs">
              <div className="font-bold text-white">Zypp Hub &amp; ZyppX Workflows</div>
              <div className="text-[11px] text-slate-400">2-way ERP part lock &amp; QR gate pass</div>
            </div>
          </div>
        </div>

        {/* 4 Layer Cards */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[52vh] overflow-y-auto custom-scrollbar">
          {layers.map((layer) => {
            const Icon = layer.icon;
            return (
              <div
                key={layer.step}
                className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] hover:border-white/20 transition-colors"
              >
                <div className="flex items-center justify-between mb-2.5">
                  <div className="flex items-center gap-2.5">
                    <div className={`w-8 h-8 rounded-lg border flex items-center justify-center ${layer.accent}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-bold text-white">{layer.title}</h3>
                  </div>
                  <span className="font-mono text-xs text-slate-500">{layer.step}</span>
                </div>
                <ul className="space-y-1.5">
                  {layer.specs.map((spec, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#00D26A] shrink-0 mt-0.5" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Footer Telemetry Specs */}
        <div className="px-6 py-3.5 bg-white/[0.03] border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="inline-flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-[#00D26A]" />
              SOC-2 Ready Webhook &amp; Rider PII Masking
            </span>
            <span className="font-mono text-[11px] text-slate-400">
              Scale: 50,000+ EVs • 12,000+ concurrent hub sessions
            </span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-[#00D26A] hover:bg-[#10B981] text-[#090D16] font-bold transition-colors"
          >
            Back to Live Command Center
          </button>
        </div>
      </div>
    </div>
  );
}
