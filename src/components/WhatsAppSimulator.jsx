import React, { useEffect, useRef, useState } from 'react';
import {
  Wifi,
  BatteryCharging,
  BadgeCheck,
  CheckCheck,
  Send,
  Mic,
  Paperclip,
  Play,
  Pause,
  MapPin,
  Wrench,
  PackageCheck,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  Phone,
  Video,
  Clock,
} from 'lucide-react';
import {
  ZyppLogo,
  MiniQrCode,
  ScooterDiagnosticPhoto,
  TyreBrakeWearPhoto,
  VoiceWaveform,
  WhatsAppPatternBg,
} from './SvgAssets';
import { SCENARIO_PRESETS } from '../data/mockEngine';

export function WhatsAppSimulator({
  activeRider,
  messages,
  isThinking,
  inDrawer = false,
  onTriggerScenario,
  onSendCustomMessage,
}) {
  const [inputText, setInputText] = useState('');
  const [playingMsgId, setPlayingMsgId] = useState(null);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isThinking, activeRider?.id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = inputText.trim();
    if (!trimmed || isThinking) return;
    onSendCustomMessage(trimmed);
    setInputText('');
  };

  const toggleVoicePlay = (id) => {
    if (playingMsgId === id) {
      setPlayingMsgId(null);
    } else {
      setPlayingMsgId(id);
      setTimeout(() => {
        setPlayingMsgId((curr) => (curr === id ? null : curr));
      }, 3200);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-full w-full">
      {/* Realistic Hardware Smartphone Frame */}
      <div
        className={`relative w-full h-full bg-[#090D16] rounded-[38px] p-[9px] shadow-phone border border-slate-800 flex flex-col ${
          inDrawer ? 'max-w-[420px] max-h-full' : 'max-w-[440px] max-h-[820px] min-h-[580px]'
        }`}
      >
        {/* Hardware side buttons */}
        <div className="hidden sm:block absolute -left-[3px] top-28 w-[3px] h-10 bg-slate-700 rounded-l" />
        <div className="hidden sm:block absolute -left-[3px] top-44 w-[3px] h-14 bg-slate-700 rounded-l" />
        <div className="hidden sm:block absolute -right-[3px] top-36 w-[3px] h-16 bg-slate-700 rounded-r" />

        {/* Inner Screen */}
        <div className="relative flex-1 bg-[#EFEAE2] rounded-[33px] overflow-hidden flex flex-col border border-white/10">
          {/* Status Bar + Dynamic Island */}
          <div className="bg-[#075E54] text-white px-5 pt-2.5 pb-1.5 flex items-center justify-between text-[11px] font-semibold tabular-nums select-none shrink-0 relative">
            <span>20:23</span>
            {/* Dynamic Island */}
            <div className="w-24 h-5 bg-[#090D16] rounded-full flex items-center justify-end px-2 gap-1.5 shadow-inner">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="w-2.5 h-2.5 rounded-full bg-slate-800 border border-slate-700" />
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-bold tracking-tight">5G</span>
              <Wifi className="w-3 h-3" />
              <div className="flex items-center gap-0.5">
                <span>98%</span>
                <BatteryCharging className="w-3.5 h-3.5 text-[#00D26A]" />
              </div>
            </div>
          </div>

          {/* WhatsApp Business Header */}
          <div className="bg-[#075E54] text-white px-3.5 py-2.5 flex items-center justify-between shadow-sm shrink-0 z-10">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="relative shrink-0">
                <ZyppLogo className="w-9 h-9 rounded-full" />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#00D26A] ring-2 ring-[#075E54]" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1">
                  <span className="text-[13px] font-bold truncate">Zypp Rider Sahayak</span>
                  <BadgeCheck className="w-3.5 h-3.5 text-[#00D26A] fill-[#00D26A]/20 shrink-0" />
                </div>
                <p className="text-[10.5px] text-emerald-100/90 truncate font-medium">
                  Synced with {activeRider.riderName} • #{activeRider.id}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 text-white/85 shrink-0">
              <Video className="w-4 h-4 opacity-80" />
              <Phone className="w-3.5 h-3.5 opacity-80" />
            </div>
          </div>

          {/* Strictly Synced Active Rider Profile Pill */}
          <div className="bg-white/95 backdrop-blur-sm border-b border-slate-900/[0.08] px-3 py-1.5 flex items-center justify-between gap-2 text-[10.5px] z-10 shrink-0">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="w-2 h-2 rounded-full bg-[#00D26A] shrink-0" />
              <span className="font-bold text-[#090D16] truncate">{activeRider.riderName}</span>
              <span className="text-slate-400">•</span>
              <span className="font-mono text-slate-600 tabular-nums shrink-0">
                {activeRider.riderId}
              </span>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              {activeRider.isCargo3W && (
                <span className="px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300 font-extrabold text-[9px]">
                  🚛 3W
                </span>
              )}
              <span className="px-2 py-0.5 rounded-full bg-violet-50 text-violet-700 border border-violet-200 font-bold text-[9.5px] truncate max-w-[115px]">
                {activeRider.partner}
              </span>
            </div>
          </div>

          {/* Chat Canvas */}
          <div className="relative flex-1 overflow-y-auto px-3 py-3 space-y-2.5 custom-scrollbar">
            <WhatsAppPatternBg />

            {/* Encryption / Sync Notice */}
            <div className="relative z-10 flex justify-center">
              <div className="px-3 py-1 rounded-lg bg-[#FFF8D6] border border-amber-200/70 text-[10px] text-slate-600 text-center max-w-[94%] shadow-sm">
                🔒 Live 2-Way Thread for <span className="font-bold">{activeRider.riderName}</span> ({activeRider.city}). Voice, photo &amp; Hinglish auto-triaged.
              </div>
            </div>

            {/* Message Bubbles */}
            {messages.map((msg) => {
              const isRider = msg.sender === 'rider';

              if (isRider) {
                return (
                  <div key={msg.id} className="relative z-10 flex justify-end animate-slide-up">
                    <div className="max-w-[88%] bg-[#D9FDD3] text-[#090D16] rounded-2xl rounded-tr-sm px-3 py-2 shadow-sm border border-emerald-900/[0.08]">
                      {/* Optional Diagnostic Photo */}
                      {msg.hasPhoto && (
                        <div className="mb-2 space-y-1.5">
                          <div className="rounded-lg overflow-hidden border border-slate-900/10 bg-[#090D16]">
                            {msg.photoType === 'tyre-brake' ? (
                              <TyreBrakeWearPhoto className="w-full h-32" />
                            ) : (
                              <ScooterDiagnosticPhoto className="w-full h-32" />
                            )}
                          </div>
                          {msg.visionBadge && (
                            <div className="px-2 py-1 rounded-lg bg-[#090D16] text-[#00D26A] text-[10px] font-bold leading-snug border border-[#00D26A]/40">
                              {msg.visionBadge}
                            </div>
                          )}
                        </div>
                      )}

                      {/* Optional Voice Note Bubble */}
                      {msg.hasVoice && (
                        <div className="mb-1.5 bg-white/85 rounded-xl p-2 border border-emerald-900/10">
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => toggleVoicePlay(msg.id)}
                              className="w-7 h-7 rounded-full bg-[#00D26A] text-[#090D16] flex items-center justify-center shrink-0 hover:bg-[#10B981] transition-colors"
                              aria-label="Play voice note"
                            >
                              {playingMsgId === msg.id ? (
                                <Pause className="w-3.5 h-3.5 fill-current" />
                              ) : (
                                <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                              )}
                            </button>
                            <div className="flex-1 min-w-0">
                              <VoiceWaveform playing={playingMsgId === msg.id} />
                            </div>
                            <span className="text-[10px] font-mono font-semibold text-slate-600 tabular-nums">
                              {msg.voiceDuration || '0:08'}
                            </span>
                          </div>
                          <div className="mt-1.5 pt-1.5 border-t border-slate-900/[0.08] text-[10px] text-slate-700 leading-snug">
                            {msg.voiceTranscriptBadge ? (
                              <span className="font-semibold text-[#059669]">
                                {msg.voiceTranscriptBadge}
                              </span>
                            ) : (
                              <>
                                <span className="font-bold text-[#059669] uppercase tracking-wider text-[9px] mr-1">
                                  Whisper Hinglish:
                                </span>
                                “{msg.text}”
                              </>
                            )}
                          </div>
                        </div>
                      )}

                      {!msg.hasVoice && (
                        <p className="text-[12.5px] leading-snug font-medium text-[#090D16]">
                          {msg.text}
                        </p>
                      )}

                      <div className="flex items-center justify-end gap-1 mt-1">
                        <span className="text-[9.5px] text-slate-500 tabular-nums">{msg.time}</span>
                        <CheckCheck className="w-3.5 h-3.5 text-sky-500" />
                      </div>
                    </div>
                  </div>
                );
              }

              // Two-Way Dispatched Express Hub Digital Gate Pass + QR Code Card
              if (msg.variant === 'gate_cleared') {
                return (
                  <div key={msg.id} className="relative z-10 flex justify-start animate-slide-up">
                    <div className="max-w-[95%] bg-gradient-to-br from-[#064E3B] via-[#065F46] to-[#090D16] text-white rounded-2xl rounded-tl-sm p-3 shadow-glow-green border border-[#00D26A]/60 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-[#00D26A]/20 text-[#00D26A] flex items-center justify-center shrink-0">
                            <CheckCircle2 className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-[10.5px] font-extrabold text-[#00D26A] uppercase tracking-wider">
                              Zypp Express Hub Digital Gate Pass
                            </div>
                            <div className="text-[10px] text-emerald-100/90 font-mono tabular-nums">
                              Token #{msg.ticketId} • Resolved &amp; Dispatched
                            </div>
                          </div>
                        </div>
                        <MiniQrCode seed={msg.ticketId} className="w-12 h-12 shrink-0" />
                      </div>

                      {/* Formatted Green Pass Details Grid */}
                      <div className="rounded-xl bg-black/30 border border-[#00D26A]/30 p-2.5 grid grid-cols-2 gap-2 text-[10.5px]">
                        <div>
                          <div className="text-[9px] uppercase tracking-wider text-emerald-300/80 font-bold">
                            Bay Number
                          </div>
                          <div className="font-bold text-white">{msg.bay}</div>
                        </div>
                        <div>
                          <div className="text-[9px] uppercase tracking-wider text-emerald-300/80 font-bold">
                            Mechanic Name
                          </div>
                          <div className="font-bold text-white">{msg.tech}</div>
                        </div>
                        <div className="col-span-2">
                          <div className="text-[9px] uppercase tracking-wider text-emerald-300/80 font-bold">
                            Reserved Spare Part
                          </div>
                          <div className="font-bold text-emerald-100">{msg.partName}</div>
                        </div>
                        <div>
                          <div className="text-[9px] uppercase tracking-wider text-emerald-300/80 font-bold">
                            Est. Turnaround
                          </div>
                          <div className="font-bold text-[#00D26A] flex items-center gap-1 tabular-nums">
                            <Clock className="w-3 h-3" />
                            {msg.turnaroundEta || '8 mins'}
                          </div>
                        </div>
                        <div>
                          <div className="text-[9px] uppercase tracking-wider text-emerald-300/80 font-bold">
                            Earnings Shielded
                          </div>
                          <div className="font-bold text-[#00D26A] tabular-nums">
                            ₹{msg.revenueSaved}
                          </div>
                        </div>
                      </div>

                      <p className="text-[11.5px] text-emerald-50 leading-snug">{msg.text}</p>

                      <div className="flex items-center justify-between text-[9.5px] text-emerald-200/80 pt-1 border-t border-white/10">
                        <span>{msg.hubName}</span>
                        <span className="tabular-nums">{msg.time}</span>
                      </div>
                    </div>
                  </div>
                );
              }

              // Standard AI Response (or Outbound Proactive IoT Alert) with Digital Express Gate Pass Card
              const isProactive = msg.variant === 'proactive_iot';
              return (
                <div key={msg.id} className="relative z-10 flex justify-start animate-slide-up">
                  <div
                    className={`max-w-[94%] rounded-2xl rounded-tl-sm p-3 shadow-sm space-y-2.5 ${
                      isProactive
                        ? 'bg-gradient-to-br from-indigo-50 via-white to-purple-50 text-[#090D16] border border-indigo-300/80'
                        : 'bg-white text-[#090D16] border border-slate-900/[0.08]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9.5px] font-bold ${
                          isProactive
                            ? 'bg-indigo-600 text-white'
                            : 'bg-[#00D26A]/15 text-[#059669]'
                        }`}
                      >
                        <Sparkles className="w-3 h-3" />
                        {isProactive
                          ? `📡 Proactive IoT Outbound • ${msg.triageLatency || '0.7s'}`
                          : `AI Triaged in ${msg.triageLatency || '1.1s'}`}
                      </span>
                      <span className="text-[9.5px] text-slate-400 font-mono tabular-nums">
                        {msg.time}
                      </span>
                    </div>

                    {isProactive && msg.telemetry && (
                      <div className="flex flex-wrap gap-1">
                        <span className="px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-800 text-[9.5px] font-bold tabular-nums">
                          Battery Temp: {msg.telemetry.batteryTemp}
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-purple-100 text-purple-800 text-[9.5px] font-bold tabular-nums">
                          MCU: {msg.telemetry.mcuVoltage}
                        </span>
                      </div>
                    )}

                    <p className="text-[12px] leading-relaxed text-slate-800 font-medium">
                      {msg.text}
                    </p>

                    {/* Digital Express Gate Pass Card */}
                    {msg.gatePass && (
                      <div className="rounded-xl bg-[#F8FAFC] border border-slate-900/10 overflow-hidden">
                        {/* Pass Header */}
                        <div className="bg-[#090D16] text-white px-3 py-2 flex items-center justify-between gap-2">
                          <div>
                            <div className="text-[9px] uppercase tracking-wider font-bold text-[#00D26A]">
                              Digital Express Gate Pass
                            </div>
                            <div className="text-xs font-extrabold font-mono tracking-tight tabular-nums">
                              Token #{msg.gatePass.tokenId}
                            </div>
                          </div>
                          <MiniQrCode seed={msg.gatePass.tokenId} className="w-11 h-11 shrink-0" />
                        </div>

                        {/* Pass Details */}
                        <div className="p-2.5 space-y-1.5 text-[11px]">
                          <div className="flex items-start gap-2">
                            <MapPin className="w-3.5 h-3.5 text-[#059669] shrink-0 mt-0.5" />
                            <div>
                              <div className="font-bold text-[#090D16] leading-tight">
                                {msg.gatePass.hubName}
                              </div>
                              <div className="text-[10px] text-slate-500 tabular-nums">
                                {msg.gatePass.hubMeta} • ETA {msg.gatePass.turnaroundEta || '8 mins'}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-start gap-2">
                            <Wrench className="w-3.5 h-3.5 text-sky-600 shrink-0 mt-0.5" />
                            <div className="font-semibold text-slate-700 leading-tight">
                              {msg.gatePass.bay} •{' '}
                              <span className="text-[#090D16]">Tech: {msg.gatePass.tech}</span>
                            </div>
                          </div>

                          <div className="flex items-start gap-2">
                            <PackageCheck className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                            <div className="leading-tight">
                              <span className="font-bold text-[#090D16]">
                                {msg.gatePass.partName}
                              </span>{' '}
                              <span className="text-[10px] font-semibold text-[#059669]">
                                (Reserved in Inventory)
                              </span>
                            </div>
                          </div>

                          {/* Smart Battery Swap Alternative Mini-Comparison */}
                          {msg.gatePass.swapComparison && (
                            <div className="mt-2 pt-2 border-t border-slate-200 space-y-1.5">
                              <div className="text-[9.5px] font-bold uppercase tracking-wider text-slate-500">
                                Smart Battery Swap Comparison
                              </div>
                              <div className="flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg bg-rose-50 border border-rose-200/80 text-[10.5px]">
                                <span className="font-bold text-rose-700 flex items-center gap-1">
                                  <AlertTriangle className="w-3 h-3 shrink-0" />
                                  {msg.gatePass.swapComparison.avoid.name}
                                </span>
                                <span className="text-rose-600 font-semibold tabular-nums text-right">
                                  {msg.gatePass.swapComparison.avoid.detail}
                                </span>
                              </div>
                              <div className="flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg bg-emerald-50 border border-emerald-300/80 text-[10.5px]">
                                <span className="font-bold text-[#059669] flex items-center gap-1">
                                  <ShieldCheck className="w-3 h-3 shrink-0" />
                                  {msg.gatePass.swapComparison.recommended.name}
                                </span>
                                <span className="text-[#059669] font-bold tabular-nums text-right">
                                  {msg.gatePass.swapComparison.recommended.detail}
                                </span>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {/* AI Thinking Shimmer State */}
            {isThinking && (
              <div className="relative z-10 flex justify-start animate-slide-up">
                <div className="max-w-[85%] bg-white rounded-2xl rounded-tl-sm px-3.5 py-2.5 border border-[#00D26A]/40 shadow-sm space-y-2">
                  <div className="flex items-center gap-2 text-[11px] font-bold text-[#059669]">
                    <span className="w-2 h-2 rounded-full bg-[#00D26A] animate-ping" />
                    <span>AI Analyzing Hinglish + Telemetry...</span>
                  </div>
                  <div className="h-2.5 w-44 rounded-full ai-shimmer" />
                  <div className="h-2.5 w-32 rounded-full ai-shimmer" />
                </div>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Click Rider Scenarios Bar */}
          <div className="bg-[#F8FAFC]/95 backdrop-blur-sm border-t border-slate-900/[0.08] px-2 pt-2 pb-1.5 z-10 shrink-0">
            <div className="flex items-center justify-between mb-1 px-0.5">
              <span className="text-[9.5px] font-bold uppercase tracking-wider text-slate-400">
                Click Rider Scenarios
              </span>
              <span className="text-[9.5px] font-semibold text-[#059669]">
                Strict 2-Way Sync → Hub
              </span>
            </div>
            <div className="flex gap-1 overflow-x-auto pb-0.5 no-scrollbar">
              {SCENARIO_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  disabled={isThinking}
                  onClick={() => onTriggerScenario(preset)}
                  className={`shrink-0 px-1.5 py-1 rounded-lg border text-[9.5px] tracking-tight font-semibold shadow-sm transition-all disabled:opacity-50 active:scale-[0.97] flex items-center gap-1 ${
                    preset.isProactiveIoT
                      ? 'bg-indigo-50 hover:bg-indigo-600 text-indigo-800 hover:text-white border-indigo-200'
                      : 'bg-white hover:bg-[#090D16] hover:text-white border-slate-900/10 text-[#090D16]'
                  }`}
                >
                  <span>{preset.chipLabel}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Custom Chat Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="bg-[#F0F2F5] px-2.5 py-2 flex items-center gap-1.5 border-t border-slate-900/[0.06] shrink-0"
          >
            <button
              type="button"
              onClick={() => onTriggerScenario(SCENARIO_PRESETS[1])}
              disabled={isThinking}
              title="Send Photo - Tyre/Brake Wear"
              className="w-8 h-8 rounded-full bg-white hover:bg-slate-100 text-slate-600 flex items-center justify-center border border-slate-200 shrink-0 transition-colors"
            >
              <Paperclip className="w-3.5 h-3.5" />
            </button>
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              disabled={isThinking}
              placeholder={`Message as ${activeRider.riderName.split(' ')[0]} (Hinglish)...`}
              className="flex-1 min-w-0 bg-white rounded-full px-3.5 py-2 text-xs text-[#090D16] placeholder:text-slate-400 border border-slate-200 focus:outline-none focus:border-[#00D26A]"
            />
            {inputText.trim() ? (
              <button
                type="submit"
                disabled={isThinking}
                className="w-8 h-8 rounded-full bg-[#00D26A] hover:bg-[#10B981] text-[#090D16] flex items-center justify-center shrink-0 shadow-sm transition-all active:scale-95"
                aria-label="Send message"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onTriggerScenario(SCENARIO_PRESETS[0])}
                disabled={isThinking}
                title="Send Voice Note (0:08) - Throttle Issue"
                className="w-8 h-8 rounded-full bg-[#075E54] hover:bg-[#064E3B] text-white flex items-center justify-center shrink-0 shadow-sm transition-all active:scale-95"
                aria-label="Simulate voice note"
              >
                <Mic className="w-3.5 h-3.5" />
              </button>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
