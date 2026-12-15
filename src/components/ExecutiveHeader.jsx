import React, { useState, useRef, useEffect } from 'react';
import {
  Clock,
  ShieldCheck,
  IndianRupee,
  ArrowLeftRight,
  Layers,
  ChevronDown,
  Check,
  Smartphone,
  Monitor,
} from 'lucide-react';
import { ZyppLogo } from './SvgAssets';
import { AnimatedNumber } from './AnimatedNumber';
import { HUB_MODES } from '../data/mockEngine';

export function ExecutiveHeader({
  kpis,
  hubModeId,
  onChangeHubMode,
  viewMode,
  onChangeViewMode,
  onOpenArchitecture,
}) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const currentMode = HUB_MODES[hubModeId] || HUB_MODES.owned;

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="w-full bg-white/95 backdrop-blur-md border-b border-slate-900/[0.08] px-3.5 lg:px-5 py-2 shrink-0 z-30">
      <div className="max-w-[1640px] mx-auto flex flex-wrap xl:flex-nowrap items-center justify-between gap-2">
        {/* Left Branding + Multi-Operator Hub Switcher */}
        <div className="flex items-center gap-2.5 shrink-0">
          <ZyppLogo className="w-8 h-8 shrink-0 shadow-sm" />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <h1 className="text-[13.5px] font-extrabold tracking-tight text-[#090D16] leading-none whitespace-nowrap">
                Zypp RiderOps AI
              </h1>
              <span
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold tracking-wider uppercase border shadow-sm whitespace-nowrap ${
                  hubModeId === 'franchise'
                    ? 'bg-indigo-950 text-[#00D26A] border-indigo-400/40'
                    : 'bg-[#090D16] text-[#00D26A] border-[#00D26A]/30'
                }`}
              >
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00D26A] opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#00D26A]" />
                </span>
                {currentMode.liveBadge}
              </span>

              {/* Multi-Operator Hub Switcher Dropdown */}
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setDropdownOpen((o) => !o)}
                  aria-haspopup="listbox"
                  aria-expanded={dropdownOpen}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-bold bg-[#F8FAFC] hover:bg-slate-100 text-[#090D16] border border-slate-900/15 shadow-sm transition-colors whitespace-nowrap"
                >
                  <span>{currentMode.shortLabel}</span>
                  <ChevronDown className="w-3 h-3 text-slate-500" />
                </button>

                {dropdownOpen && (
                  <div
                    role="listbox"
                    className="absolute left-0 mt-1.5 w-80 rounded-xl bg-white border border-slate-900/15 shadow-xl p-1.5 z-50 animate-slide-up"
                  >
                    <div className="px-2.5 py-1 text-[9.5px] font-extrabold uppercase tracking-wider text-slate-400">
                      Zypp Hub Network Switcher
                    </div>
                    {Object.values(HUB_MODES).map((mode) => {
                      const active = mode.id === hubModeId;
                      return (
                        <button
                          key={mode.id}
                          type="button"
                          role="option"
                          aria-selected={active}
                          onClick={() => {
                            onChangeHubMode(mode.id);
                            setDropdownOpen(false);
                          }}
                          className={`w-full text-left px-2.5 py-2 rounded-lg text-xs font-semibold flex items-center justify-between gap-2 transition-colors ${
                            active
                              ? 'bg-[#090D16] text-white'
                              : 'text-[#090D16] hover:bg-slate-100'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="truncate font-bold">{mode.label}</div>
                            <div
                              className={`text-[10px] truncate ${
                                active ? 'text-[#00D26A]' : 'text-slate-500'
                              }`}
                            >
                              {mode.id === 'owned'
                                ? 'Standard hub ops, internal mechanic SLA & direct inventory'
                                : 'ZyppX Franchise Operations • Partner TAT & Margin Guard'}
                            </div>
                          </div>
                          {active && <Check className="w-3.5 h-3.5 text-[#00D26A] shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            <p className="text-[10px] text-slate-500 font-medium mt-0.5 whitespace-nowrap">
              Autonomous Rider Support &amp; Hub Triage Engine •{' '}
              <span className="text-slate-700 font-semibold">Built for Zypp Electric Scale</span>
            </p>
          </div>
        </div>

        {/* Center / Dynamic Live KPI Pills */}
        <div className="flex items-center gap-1.5 flex-wrap xl:flex-nowrap">
          <div className="flex items-center gap-1.5 px-2 py-1 rounded-xl bg-[#F8FAFC] border border-slate-900/[0.08] shadow-sm">
            <div className="w-5 h-5 rounded-md bg-[#00D26A]/15 text-[#059669] flex items-center justify-center shrink-0">
              <Clock className="w-3 h-3" />
            </div>
            <div className="leading-tight whitespace-nowrap">
              <div className="text-[8.5px] font-semibold uppercase tracking-wider text-slate-400">
                Downtime Saved
              </div>
              <div className="text-[11px] font-bold text-[#090D16] flex items-center gap-1">
                <AnimatedNumber value={kpis.avgDowntimeSavedMins} suffix="m" />
                <span className="text-[9px] font-bold text-[#059669] bg-[#00D26A]/15 px-1 rounded">
                  +{kpis.efficiencyBoostPct}%
                </span>
              </div>
            </div>
          </div>

          <div className="hidden 2xl:flex items-center gap-1.5 px-2 py-1 rounded-xl bg-[#F8FAFC] border border-slate-900/[0.08] shadow-sm">
            <div className="w-5 h-5 rounded-md bg-sky-500/10 text-sky-600 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-3 h-3" />
            </div>
            <div className="leading-tight whitespace-nowrap">
              <div className="text-[8.5px] font-semibold uppercase tracking-wider text-slate-400">
                Auto-Triage
              </div>
              <div className="text-[11px] font-bold text-[#090D16]">
                <AnimatedNumber value={kpis.autoTriageAccuracy} decimals={1} suffix="%" />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#090D16] text-white border border-slate-800 shadow-sm">
            <div className="w-5 h-5 rounded-md bg-[#00D26A]/20 text-[#00D26A] flex items-center justify-center shrink-0">
              <IndianRupee className="w-3 h-3" />
            </div>
            <div className="leading-tight whitespace-nowrap">
              <div className="text-[8.5px] font-semibold uppercase tracking-wider text-slate-400">
                Earnings Protected
              </div>
              <div className="text-[11px] font-bold text-[#00D26A]">
                <AnimatedNumber value={kpis.dailyEarningsProtected} prefix="₹" />
              </div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-1.5 px-2 py-1 rounded-xl bg-[#F8FAFC] border border-slate-900/[0.08] shadow-sm">
            <div className="w-5 h-5 rounded-md bg-amber-500/15 text-amber-600 flex items-center justify-center shrink-0">
              <ArrowLeftRight className="w-3 h-3" />
            </div>
            <div className="leading-tight whitespace-nowrap">
              <div className="text-[8.5px] font-semibold uppercase tracking-wider text-slate-400">
                Swap Rerouted
              </div>
              <div className="text-[11px] font-bold text-[#090D16]">
                <AnimatedNumber value={kpis.swapReroutesCount} />
              </div>
            </div>
          </div>
        </div>

        {/* Right Controls: View Mode Switcher + Architecture & Tech Stack */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Segmented View Mode Switcher */}
          <div
            className="inline-flex p-0.5 rounded-xl bg-slate-100 border border-slate-900/[0.08]"
            role="group"
            aria-label="Workspace View Mode"
          >
            <button
              type="button"
              onClick={() => onChangeViewMode('split')}
              title="Split-View (Live Demo)"
              className={`inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-[10.5px] font-bold transition-all whitespace-nowrap ${
                viewMode === 'split'
                  ? 'bg-white text-[#090D16] shadow-sm'
                  : 'text-slate-600 hover:text-[#090D16]'
              }`}
            >
              <Smartphone className="w-3 h-3 text-[#059669]" />
              <span>Split-View</span>
            </button>

            <button
              type="button"
              onClick={() => onChangeViewMode('full')}
              title="Full Command Center (Hub Ops Mode)"
              className={`inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-[10.5px] font-bold transition-all whitespace-nowrap ${
                viewMode === 'full'
                  ? 'bg-[#090D16] text-[#00D26A] shadow-sm'
                  : 'text-slate-600 hover:text-[#090D16]'
              }`}
            >
              <Monitor className="w-3 h-3" />
              <span>Full Command Center</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenArchitecture}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[10.5px] font-semibold bg-white hover:bg-slate-50 text-[#090D16] border border-slate-900/[0.12] shadow-sm transition-all hover:border-[#00D26A]/60 active:scale-[0.98] whitespace-nowrap shrink-0"
          >
            <Layers className="w-3.5 h-3.5 text-[#059669]" />
            <span>Architecture &amp; Tech Stack</span>
          </button>
        </div>
      </div>
    </header>
  );
}
