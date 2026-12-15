import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { ExecutiveHeader } from './components/ExecutiveHeader';
import { WhatsAppSimulator } from './components/WhatsAppSimulator';
import { CommandCenter } from './components/CommandCenter';
import { ArchitectureModal } from './components/ArchitectureModal';
import {
  HUB_MODES,
  INITIAL_CHAT_THREADS,
  INITIAL_INVENTORY,
  INITIAL_KPIS,
  INITIAL_SWAP_STATIONS,
  INITIAL_TICKETS,
  analyzeCustomRiderMessage,
} from './data/mockEngine';

function getCurrentTimeStr() {
  const now = new Date();
  return now.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

export default function App() {
  const [kpis, setKpis] = useState(INITIAL_KPIS);
  const [hubModeId, setHubModeId] = useState('owned');
  const [viewMode, setViewMode] = useState('split');
  const [isWhatsAppDrawerOpen, setIsWhatsAppDrawerOpen] = useState(false);
  const [inventory, setInventory] = useState(INITIAL_INVENTORY);
  const [swapStations, setSwapStations] = useState(INITIAL_SWAP_STATIONS);
  const [autoRerouteEnabled, setAutoRerouteEnabled] = useState(false);
  const [tickets, setTickets] = useState(INITIAL_TICKETS);
  const [activeTicketId, setActiveTicketId] = useState(INITIAL_TICKETS[0].id);
  const [chatThreads, setChatThreads] = useState(INITIAL_CHAT_THREADS);
  const [isArchOpen, setIsArchOpen] = useState(false);
  const [isThinking, setIsThinking] = useState(false);

  const nextTokenRef = useRef(905);
  const inventoryRef = useRef(inventory);
  inventoryRef.current = inventory;

  const currentHubMode = HUB_MODES[hubModeId] || HUB_MODES.owned;
  const activeTicket =
    tickets.find((t) => t.id === activeTicketId) || tickets[0];
  const activeMessages = chatThreads[activeTicket.id] || [];

  // Live 1s timer for repair bays (elapsed up) and RSA van dispatch (SLA countdown)
  useEffect(() => {
    const interval = setInterval(() => {
      setTickets((prev) =>
        prev.map((t) => {
          if (t.status === 'in_repair') {
            return { ...t, elapsedSeconds: t.elapsedSeconds + 1 };
          }
          if (t.status === 'rsa_dispatched' && typeof t.rsaRemainingSeconds === 'number') {
            return { ...t, rsaRemainingSeconds: Math.max(0, t.rsaRemainingSeconds - 1) };
          }
          return t;
        })
      );
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const processRiderComplaint = (payload) => {
    if (isThinking) return;

    const targetRider = payload.forceRider || activeTicket;
    const baseThreadId = activeTicket.id;
    const timeNow = getCurrentTimeStr();

    if (!payload.isProactiveIoT) {
      const riderMsg = {
        id: `rider-${Date.now()}`,
        sender: 'rider',
        text: payload.riderMessage,
        hasPhoto: Boolean(payload.hasPhoto),
        photoType: payload.photoType || 'side-stand',
        visionBadge: payload.visionBadge || null,
        hasVoice: Boolean(payload.hasVoice),
        voiceDuration: payload.voiceDuration,
        voiceTranscriptBadge: payload.voiceTranscriptBadge || null,
        time: timeNow,
      };

      setChatThreads((prev) => ({
        ...prev,
        [baseThreadId]: [...(prev[baseThreadId] || []), riderMsg],
      }));
    }

    setIsThinking(true);

    setTimeout(() => {
      const tokenNum = nextTokenRef.current++;
      const tokenId = `ZYP-${tokenNum}`;
      const replyTime = getCurrentTimeStr();

      const currentInv = inventoryRef.current;
      const targetPart = currentInv.find((p) => p.id === payload.inventoryId);
      const oldStock = targetPart ? targetPart.stock : 7;
      const newStock = Math.max(0, oldStock - 1);

      const inventoryActionText = targetPart
        ? `1x ${targetPart.name.split(' ').slice(0, 3).join(' ')} Locked (Stock: ${oldStock} → ${newStock})`
        : `1x ${payload.partName} Locked`;

      setInventory((prev) =>
        prev.map((part) => {
          if (part.id === payload.inventoryId) {
            return {
              ...part,
              stock: Math.max(0, part.stock - 1),
              reserved: part.reserved + 1,
            };
          }
          return part;
        })
      );

      const resolvedHubName =
        hubModeId === 'franchise' && payload.type !== 'swap'
          ? currentHubMode.hubName
          : payload.hubName;

      const botMsg = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        variant: payload.isProactiveIoT ? 'proactive_iot' : undefined,
        telemetry: payload.telemetry || null,
        text: payload.aiSummary,
        time: replyTime,
        triageLatency: payload.triageLatency || '1.0s',
        gatePass: {
          tokenId,
          hubName: resolvedHubName,
          hubMeta: payload.hubMeta,
          bay: payload.bay,
          tech: payload.tech,
          partName: payload.partName,
          turnaroundEta: payload.turnaroundEta || '8 mins',
          swapComparison: payload.swapComparison || null,
        },
      };

      const newTicket = {
        id: tokenId,
        ecosystemType: payload.detectedIntent,
        riderName: targetRider.riderName,
        riderId: targetRider.riderId,
        partner: targetRider.partner,
        isCargo3W: Boolean(targetRider.isCargo3W),
        city: targetRider.city,
        channel: payload.channel || 'WhatsApp AI',
        rawMessage: payload.riderMessage,
        triageLatency: payload.triageLatency || '1.0s',
        detectedIntent: payload.detectedIntent,
        severity: payload.severity,
        smartJobCard: payload.smartJobCard || null,
        isProactiveIoT: Boolean(payload.isProactiveIoT),
        telemetry: payload.telemetry || null,
        complianceBadge: payload.complianceBadge || null,
        churnRisk: payload.churnRisk || {
          level: 'high',
          label: '⚠️ High Churn Risk (2nd breakdown in 7 days)',
          rentShieldSummary:
            '🛡️ Zypp Rent & SLA Shield: ₹199/day Lower Slab Locked & Partner Dispatch Auto-Paused',
        },
        inventoryAction: inventoryActionText,
        inventoryId: payload.inventoryId,
        partName: payload.partName,
        revenueSaved: payload.revenueSaved,
        downtimeSavedMins: payload.downtimeSavedMins || 38,
        turnaroundEta: payload.turnaroundEta || '8 mins',
        hubName: resolvedHubName,
        hubMeta: payload.hubMeta,
        bay: payload.bay,
        tech: payload.tech,
        status: payload.type === 'swap' ? 'rerouted' : 'queued',
        elapsedSeconds: 0,
        createdAt: replyTime,
        rentShieldEnabled: true,
        type: payload.type || 'repair',
      };

      setChatThreads((prev) => {
        const baseMsgs = payload.isProactiveIoT ? [] : prev[baseThreadId] || [];
        return {
          ...prev,
          [tokenId]: [...baseMsgs, botMsg],
        };
      });

      setTickets((prev) => [newTicket, ...prev]);
      setActiveTicketId(tokenId);

      setKpis((prev) => ({
        ...prev,
        autoTriageAccuracy: Math.min(99.4, Number((prev.autoTriageAccuracy + 0.1).toFixed(1))),
        swapReroutesCount:
          payload.type === 'swap' ? prev.swapReroutesCount + 1 : prev.swapReroutesCount,
        dailyEarningsProtected:
          prev.dailyEarningsProtected + Math.round(payload.revenueSaved * 0.25) + 150,
      }));

      setIsThinking(false);
    }, payload.isProactiveIoT ? 850 : 1100);
  };

  const handleTriggerScenario = (preset) => {
    processRiderComplaint(preset);
  };

  const handleSendCustomMessage = (text) => {
    const analyzed = analyzeCustomRiderMessage(text);
    processRiderComplaint(analyzed);
  };

  const handleStartRepair = (ticketId) => {
    setTickets((prev) =>
      prev.map((t) =>
        t.id === ticketId ? { ...t, status: 'in_repair', elapsedSeconds: t.elapsedSeconds || 1 } : t
      )
    );
  };

  const handleToggleRentShield = (ticketId) => {
    const target = tickets.find((t) => t.id === ticketId);
    if (!target) return;

    const nextState = !target.rentShieldEnabled;
    setTickets((prev) =>
      prev.map((t) => (t.id === ticketId ? { ...t, rentShieldEnabled: nextState } : t))
    );
    setKpis((prev) => ({
      ...prev,
      dailyEarningsProtected: Math.max(
        0,
        prev.dailyEarningsProtected + (nextState ? 150 : -150)
      ),
    }));
  };

  const handleCompleteTicket = (ticketId) => {
    const target = tickets.find((t) => t.id === ticketId);
    if (!target || target.status === 'resolved') return;

    setTickets((prev) =>
      prev.map((t) => (t.id === ticketId ? { ...t, status: 'resolved' } : t))
    );
    setActiveTicketId(ticketId);

    if (target.inventoryId) {
      setInventory((prev) =>
        prev.map((part) =>
          part.id === target.inventoryId
            ? { ...part, reserved: Math.max(0, part.reserved - 1) }
            : part
        )
      );
    }

    const rentShieldBonus = target.rentShieldEnabled ? 150 : 0;

    setKpis((prev) => ({
      ...prev,
      avgDowntimeSavedMins: Math.min(48, prev.avgDowntimeSavedMins + 1),
      dailyEarningsProtected:
        prev.dailyEarningsProtected + target.revenueSaved + rentShieldBonus,
      swapReroutesCount:
        target.type === 'swap' ? prev.swapReroutesCount + 1 : prev.swapReroutesCount,
    }));

    setChatThreads((prev) => ({
      ...prev,
      [ticketId]: [
        ...(prev[ticketId] || []),
        {
          id: `cleared-${Date.now()}`,
          sender: 'bot',
          variant: 'gate_cleared',
          ticketId: target.id,
          bay: target.bay,
          tech: target.tech,
          partName: target.partName,
          turnaroundEta: target.turnaroundEta || '8 mins',
          hubName: target.hubName,
          revenueSaved: target.revenueSaved + rentShieldBonus,
          time: getCurrentTimeStr(),
          text: `${target.riderName} ji, aapka vehicle (${target.riderId}) ready hai! ${
            target.rentShieldEnabled
              ? '₹199/day Rent Slab Shield active hai (order-target penalty waived). '
              : ''
          }Gate security par #${target.id} QR Pass dikhayein aur ${target.partner} deliveries resume karein.`,
        },
      ],
    }));
  };

  const handleSelectTicket = (ticketId) => {
    setActiveTicketId(ticketId);
  };

  const handleRestockPart = (partId) => {
    setInventory((prev) =>
      prev.map((part) =>
        part.id === partId ? { ...part, stock: Math.min(part.maxStock, part.stock + 5) } : part
      )
    );
  };

  const handleToggleAutoReroute = () => {
    const nextState = !autoRerouteEnabled;
    setAutoRerouteEnabled(nextState);

    if (nextState) {
      setSwapStations([
        {
          id: 'sec-62',
          name: 'Noida Sec-62',
          region: 'Noida NCR',
          distance: '0.6 km',
          loadPct: 58,
          waitMins: 4,
          queueRiders: 5,
          chargedBatteries: 6,
          status: 'Balanced',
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
          loadPct: 52,
          waitMins: 2,
          queueRiders: 3,
          chargedBatteries: 7,
          status: 'Healthy',
        },
        {
          id: 'udyog-vihar',
          name: 'Gurugram Udyog Vihar',
          region: 'Gurugram NCR',
          distance: '3.1 km',
          loadPct: 42,
          waitMins: 1,
          queueRiders: 2,
          chargedBatteries: 10,
          status: 'Healthy',
        },
      ]);
      setKpis((prev) => ({
        ...prev,
        swapReroutesCount: prev.swapReroutesCount + 6,
        dailyEarningsProtected: prev.dailyEarningsProtected + 1450,
      }));
    } else {
      setSwapStations(INITIAL_SWAP_STATIONS);
    }
  };

  const handleChangeViewMode = (mode) => {
    setViewMode(mode);
    if (mode === 'split') {
      setIsWhatsAppDrawerOpen(false);
    }
  };

  return (
    <div className="min-h-screen lg:h-screen flex flex-col bg-[#F8FAFC] text-[#090D16] overflow-x-hidden lg:overflow-hidden">
      {/* Top Executive Telemetry Header + View Mode & Hub Switchers */}
      <ExecutiveHeader
        kpis={kpis}
        hubModeId={hubModeId}
        onChangeHubMode={setHubModeId}
        viewMode={viewMode}
        onChangeViewMode={handleChangeViewMode}
        onOpenArchitecture={() => setIsArchOpen(true)}
      />

      {/* Main Workspace: Split-View (35% / 65%) OR Full Command Center (100% Ops Mode) */}
      <main
        className={`flex-1 min-h-0 max-w-[1640px] w-full mx-auto px-4 lg:px-5 py-3.5 grid gap-5 ${
          viewMode === 'split'
            ? 'grid-cols-1 lg:grid-cols-[35%_minmax(0,1fr)]'
            : 'grid-cols-1'
        }`}
      >
        {/* Left Column: Rider WhatsApp Simulator (visible in Split-View) */}
        {viewMode === 'split' && (
          <section className="min-h-0 flex items-center justify-center">
            <WhatsAppSimulator
              activeRider={activeTicket}
              messages={activeMessages}
              isThinking={isThinking}
              onTriggerScenario={handleTriggerScenario}
              onSendCustomMessage={handleSendCustomMessage}
            />
          </section>
        )}

        {/* Right / Full Column: Zypp Hub Live Command Center */}
        <section className="min-h-0">
          <CommandCenter
            tickets={tickets}
            activeTicketId={activeTicket.id}
            viewMode={viewMode}
            hubMode={currentHubMode}
            inventory={inventory}
            swapStations={swapStations}
            autoRerouteEnabled={autoRerouteEnabled}
            onToggleAutoReroute={handleToggleAutoReroute}
            onStartRepair={handleStartRepair}
            onCompleteTicket={handleCompleteTicket}
            onToggleRentShield={handleToggleRentShield}
            onRestockPart={handleRestockPart}
            onSelectTicket={handleSelectTicket}
            onOpenWhatsAppDrawer={() => setIsWhatsAppDrawerOpen(true)}
          />
        </section>
      </main>

      {/* Slide-Over WhatsApp Thread Drawer (for Full Command Center Ops Mode) */}
      {viewMode === 'full' && isWhatsAppDrawerOpen && (
        <div
          className="fixed inset-0 z-40 flex justify-end bg-[#090D16]/50 backdrop-blur-[2px]"
          onClick={() => setIsWhatsAppDrawerOpen(false)}
        >
          <div
            className="relative w-full max-w-[460px] h-full bg-[#F8FAFC] border-l border-slate-900/10 shadow-2xl p-4 flex flex-col animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-900/[0.08] shrink-0">
              <div>
                <div className="text-xs font-extrabold text-[#090D16]">
                  Live Rider WhatsApp Thread • #{activeTicket.id}
                </div>
                <div className="text-[11px] text-slate-500">
                  {activeTicket.riderName} ({activeTicket.riderId}) • {activeTicket.partner}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsWhatsAppDrawerOpen(false)}
                className="w-8 h-8 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600 transition-colors"
                aria-label="Close WhatsApp Drawer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 min-h-0">
              <WhatsAppSimulator
                activeRider={activeTicket}
                messages={activeMessages}
                isThinking={isThinking}
                inDrawer={true}
                onTriggerScenario={handleTriggerScenario}
                onSendCustomMessage={handleSendCustomMessage}
              />
            </div>
          </div>
        </div>
      )}

      {/* Architecture & Tech Stack Modal */}
      <ArchitectureModal
        isOpen={isArchOpen}
        onClose={() => setIsArchOpen(false)}
      />
    </div>
  );
}
