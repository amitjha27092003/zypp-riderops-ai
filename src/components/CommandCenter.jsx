import React, { useState } from 'react';
import {
  Sparkles,
  Play,
  CheckCircle2,
  Package,
  BatteryCharging,
  TrendingUp,
  ArrowUpRight,
  Timer,
  Sliders,
  Zap,
  RefreshCw,
  IndianRupee,
  Clock,
  ShieldAlert,
  ArrowRight,
  Wrench,
  Radio,
  Shield,
  Handshake,
  MessageSquare,
  Truck,
  Smartphone,
  ShieldCheck,
  FileCheck2,
} from 'lucide-react';
import { AnimatedNumber } from './AnimatedNumber';

function formatTimer(seconds) {
  const safe = Math.max(0, seconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function CommandCenter({
  tickets,
  activeTicketId,
  viewMode,
  hubMode,
  inventory,
  swapStations,
  autoRerouteEnabled,
  onToggleAutoReroute,
  onStartRepair,
  onCompleteTicket,
  onToggleRentShield,
  onRestockPart,
  onSelectTicket,
  onOpenWhatsAppDrawer,
}) {
  const [activeTab, setActiveTab] = useState('queue');
  const [fleetSize, setFleetSize] = useState(30000);
  const [delaySavedMins, setDelaySavedMins] = useState(35);

  const activeTickets = tickets.filter((t) => t.status !== 'resolved');
  const resolvedTickets = tickets.filter((t) => t.status === 'resolved');
  const heroTicket = tickets.find((t) => t.id === activeTicketId) || activeTickets[0] || tickets[0];
  const queueList = viewMode === 'full' ? tickets : tickets.filter((t) => t.id !== heroTicket?.id);

  // Unit Economics Calculations (Default: 20,000 EVs, 35 mins saved/rider)
  const monthlyTickets = fleetSize * 1.8;
  const monthlyL1SavedCrores = (monthlyTickets * (42 - 1.8)) / 10000000;
  const annualL1SavedCrores = monthlyL1SavedCrores * 12;
  const extraDailyRidingHours = Math.round(fleetSize * (delaySavedMins / 60));
  const extraMonthlyDeliveries = Math.round(fleetSize * (delaySavedMins / 22) * 26);
  const bayTurnaroundGainPct = Math.min(22, Math.max(18, Math.round(16 + (delaySavedMins / 60) * 6)));
  const monthlyRiderRetentionCrores = (extraMonthlyDeliveries * 48) / 10000000;

  const renderTriageWorkspace = (ticket) => {
    if (!ticket) return null;

    return (
      <div
        key={ticket.id}
        className={`rounded-2xl bg-white p-4 sm:p-5 transition-all animate-slide-up ${
          ticket.status === 'resolved'
            ? 'border-2 border-[#00D26A] bg-emerald-50/15 shadow-glow-green'
            : 'border border-[#00D26A]/60 shadow-glow-green'
        }`}
      >
        {/* Card Header */}
        <div className="flex flex-wrap items-start justify-between gap-3 pb-3.5 border-b border-slate-900/[0.06]">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              {ticket.isProactiveIoT ? (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-indigo-600 text-white shadow-sm">
                  <Radio className="w-3 h-3 animate-pulse" />
                  📡 PROACTIVE IOT TELEMETRY
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-[#090D16] text-[#00D26A]">
                  <Sparkles className="w-3 h-3" />
                  AI AUTO-TRIAGED • {ticket.triageLatency}
                </span>
              )}

              <span className="font-mono text-xs font-bold text-[#090D16] bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200 tabular-nums">
                #{ticket.id}
              </span>

              {ticket.isCargo3W && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-amber-500/15 text-amber-800 border border-amber-300">
                  <Truck className="w-3 h-3" />
                  🚛 3W CARGO FLEET
                </span>
              )}

              {ticket.complianceBadge && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-50 text-[#059669] border border-emerald-200">
                  {ticket.complianceBadge}
                </span>
              )}

              {/* Live RSA Countdown OR Bay Repair Timer OR Resolved Badge */}
              {ticket.status === 'resolved' ? (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10.5px] font-extrabold bg-[#00D26A]/20 text-[#059669] border border-[#00D26A]/40">
                  <CheckCircle2 className="w-3 h-3" />
                  Resolved &amp; Gate Pass Sent
                </span>
              ) : ticket.isRSA ? (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10.5px] font-extrabold bg-rose-600 text-white shadow-sm tabular-nums">
                  🚐 30-MIN RSA VAN DISPATCHED • SLA: {formatTimer(ticket.rsaRemainingSeconds ?? 1365)} LEFT
                </span>
              ) : ticket.status === 'in_repair' ? (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10.5px] font-bold bg-amber-50 text-amber-700 border border-amber-200 tabular-nums">
                  <Timer className="w-3 h-3 animate-spin" style={{ animationDuration: '4s' }} />
                  In {ticket.bay} • {formatTimer(ticket.elapsedSeconds)} Running
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10.5px] font-bold bg-sky-50 text-sky-700 border border-sky-200">
                  {ticket.bay} Reserved • Synced
                </span>
              )}
            </div>

            <div className="mt-2 flex items-center gap-2 flex-wrap">
              <h3 className="text-base font-extrabold text-[#090D16]">{ticket.riderName}</h3>
              <span className="text-xs font-mono font-semibold text-slate-600">
                {ticket.riderId}
              </span>
              <span className="text-slate-300">•</span>
              <span className="text-xs font-semibold text-violet-700 bg-violet-50 px-2 py-0.5 rounded-md border border-violet-200/70">
                {ticket.partner}
              </span>
              <span className="text-xs text-slate-500">via {ticket.channel}</span>
            </div>
          </div>

          <div className="flex items-start gap-3">
            {viewMode === 'full' && (
              <button
                type="button"
                onClick={onOpenWhatsAppDrawer}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-[#075E54] hover:bg-[#064E3B] text-white shadow-sm transition-all active:scale-[0.98]"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#00D26A]" />
                <span>💬 View Rider Chat</span>
              </button>
            )}

            <div className="text-right">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Assigned Hub &amp; Mechanic
              </div>
              <div className="text-xs font-bold text-[#090D16] mt-0.5">
                {ticket.bay} • {ticket.tech}
              </div>
              <div className="text-[11px] text-slate-500">{ticket.hubName}</div>
            </div>
          </div>
        </div>

        {/* Live Simulated IoT Telemetry Bar (Ticket #ZYP-904 / Proactive IoT) */}
        {ticket.isProactiveIoT && ticket.telemetry && (
          <div className="mt-3 px-3 py-2 rounded-xl bg-gradient-to-r from-indigo-50 via-purple-50/70 to-indigo-50 border border-indigo-200 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[10.5px] font-extrabold uppercase tracking-wider text-indigo-700 flex items-center gap-1.5">
              <Radio className="w-3.5 h-3.5 text-indigo-600" />
              Live BMS &amp; MCU Edge Telemetry
            </span>
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold tabular-nums">
              <span className="px-2 py-0.5 rounded-md bg-white border border-indigo-200 text-indigo-900">
                Battery Temp: {ticket.telemetry.batteryTemp}
              </span>
              <span className="px-2 py-0.5 rounded-md bg-white border border-purple-200 text-purple-900">
                MCU Voltage: {ticket.telemetry.mcuVoltage}
              </span>
              <span className="px-2 py-0.5 rounded-md bg-emerald-100 border border-emerald-300 text-[#059669]">
                Eco-Mode Coach: +14 km / ₹40 Bonus
              </span>
            </div>
          </div>
        )}

        {/* Raw Unstructured Rider Input */}
        <div className="mt-3 px-3 py-2 rounded-xl bg-[#F8FAFC] border border-slate-900/[0.06] text-xs text-slate-600 flex items-start gap-2">
          <span className="px-1.5 py-0.5 rounded bg-slate-200/80 text-[9.5px] font-bold uppercase text-slate-700 shrink-0 mt-0.5">
            Raw Input
          </span>
          <span className="italic">“{ticket.rawMessage}”</span>
        </div>

        {/* Structured AI Extraction Grid */}
        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="p-2.5 rounded-xl bg-rose-50/60 border border-rose-200/70">
            <div className="text-[10px] font-bold uppercase tracking-wider text-rose-500">
              Severity Score
            </div>
            <div className="text-xs font-bold text-rose-700 mt-0.5">{ticket.severity}</div>
          </div>

          <div
            className={`p-2.5 rounded-xl border ${
              ticket.churnRisk?.level === 'high'
                ? 'bg-orange-50/80 border-orange-300/80'
                : 'bg-amber-50/70 border-amber-200/80'
            }`}
          >
            <div className="text-[10px] font-bold uppercase tracking-wider text-orange-600 flex items-center gap-1">
              <ShieldAlert className="w-3 h-3" />
              <span>Rider Churn Risk</span>
            </div>
            <div className="text-xs font-bold text-[#090D16] mt-0.5">
              {ticket.churnRisk?.label || '⚠️ High Churn Risk (2nd breakdown in 7 days)'}
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-[#F8FAFC] border border-slate-900/[0.07]">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Detected Action &amp; Routing
            </div>
            <div className="text-xs font-bold text-[#090D16] mt-0.5">
              {ticket.detectedIntent}
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-amber-50/60 border border-amber-200/70">
            <div className="text-[10px] font-bold uppercase tracking-wider text-amber-600">
              Inventory &amp; Revenue Shield
            </div>
            <div className="text-xs font-bold text-[#090D16] mt-0.5 tabular-nums">
              {ticket.inventoryAction} •{' '}
              <span className="text-[#059669]">₹{ticket.revenueSaved} saved</span>
            </div>
          </div>
        </div>

        {/* Specialized Workflow Card 1: Smart Job Card Anti-Leakage Audit (#ZYP-901 / repairs) */}
        {ticket.smartJobCard && (
          <div className="mt-2.5 px-3.5 py-2.5 rounded-xl bg-emerald-50/70 border border-emerald-300/80 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 min-w-0">
              <FileCheck2 className="w-4 h-4 text-[#059669] shrink-0" />
              <div>
                <span className="font-extrabold text-[#090D16]">
                  🛡️ Smart Job Card #{ticket.smartJobCard.id}:
                </span>{' '}
                <span className="font-medium text-slate-700">
                  {ticket.smartJobCard.summary}
                </span>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded-md bg-[#090D16] text-[#00D26A] text-[10px] font-bold uppercase tracking-wider shrink-0">
              Anti-Leakage Audit
            </span>
          </div>
        )}

        {/* Specialized Workflow Card 2: Mechanic App Sync (#ZYP-903 / RSA) */}
        {ticket.mechanicAppSync && (
          <div className="mt-2.5 px-3.5 py-2.5 rounded-xl bg-sky-50/80 border border-sky-300/80 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 min-w-0">
              <Smartphone className="w-4 h-4 text-sky-600 shrink-0" />
              <div>
                <span className="font-extrabold text-[#090D16]">
                  📱 Zypp Mechanic App Sync ({ticket.mechanicAppSync.tech}):
                </span>{' '}
                <span className="font-medium text-slate-700">
                  {ticket.mechanicAppSync.summary}
                </span>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded-md bg-sky-600 text-white text-[10px] font-bold uppercase tracking-wider shrink-0">
              RSA Live GPS
            </span>
          </div>
        )}

        {/* B2B Dynamic Rent Slab Protection & SLA Penalty Shield */}
        <div
          className={`mt-2.5 px-3.5 py-2.5 rounded-xl border transition-all flex flex-wrap items-center justify-between gap-3 ${
            ticket.rentShieldEnabled
              ? 'bg-[#090D16] text-white border-[#00D26A]/45'
              : 'bg-slate-50 text-[#090D16] border-slate-200'
          }`}
        >
          <div className="min-w-0 flex-1">
            <div
              className={`text-[10.5px] font-extrabold uppercase tracking-wider flex items-center gap-1.5 ${
                ticket.rentShieldEnabled ? 'text-[#00D26A]' : 'text-slate-500'
              }`}
            >
              <Shield className="w-3.5 h-3.5 shrink-0" />
              <span>
                {ticket.churnRisk?.rentShieldSummary ||
                  '🛡️ Zypp Rent & SLA Shield: ₹199/day Lower Slab Locked & Partner Dispatch Auto-Paused'}
              </span>
            </div>
            <p
              className={`text-[11px] mt-0.5 leading-snug ${
                ticket.rentShieldEnabled ? 'text-slate-300' : 'text-slate-500'
              }`}
            >
              {ticket.type === 'swap'
                ? `Swap Queue Delay Shield • ₹199/day Lower Rent Slab Locked & ${ticket.partner.replace(' Hub', '')} SLA Auto-Paused during Reroute`
                : 'Hardware Fault Verified • Rider Daily Rent Slab Locked at ₹199/day (Order-Target Penalty Waived) during repair.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onToggleRentShield(ticket.id)}
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-[11px] font-bold border transition-all shrink-0 ${
              ticket.rentShieldEnabled
                ? 'bg-[#00D26A]/15 text-[#00D26A] border-[#00D26A]/50'
                : 'bg-white text-slate-600 border-slate-300'
            }`}
          >
            <span
              className={`w-7 h-3.5 rounded-full p-0.5 transition-colors flex items-center ${
                ticket.rentShieldEnabled
                  ? 'bg-[#00D26A] justify-end'
                  : 'bg-slate-300 justify-start'
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-white shadow-sm" />
            </span>
            <span>Rent Shield: {ticket.rentShieldEnabled ? 'ON' : 'OFF'}</span>
          </button>
        </div>

        {/* Franchise Partner SLA Bar (shown when Franchise Partner Hub Mode is active) */}
        {hubMode?.id === 'franchise' && (
          <div className="mt-2.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-indigo-950 via-slate-900 to-indigo-950 text-white border border-indigo-400/40 flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <div className="flex items-center gap-2 font-bold text-indigo-200">
              <Handshake className="w-3.5 h-3.5 text-[#00D26A]" />
              <span>ZyppX Franchise #ZX-14 (120 EVs):</span>
            </div>
            <div className="font-semibold text-white tabular-nums">
              Partner Mechanic TAT: <span className="text-[#00D26A] font-bold">18m</span>{' '}
              <span className="text-slate-300">(Target &lt;25m)</span> • Spare Margin Protected:{' '}
              <span className="text-[#00D26A] font-bold">₹140</span>
            </div>
          </div>
        )}

        {/* Interactive Workflow Action Bar */}
        <div className="mt-3.5 pt-3 border-t border-slate-900/[0.06] flex flex-wrap items-center justify-between gap-2.5">
          <div className="text-[11px] text-slate-500 flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-[#00D26A]" />
            <span>
              {ticket.status === 'resolved'
                ? `Digital Express Gate Pass #${ticket.id} delivered to ${ticket.riderName}'s WhatsApp`
                : `Synced live with ${ticket.riderName}'s WhatsApp thread`}
            </span>
          </div>

          {ticket.status !== 'resolved' ? (
            <div className="flex items-center gap-2 flex-wrap">
              {!ticket.isRSA && (
                <button
                  type="button"
                  disabled={ticket.status === 'in_repair'}
                  onClick={() => onStartRepair(ticket.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    ticket.status === 'in_repair'
                      ? 'bg-amber-100 text-amber-800 cursor-default border border-amber-300'
                      : 'bg-white hover:bg-slate-50 text-[#090D16] border border-slate-900/15 shadow-sm active:scale-[0.98]'
                  }`}
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>
                    {ticket.status === 'in_repair'
                      ? `In ${ticket.bay} • Timer Running`
                      : 'Start Express Repair'}
                  </span>
                </button>
              )}

              <button
                type="button"
                onClick={() => onCompleteTicket(ticket.id)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#00D26A] hover:bg-[#10B981] text-[#090D16] shadow-sm transition-all active:scale-[0.98]"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Complete &amp; Send WhatsApp Pass</span>
              </button>
            </div>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-100 text-[#059669] border border-emerald-200">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Resolved • Gate Pass Delivered</span>
            </span>
          )}
        </div>
      </div>
    );
  };

  const renderQueuePanel = () => (
    <div className="space-y-2">
      <div className="flex items-center justify-between mb-1 px-0.5">
        <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
          {viewMode === 'full'
            ? `Active Hub & Swap Queue (${queueList.length})`
            : `Other Queue Tickets (${queueList.length})`}
        </h4>
        <span className="text-[11px] font-semibold text-[#059669]">
          Click ticket to sync WhatsApp &amp; Triage
        </span>
      </div>

      {queueList.map((ticket) => {
        const isSelected = ticket.id === heroTicket?.id;
        return (
          <div
            key={ticket.id}
            onClick={() => onSelectTicket(ticket.id)}
            className={`group cursor-pointer rounded-xl border p-3 transition-all shadow-sm flex flex-wrap items-center justify-between gap-2.5 ${
              isSelected
                ? 'bg-emerald-50/60 border-[#00D26A] ring-1 ring-[#00D26A]/40'
                : ticket.status === 'resolved'
                ? 'bg-emerald-50/30 border-emerald-200/80 hover:border-emerald-300'
                : 'bg-white hover:bg-slate-50/90 border-slate-900/[0.08] hover:border-[#00D26A]/60'
            }`}
          >
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="font-mono text-[11px] font-bold text-[#090D16] bg-slate-100 px-1.5 py-0.5 rounded tabular-nums">
                  #{ticket.id}
                </span>
                <span className="text-xs font-bold text-[#090D16]">{ticket.riderName}</span>
                <span className="text-[10.5px] font-mono text-slate-500">{ticket.riderId}</span>
                {ticket.isCargo3W && (
                  <span className="text-[9.5px] font-extrabold px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 border border-amber-200">
                    🚛 3W Cargo
                  </span>
                )}
                {ticket.isRSA && (
                  <span className="text-[9.5px] font-extrabold px-1.5 py-0.5 rounded bg-rose-100 text-rose-700 border border-rose-200 tabular-nums">
                    🚐 RSA {formatTimer(ticket.rsaRemainingSeconds ?? 1365)}
                  </span>
                )}
                {ticket.isProactiveIoT && (
                  <span className="text-[9.5px] font-extrabold px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-700 border border-indigo-200">
                    📡 IoT Coach
                  </span>
                )}
                {ticket.status === 'resolved' && (
                  <span className="text-[9.5px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-[#059669] border border-emerald-300">
                    Resolved
                  </span>
                )}
              </div>
              <div className="text-[11.5px] font-semibold text-slate-700 mt-1 truncate">
                {ticket.partner} •{' '}
                <span className="text-slate-500 font-normal">{ticket.ecosystemType || ticket.detectedIntent}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0" onClick={(e) => e.stopPropagation()}>
              <span className="text-xs font-bold text-[#059669] tabular-nums">
                +₹{ticket.revenueSaved}
              </span>
              {ticket.status !== 'resolved' && (
                <button
                  type="button"
                  onClick={() => onCompleteTicket(ticket.id)}
                  className="px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-[#090D16] hover:bg-[#00D26A] text-white hover:text-[#090D16] transition-colors"
                >
                  Resolve
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl border border-slate-900/[0.08] shadow-executive overflow-hidden">
      {/* Command Center Top Bar & Segmented Control */}
      <div className="px-4 sm:px-5 py-3 border-b border-slate-900/[0.08] bg-[#F8FAFC]/70 flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-extrabold text-[#090D16] tracking-tight">
              Zypp Hub Live Command Center
            </h2>
            <span
              className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold ${
                hubMode?.id === 'franchise'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-900 text-white'
              }`}
            >
              {hubMode?.hubTag || 'NOIDA-HUB-01'}
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5 font-medium">
            {hubMode?.subtitle ||
              'Real-time autonomous triage, anti-leakage job cards & NCR swap grid orchestration'}
          </p>
        </div>

        {/* Segmented Control */}
        <div className="inline-flex p-1 rounded-xl bg-slate-200/70 border border-slate-900/[0.06] gap-1 flex-wrap">
          <button
            type="button"
            onClick={() => setActiveTab('queue')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'queue'
                ? 'bg-white text-[#090D16] shadow-sm'
                : 'text-slate-600 hover:text-[#090D16]'
            }`}
          >
            <span>Live AI Triage Queue</span>
            <span
              className={`px-1.5 py-[1px] rounded-full text-[10px] tabular-nums ${
                activeTab === 'queue'
                  ? 'bg-[#00D26A]/20 text-[#059669]'
                  : 'bg-slate-300/70 text-slate-700'
              }`}
            >
              {activeTickets.length} Active
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('inventory')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'inventory'
                ? 'bg-white text-[#090D16] shadow-sm'
                : 'text-slate-600 hover:text-[#090D16]'
            }`}
          >
            <span>Hub Inventory &amp; Swap Heatmap</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('roi')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'roi'
                ? 'bg-[#090D16] text-[#00D26A] shadow-sm'
                : 'text-slate-600 hover:text-[#090D16]'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Founder Unit Economics</span>
          </button>
        </div>
      </div>

      {/* Tab Body */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-5 custom-scrollbar bg-[#F8FAFC]/40">
        {/* ================= TAB 1: LIVE AI TRIAGE QUEUE ================= */}
        {activeTab === 'queue' &&
          (viewMode === 'full' ? (
            /* Full Command Center (Ops Mode): Spacious 2-Column Enterprise Layout */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 h-full items-start">
              <div className="lg:col-span-5 space-y-3">{renderQueuePanel()}</div>
              <div className="lg:col-span-7 space-y-3">
                {renderTriageWorkspace(heroTicket)}
              </div>
            </div>
          ) : (
            /* Split-View (Live Sync): Stacked Hero + Queue */
            <div className="space-y-4">
              {renderTriageWorkspace(heroTicket)}
              {renderQueuePanel()}
              {resolvedTickets.length > 0 && (
                <div className="pt-1 flex items-center justify-between text-[11px] text-slate-500 px-1">
                  <span>
                    Resolved Today:{' '}
                    <strong className="text-[#059669]">{resolvedTickets.length}</strong>
                  </span>
                  <span>
                    Session Protected:{' '}
                    <strong className="text-[#090D16] tabular-nums">
                      ₹{resolvedTickets.reduce((acc, t) => acc + t.revenueSaved, 0).toLocaleString('en-IN')}
                    </strong>
                  </span>
                </div>
              )}
            </div>
          ))}

        {/* ================= TAB 2: HUB INVENTORY & SWAP HEATMAP ================= */}
        {activeTab === 'inventory' && (
          <div className="space-y-5 animate-slide-up">
            {/* Live Swap Station Congestion Cards (NCR Hubs) */}
            <section>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <div>
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                    <BatteryCharging className="w-3.5 h-3.5 text-[#059669]" />
                    NCR Battery Swap Load &amp; Congestion Heatmap
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Noida Sec-62 (92% Load - Rerouting) → Noida Sec-59 (45% Load - Optimal), Gurugram DLF Ph-3 &amp; Udyog Vihar
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onToggleAutoReroute}
                  className={`inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                    autoRerouteEnabled
                      ? 'bg-[#090D16] text-[#00D26A] border-[#00D26A]/50 shadow-sm'
                      : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400'
                  }`}
                >
                  <span
                    className={`w-8 h-4 rounded-full p-0.5 transition-colors flex items-center ${
                      autoRerouteEnabled ? 'bg-[#00D26A] justify-end' : 'bg-slate-300 justify-start'
                    }`}
                  >
                    <span className="w-3 h-3 rounded-full bg-white shadow-sm" />
                  </span>
                  <span>Auto-Reroute Low-Battery Riders</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {swapStations.map((station) => {
                  const isCongested = station.loadPct >= 75;
                  const isOptimal = station.loadPct <= 46;
                  return (
                    <div
                      key={station.id}
                      className={`rounded-xl p-3.5 border transition-all ${
                        isCongested
                          ? 'bg-rose-50/50 border-rose-200'
                          : isOptimal
                          ? 'bg-emerald-50/40 border-emerald-200'
                          : 'bg-white border-slate-900/[0.08]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-[#090D16]">{station.name}</span>
                            <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-500">
                              {station.region}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-500 mt-0.5 tabular-nums">
                            {station.distance} away • {station.chargedBatteries} charged packs ready
                          </div>
                        </div>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider shrink-0 ${
                            isCongested
                              ? 'bg-rose-100 text-rose-700'
                              : isOptimal
                              ? 'bg-emerald-100 text-[#059669]'
                              : 'bg-amber-100 text-amber-700'
                          }`}
                        >
                          {station.loadPct}% Load - {station.status}
                        </span>
                      </div>

                      {isCongested && (
                        <div className="mt-2 px-2.5 py-1.5 rounded-lg bg-rose-100/80 border border-rose-200 text-[10.5px] font-bold text-rose-700 flex items-center justify-between gap-2">
                          <span>⚠️ Rerouting swaps → Noida Sec-59 (45% Optimal)</span>
                          <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                        </div>
                      )}

                      <div className="mt-3 space-y-1.5">
                        <div className="flex items-center justify-between text-[11px] font-bold tabular-nums">
                          <span className="text-slate-600">
                            Load: {station.loadPct}% ({station.queueRiders} riders)
                          </span>
                          <span
                            className={
                              isCongested
                                ? 'text-rose-600'
                                : isOptimal
                                ? 'text-[#059669]'
                                : 'text-amber-600'
                            }
                          >
                            {station.waitMins} min wait
                          </span>
                        </div>
                        <div className="h-2.5 w-full rounded-full bg-white border border-slate-200/80 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${
                              isCongested
                                ? 'bg-rose-500'
                                : isOptimal
                                ? 'bg-[#00D26A]'
                                : 'bg-amber-500'
                            }`}
                            style={{ width: `${station.loadPct}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Real-Time Hub Spare Parts Grid */}
            <section className="pt-2 border-t border-slate-900/[0.06]">
              <div className="mb-3">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                  <Package className="w-3.5 h-3.5 text-[#059669]" />
                  Live Spare-Part Lock Bars &amp; Hub ERP Inventory
                </h3>
                <p className="text-[11px] text-slate-500">
                  Real-time ERP stock locks across 2W Express Bays, 3W Cargo Docks &amp; 30-Min RSA Vans
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {inventory.map((part) => {
                  const pct = Math.round((part.stock / part.maxStock) * 100);
                  const isLow = part.stock <= 5;
                  return (
                    <div
                      key={part.id}
                      className="rounded-xl bg-white border border-slate-900/[0.08] p-3.5 shadow-sm flex flex-col justify-between gap-2.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-xs font-bold text-[#090D16]">{part.name}</div>
                          <div className="text-[10.5px] font-mono text-slate-400 mt-0.5">
                            {part.hub} • {part.sku}
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <div
                            className={`text-sm font-extrabold tabular-nums ${
                              isLow ? 'text-rose-600' : 'text-[#090D16]'
                            }`}
                          >
                            {part.stock}{' '}
                            <span className="text-[11px] font-medium text-slate-400">
                              / {part.maxStock}
                            </span>
                          </div>
                          {part.reserved > 0 && (
                            <span className="inline-block text-[10px] font-bold text-amber-700 bg-amber-50 px-1.5 py-[1px] rounded border border-amber-200 tabular-nums">
                              {part.reserved} Locked by AI
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${
                              isLow
                                ? 'bg-rose-500'
                                : pct < 50
                                ? 'bg-amber-500'
                                : 'bg-[#00D26A]'
                            }`}
                            style={{ width: `${Math.max(8, pct)}%` }}
                          />
                        </div>
                        <div className="flex items-center justify-between text-[10.5px] text-slate-500">
                          <span>{isLow ? 'Low Stock Alert' : `Restock: ${part.etaRestock}`}</span>
                          <button
                            type="button"
                            onClick={() => onRestockPart(part.id)}
                            className="inline-flex items-center gap-1 font-bold text-[#059669] hover:text-[#090D16] transition-colors"
                          >
                            <RefreshCw className="w-3 h-3" />
                            <span>+5 Replenish</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* ================= TAB 3: FOUNDER UNIT ECONOMICS & ROI ================= */}
        {activeTab === 'roi' && (
          <div className="space-y-4 animate-slide-up">
            {/* Executive Sliders Card */}
            <div className="rounded-2xl bg-[#090D16] text-white p-5 border border-slate-800 shadow-lg space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-wider text-[#00D26A]">
                    <Sliders className="w-3.5 h-3.5" />
                    <span>Founder Unit Economics &amp; Scale ROI Simulator</span>
                  </div>
                  <h3 className="text-base font-extrabold mt-0.5">
                    P&amp;L &amp; Fleet Uptime Impact Across Zypp Electric Scale
                  </h3>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[11px] font-mono text-slate-300">
                  ~₹42 manual call triage vs. ~₹1.80 AI WhatsApp triage
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <label htmlFor="fleet-slider" className="text-xs font-semibold text-slate-300">
                      Active Fleet Size (EVs)
                    </label>
                    <span className="text-sm font-extrabold text-[#00D26A] tabular-nums">
                      {fleetSize.toLocaleString('en-IN')} EVs
                    </span>
                  </div>
                  <input
                    id="fleet-slider"
                    type="range"
                    min={5000}
                    max={50000}
                    step={1000}
                    value={fleetSize}
                    onChange={(e) => setFleetSize(Number(e.target.value))}
                    className="w-full zypp-slider bg-slate-700"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-mono tabular-nums">
                    <span>5,000 EVs</span>
                    <span>30,000 EVs (Default)</span>
                    <span>50,000 EVs</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <label htmlFor="delay-slider" className="text-xs font-semibold text-slate-300">
                      Hub Turnaround Cut / Rider
                    </label>
                    <span className="text-sm font-extrabold text-[#00D26A] tabular-nums">
                      {delaySavedMins} mins / day
                    </span>
                  </div>
                  <input
                    id="delay-slider"
                    type="range"
                    min={15}
                    max={60}
                    step={5}
                    value={delaySavedMins}
                    onChange={(e) => setDelaySavedMins(Number(e.target.value))}
                    className="w-full zypp-slider bg-slate-700"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-mono tabular-nums">
                    <span>15 mins</span>
                    <span>35 mins (Target)</span>
                    <span>60 mins</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 3 Live Auto-Calculating ROI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              <div className="rounded-2xl bg-white border border-[#00D26A]/50 p-4 shadow-glow-green">
                <div className="flex items-center justify-between">
                  <span className="w-8 h-8 rounded-xl bg-[#090D16] text-[#00D26A] flex items-center justify-center">
                    <IndianRupee className="w-4 h-4" />
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-[10.5px] font-bold text-[#059669]">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                    95.7% Cost Cut
                  </span>
                </div>
                <div className="mt-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  L1 Support Cost Saved
                </div>
                <div className="text-2xl font-extrabold text-[#059669] mt-1">
                  <AnimatedNumber value={annualL1SavedCrores} prefix="₹" suffix=" Cr / yr" decimals={2} />
                </div>
                <div className="text-xs font-bold text-[#090D16] mt-0.5 tabular-nums">
                  <AnimatedNumber value={monthlyL1SavedCrores} prefix="₹" suffix=" Cr / mo" decimals={2} />
                  <span className="font-normal text-slate-500"> (₹42 → ₹1.80/ticket)</span>
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-slate-900/[0.08] p-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="w-8 h-8 rounded-xl bg-emerald-500/15 text-[#059669] flex items-center justify-center">
                    <Clock className="w-4 h-4" />
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-[10.5px] font-bold text-[#059669]">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                    +{delaySavedMins}m / EV
                  </span>
                </div>
                <div className="mt-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Daily Fleet Riding Hours Unlocked
                </div>
                <div className="text-2xl font-extrabold text-[#090D16] mt-1">
                  <AnimatedNumber value={extraDailyRidingHours} suffix=" hrs / day" />
                </div>
                <div className="text-xs font-semibold text-slate-600 mt-0.5 tabular-nums">
                  +<AnimatedNumber value={extraMonthlyDeliveries} /> extra monthly orders
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-slate-900/[0.08] p-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="w-8 h-8 rounded-xl bg-sky-500/15 text-sky-600 flex items-center justify-center">
                    <Wrench className="w-4 h-4" />
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-[10.5px] font-bold text-sky-600">
                    Smart Job Card
                  </span>
                </div>
                <div className="mt-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Bay Idle &amp; Leakage Reduction
                </div>
                <div className="text-2xl font-extrabold text-[#090D16] mt-1">
                  <AnimatedNumber value={bayTurnaroundGainPct} suffix="% faster" />
                </div>
                <div className="text-xs font-semibold text-[#059669] mt-0.5 tabular-nums">
                  <AnimatedNumber value={monthlyRiderRetentionCrores} prefix="₹" suffix=" Cr/mo" decimals={2} />{' '}
                  <span className="text-slate-500 font-normal">rider earnings retained</span>
                </div>
              </div>
            </div>

            {/* Visual Comparison Bar Chart */}
            <div className="rounded-2xl bg-white border border-slate-900/[0.08] p-4 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
                    Comparison Benchmark: Traditional Call Center vs. Zypp RiderOps AI
                  </h4>
                  <p className="text-[11px] text-slate-500">
                    Cost per ticket, hub turnaround time, and missing-part bay idle comparison
                  </p>
                </div>
                <div className="flex items-center gap-3 text-[10.5px] font-bold">
                  <span className="inline-flex items-center gap-1.5 text-rose-600">
                    <span className="w-2.5 h-2.5 rounded-sm bg-rose-400" />
                    Traditional Call Center
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#059669]">
                    <span className="w-2.5 h-2.5 rounded-sm bg-[#00D26A]" />
                    Zypp RiderOps AI
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="p-3 rounded-xl bg-[#F8FAFC] border border-slate-900/[0.06] space-y-2">
                  <div className="font-bold text-[#090D16]">Cost per Triage Ticket</div>
                  <div>
                    <div className="flex justify-between text-[11px] font-semibold text-rose-600 mb-1 tabular-nums">
                      <span>Traditional Call Center</span>
                      <span>₹42.00</span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-slate-200 overflow-hidden">
                      <div className="h-full w-full bg-rose-400 rounded-full" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[11px] font-bold text-[#059669] mb-1 tabular-nums">
                      <span>Zypp RiderOps AI</span>
                      <span>₹1.80</span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-slate-200 overflow-hidden">
                      <div className="h-full w-[5%] min-w-[10px] bg-[#00D26A] rounded-full" />
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[#F8FAFC] border border-slate-900/[0.06] space-y-2">
                  <div className="font-bold text-[#090D16]">Avg. Hub Downtime / Incident</div>
                  <div>
                    <div className="flex justify-between text-[11px] font-semibold text-rose-600 mb-1 tabular-nums">
                      <span>Traditional Call Center</span>
                      <span>64 mins</span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-slate-200 overflow-hidden">
                      <div className="h-full w-full bg-rose-400 rounded-full" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[11px] font-bold text-[#059669] mb-1 tabular-nums">
                      <span>Zypp RiderOps AI</span>
                      <span>{Math.max(14, 64 - delaySavedMins)} mins</span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-slate-200 overflow-hidden">
                      <div
                        className="h-full bg-[#00D26A] rounded-full transition-all duration-300"
                        style={{
                          width: `${Math.max(22, Math.round(((64 - delaySavedMins) / 64) * 100))}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[#F8FAFC] border border-slate-900/[0.06] space-y-2">
                  <div className="font-bold text-[#090D16]">Bay Idle (Missing Part) Rate</div>
                  <div>
                    <div className="flex justify-between text-[11px] font-semibold text-rose-600 mb-1 tabular-nums">
                      <span>Traditional Call Center</span>
                      <span>24% idle</span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-slate-200 overflow-hidden">
                      <div className="h-full w-[80%] bg-rose-400 rounded-full" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[11px] font-bold text-[#059669] mb-1 tabular-nums">
                      <span>Zypp RiderOps AI</span>
                      <span>&lt; 2% idle</span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-slate-200 overflow-hidden">
                      <div className="h-full w-[8%] bg-[#00D26A] rounded-full" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
