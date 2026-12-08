import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICES, ServiceItem } from '../data/siteData';

/* Resilient image component honoring Zero-Broken-Image Policy */
interface SiteImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export const SiteImage: React.FC<SiteImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel = 'Kestrel Heavy Lift',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center bg-[#141B3A] bg-blueprint-dark text-[#F5F1E8] p-6 overflow-hidden ${className}`}
      >
        <svg viewBox="0 0 180 120" className="w-40 h-28 text-[#F2A541]/70 mb-3" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M20 100 H160" strokeOpacity="0.4" />
          <path d="M45 100 L95 25 L145 42" />
          <path d="M95 25 V75" strokeDasharray="3 3" />
          <rect x="85" y="75" width="20" height="14" stroke="#F5F1E8" />
          <circle cx="95" cy="25" r="3" fill="#F2A541" />
        </svg>
        <span className="font-mono text-xs text-[#F5F1E8]/70 text-center">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
};

/* Hero technical boom & animated cable overlay graphic */
export const HeroTechnicalGraphic: React.FC = () => (
  <svg
    viewBox="0 0 640 520"
    fill="none"
    aria-hidden="true"
    className="w-full h-full pointer-events-none select-none"
  >
    {/* Fine measurement axis lines */}
    <line x1="24" y1="40" x2="24" y2="490" stroke="#F5F1E8" strokeOpacity="0.14" strokeWidth="1" />
    <line x1="24" y1="490" x2="610" y2="490" stroke="#F5F1E8" strokeOpacity="0.14" strokeWidth="1" />

    {/* Measurement ticks along Y axis */}
    {[80, 160, 240, 320, 400].map((y) => (
      <g key={y}>
        <line x1="18" y1={y} x2="30" y2={y} stroke="#F2A541" strokeOpacity="0.45" strokeWidth="1" />
      </g>
    ))}

    {/* Measurement ticks along X axis */}
    {[120, 240, 360, 480, 580].map((x) => (
      <line key={x} x1={x} y1="484" x2={x} y2="496" stroke="#F5F1E8" strokeOpacity="0.25" strokeWidth="1" />
    ))}

    {/* Boom angle arc */}
    <path
      d="M 118 490 A 140 140 0 0 1 205 376"
      stroke="#5B3A8C"
      strokeWidth="1.5"
      strokeDasharray="4 4"
      strokeOpacity="0.9"
    />

    {/* Precision crane boom structural line */}
    <line x1="92" y1="490" x2="468" y2="82" stroke="#F2A541" strokeWidth="1.75" strokeOpacity="0.85" />
    <line x1="104" y1="490" x2="474" y2="88" stroke="#F5F1E8" strokeWidth="0.75" strokeOpacity="0.35" />

    {/* Boom head sheave */}
    <circle cx="468" cy="82" r="7" fill="#141B3A" stroke="#F2A541" strokeWidth="2" />
    <circle cx="468" cy="82" r="2.5" fill="#F2A541" />

    {/* Animated hoisting cable & load hook */}
    <g className="animate-cable-sway">
      <line x1="468" y1="89" x2="468" y2="236" stroke="#F2A541" strokeWidth="1.25" strokeDasharray="5 3" />
      <rect x="458" y="236" width="20" height="16" rx="2" fill="#141B3A" stroke="#F2A541" strokeWidth="1.5" />
      <path d="M468 252 V261 C468 266 474 268 474 263" stroke="#F5F1E8" strokeWidth="1.5" strokeLinecap="round" />
    </g>

    {/* Radius projection guide */}
    <line x1="468" y1="274" x2="468" y2="490" stroke="#5B3A8C" strokeWidth="1" strokeDasharray="3 5" strokeOpacity="0.65" />
    <circle cx="468" cy="490" r="3.5" fill="#5B3A8C" />
  </svg>
);

/* SECTION 2 Interactive Central Crane & 8 Capabilities Composition */
interface CapabilityMapProps {
  onNavigate: (path: string) => void;
}

export const CentralCraneCapabilityMap: React.FC<CapabilityMapProps> = ({ onNavigate }) => {
  const [activeId, setActiveId] = useState<string>(SERVICES[0].id);
  const activeService: ServiceItem = SERVICES.find((s) => s.id === activeId) || SERVICES[0];

  const leftServices = SERVICES.slice(0, 4);
  const rightServices = SERVICES.slice(4, 8);

  return (
    <div className="w-full">
      {/* Desktop / Large Tablet Radial-Editorial Architectural Diagram */}
      <div className="hidden lg:grid lg:grid-cols-12 gap-6 items-center">
        {/* Left 4 capabilities */}
        <div className="col-span-4 space-y-3">
          {leftServices.map((service) => {
            const isActive = service.id === activeId;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => setActiveId(service.id)}
                onMouseEnter={() => setActiveId(service.id)}
                className={`group w-full text-left p-4 transition-all duration-200 border ${
                  isActive
                    ? 'bg-[#141B3A] text-[#F5F1E8] border-[#141B3A] translate-x-1'
                    : 'bg-[#F5F1E8] text-[#141B3A] border-[#DDD5C4] hover:border-[#5B3A8C]'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span
                      className={`font-mono text-xs tabular-nums block mb-1 ${
                        isActive ? 'text-[#F2A541]' : 'text-[#5B3A8C]'
                      }`}
                    >
                      {service.number}
                    </span>
                    <h3 className="font-display font-semibold text-base leading-snug">
                      {service.title}
                    </h3>
                  </div>
                  <span
                    className={`mt-1 w-2 h-2 rotate-45 shrink-0 transition-colors ${
                      isActive ? 'bg-[#F2A541]' : 'bg-[#DDD5C4] group-hover:bg-[#5B3A8C]'
                    }`}
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Central Architectural Crane Illustration with Dynamic Connecting Lines */}
        <div className="col-span-4 relative flex flex-col items-center justify-center py-4">
          <div className="relative w-full aspect-square max-w-[380px] bg-[#141B3A] bg-blueprint-dark border border-[#2A3463] p-6 flex flex-col justify-between overflow-hidden">
            {/* Technical coordinate header */}
            <div className="flex items-center justify-between text-[11px] font-mono text-[#F5F1E8]/60">
              <span>Lift Envelope</span>
              <span className="text-[#F2A541] tabular-nums">{activeService.number} / 08</span>
            </div>

            {/* Central Crane Engineering Illustration */}
            <svg viewBox="0 0 320 260" className="w-full h-auto my-2" fill="none" aria-hidden="true">
              {/* Outer radial sweep rings */}
              <circle cx="160" cy="140" r="108" stroke="#5B3A8C" strokeOpacity="0.45" strokeDasharray="3 5" />
              <circle cx="160" cy="140" r="72" stroke="#F5F1E8" strokeOpacity="0.14" />

              {/* Connecting radial technical lines to left & right nodes */}
              {[42, 102, 162, 222].map((y, idx) => {
                const leftActive = leftServices[idx]?.id === activeId;
                const rightActive = rightServices[idx]?.id === activeId;
                return (
                  <g key={y}>
                    <line
                      x1="0"
                      y1={y}
                      x2="132"
                      y2="136"
                      stroke={leftActive ? '#F2A541' : '#5B3A8C'}
                      strokeWidth={leftActive ? '2' : '1'}
                      strokeOpacity={leftActive ? '1' : '0.35'}
                    />
                    <line
                      x1="320"
                      y1={y}
                      x2="188"
                      y2="136"
                      stroke={rightActive ? '#F2A541' : '#5B3A8C'}
                      strokeWidth={rightActive ? '2' : '1'}
                      strokeOpacity={rightActive ? '1' : '0.35'}
                    />
                  </g>
                );
              })}

              {/* Ground Datum */}
              <line x1="36" y1="228" x2="284" y2="228" stroke="#F5F1E8" strokeOpacity="0.35" strokeWidth="1.5" />

              {/* Outriggers & Carrier Chassis */}
              <path d="M74 228 L92 212 H224 L242 228" stroke="#F5F1E8" strokeWidth="1.5" />
              <rect x="96" y="196" width="124" height="16" fill="#1C254B" stroke="#F5F1E8" strokeWidth="1.5" />
              <circle cx="116" cy="218" r="8" fill="#141B3A" stroke="#F2A541" strokeWidth="1.5" />
              <circle cx="144" cy="218" r="8" fill="#141B3A" stroke="#F2A541" strokeWidth="1.5" />
              <circle cx="196" cy="218" r="8" fill="#141B3A" stroke="#F2A541" strokeWidth="1.5" />

              {/* Slewing House & Counterweight */}
              <rect x="118" y="168" width="54" height="28" fill="#5B3A8C" fillOpacity="0.45" stroke="#F5F1E8" strokeWidth="1.5" />
              <rect x="102" y="174" width="16" height="20" fill="#4A0E0E" stroke="#F2A541" strokeWidth="1.2" />

              {/* Hydraulic Telescopic Boom */}
              <path d="M150 176 L248 44 L258 51 L164 184 Z" fill="#1C254B" stroke="#F2A541" strokeWidth="1.8" />
              <line x1="176" y1="140" x2="188" y2="149" stroke="#F2A541" strokeWidth="1.2" />
              <line x1="204" y1="103" x2="216" y2="112" stroke="#F2A541" strokeWidth="1.2" />

              {/* Luffing Cylinder */}
              <line x1="166" y1="184" x2="195" y2="128" stroke="#F5F1E8" strokeWidth="2.5" strokeOpacity="0.8" />

              {/* Animated Hoist Line & Hook Block */}
              <g className="animate-cable-sway">
                <line x1="254" y1="49" x2="254" y2="144" stroke="#F2A541" strokeWidth="1.5" strokeDasharray="4 3" />
                <rect x="245" y="144" width="18" height="14" fill="#F2A541" />
                <path d="M254 158 V167 C254 171 260 172 260 168" stroke="#F5F1E8" strokeWidth="1.6" strokeLinecap="round" />
              </g>

              {/* Center Slewing Ring Pin */}
              <circle cx="155" cy="180" r="4" fill="#F2A541" />
            </svg>

            {/* Bottom Active Readout inside central hub */}
            <div className="border-t border-[#F5F1E8]/15 pt-3">
              <p className="text-xs text-[#F5F1E8]/80 leading-relaxed line-clamp-3">
                {activeService.shortSummary}
              </p>
              <button
                type="button"
                onClick={() => onNavigate(`/services/${activeService.slug}`)}
                className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[#F2A541] hover:text-[#F5F1E8] transition-colors whitespace-nowrap"
              >
                <span>Explore {activeService.shortTitle}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Right 4 capabilities */}
        <div className="col-span-4 space-y-3">
          {rightServices.map((service) => {
            const isActive = service.id === activeId;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => setActiveId(service.id)}
                onMouseEnter={() => setActiveId(service.id)}
                className={`group w-full text-left p-4 transition-all duration-200 border ${
                  isActive
                    ? 'bg-[#141B3A] text-[#F5F1E8] border-[#141B3A] -translate-x-1'
                    : 'bg-[#F5F1E8] text-[#141B3A] border-[#DDD5C4] hover:border-[#5B3A8C]'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`mt-1 w-2 h-2 rotate-45 shrink-0 transition-colors ${
                      isActive ? 'bg-[#F2A541]' : 'bg-[#DDD5C4] group-hover:bg-[#5B3A8C]'
                    }`}
                    aria-hidden="true"
                  />
                  <div className="flex-1">
                    <span
                      className={`font-mono text-xs tabular-nums block mb-1 ${
                        isActive ? 'text-[#F2A541]' : 'text-[#5B3A8C]'
                      }`}
                    >
                      {service.number}
                    </span>
                    <h3 className="font-display font-semibold text-base leading-snug">
                      {service.title}
                    </h3>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop Detailed Active Bar below the Radial Composition */}
      <div className="hidden lg:flex items-center justify-between gap-8 mt-8 p-6 bg-[#EBE5D8] border border-[#DDD5C4]">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 text-xs font-mono text-[#5B3A8C] mb-1">
            <span>Selected Capability {activeService.number}</span>
            <span aria-hidden="true">·</span>
            <span>Dedicated Service Scope</span>
          </div>
          <h4 className="font-display text-xl font-bold text-[#141B3A] mb-1.5">
            {activeService.title}
          </h4>
          <p className="text-sm text-[#141B3A]/80 leading-relaxed">{activeService.intro}</p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate(`/services/${activeService.slug}`)}
            className="px-5 py-3 bg-[#141B3A] text-[#F5F1E8] text-sm font-semibold hover:bg-[#5B3A8C] transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <span>View Service Details</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Clean Stacked Interactive List */}
      <div className="lg:hidden space-y-3">
        {SERVICES.map((service) => {
          const isOpen = service.id === activeId;
          return (
            <div
              key={service.id}
              className={`border transition-colors ${
                isOpen ? 'bg-[#141B3A] text-[#F5F1E8] border-[#141B3A]' : 'bg-[#F5F1E8] text-[#141B3A] border-[#DDD5C4]'
              }`}
            >
              <button
                type="button"
                onClick={() => setActiveId(service.id)}
                className="w-full flex items-center justify-between gap-4 p-4 text-left min-h-[52px]"
                aria-expanded={isOpen}
              >
                <div className="flex items-baseline gap-3">
                  <span className={`font-mono text-xs tabular-nums ${isOpen ? 'text-[#F2A541]' : 'text-[#5B3A8C]'}`}>
                    {service.number}
                  </span>
                  <span className="font-display font-semibold text-base">{service.title}</span>
                </div>
                <span className={`font-mono text-xs ${isOpen ? 'text-[#F2A541]' : 'text-[#141B3A]/60'}`}>
                  {isOpen ? '−' : '+'}
                </span>
              </button>
              {isOpen && (
                <div className="px-4 pb-5 pt-1 border-t border-[#F5F1E8]/15">
                  <p className="text-sm text-[#F5F1E8]/85 leading-relaxed mb-4">
                    {service.shortSummary}
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/services/${service.slug}`)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#F2A541] text-[#141B3A] text-sm font-semibold whitespace-nowrap"
                  >
                    <span>Explore Service</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* Architectural Equipment Elevation Silhouettes for Section 3 & Equipment Page */
export const EquipmentSilhouette: React.FC<{
  type: 'mobile' | 'tower' | 'crawler' | 'industrial' | 'site-support' | 'specialised';
  className?: string;
}> = ({ type, className = 'w-full h-24' }) => {
  return (
    <svg viewBox="0 0 260 96" fill="none" className={className} aria-hidden="true">
      <line x1="8" y1="86" x2="252" y2="86" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1" />
      {type === 'mobile' && (
        <>
          <rect x="44" y="64" width="108" height="12" stroke="currentColor" strokeWidth="1.5" />
          <rect x="132" y="54" width="22" height="12" stroke="currentColor" strokeWidth="1.5" />
          <path d="M74 62 L202 14 L208 20 L84 64" stroke="#F2A541" strokeWidth="1.8" />
          <line x1="205" y1="18" x2="205" y2="62" stroke="#F2A541" strokeDasharray="3 3" strokeWidth="1.2" />
          <circle cx="62" cy="80" r="5" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="82" cy="80" r="5" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="118" cy="80" r="5" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="138" cy="80" r="5" stroke="currentColor" strokeWidth="1.4" />
        </>
      )}
      {type === 'tower' && (
        <>
          <rect x="114" y="20" width="14" height="66" stroke="currentColor" strokeWidth="1.4" />
          <path d="M114 34 L128 46 M114 52 L128 64 M114 70 L128 82" stroke="currentColor" strokeOpacity="0.5" />
          <path d="M46 26 H232" stroke="#F2A541" strokeWidth="2" />
          <path d="M121 8 L46 26 M121 8 L212 26" stroke="currentColor" strokeWidth="1.2" />
          <rect x="52" y="26" width="20" height="10" fill="#F2A541" fillOpacity="0.4" stroke="#F2A541" />
          <line x1="196" y1="26" x2="196" y2="66" stroke="#F2A541" strokeDasharray="3 3" />
        </>
      )}
      {type === 'crawler' && (
        <>
          <rect x="56" y="72" width="76" height="12" rx="6" stroke="currentColor" strokeWidth="1.6" />
          <rect x="68" y="54" width="48" height="18" stroke="currentColor" strokeWidth="1.5" />
          <path d="M108 58 L210 10 L218 16 L116 64" stroke="#F2A541" strokeWidth="1.6" />
          <path d="M126 52 L134 56 M148 41 L156 45 M172 29 L180 33 M194 18 L202 22" stroke="#F2A541" strokeWidth="1" />
          <line x1="214" y1="14" x2="214" y2="64" stroke="#F2A541" strokeDasharray="3 3" />
        </>
      )}
      {type === 'industrial' && (
        <>
          <rect x="64" y="60" width="66" height="18" stroke="currentColor" strokeWidth="1.5" />
          <path d="M116 62 L182 28 L187 34 L124 66" stroke="#F2A541" strokeWidth="1.8" />
          <line x1="184" y1="32" x2="184" y2="62" stroke="#F2A541" strokeDasharray="3 3" />
          <rect x="168" y="62" width="32" height="18" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="80" cy="81" r="4.5" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="116" cy="81" r="4.5" stroke="currentColor" strokeWidth="1.4" />
        </>
      )}
      {type === 'site-support' && (
        <>
          <rect x="152" y="28" width="68" height="58" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.2" />
          <line x1="152" y1="48" x2="220" y2="48" stroke="currentColor" strokeOpacity="0.3" />
          <line x1="152" y1="68" x2="220" y2="68" stroke="currentColor" strokeOpacity="0.3" />
          <rect x="38" y="68" width="76" height="12" stroke="currentColor" strokeWidth="1.5" />
          <path d="M68 68 L174 14" stroke="#F2A541" strokeWidth="1.8" />
          <line x1="174" y1="14" x2="174" y2="38" stroke="#F2A541" strokeDasharray="3 3" />
        </>
      )}
      {type === 'specialised' && (
        <>
          <line x1="130" y1="10" x2="130" y2="28" stroke="#F2A541" strokeWidth="1.8" />
          <line x1="74" y1="34" x2="186" y2="34" stroke="#F2A541" strokeWidth="2.5" />
          <line x1="130" y1="24" x2="82" y2="34" stroke="currentColor" strokeWidth="1.2" />
          <line x1="130" y1="24" x2="178" y2="34" stroke="currentColor" strokeWidth="1.2" />
          <line x1="84" y1="34" x2="84" y2="54" stroke="#F2A541" strokeDasharray="3 2" />
          <line x1="176" y1="34" x2="176" y2="54" stroke="#F2A541" strokeDasharray="3 2" />
          <rect x="68" y="54" width="124" height="24" stroke="currentColor" strokeWidth="1.6" />
          <line x1="94" y1="54" x2="94" y2="78" stroke="currentColor" strokeOpacity="0.35" />
          <line x1="166" y1="54" x2="166" y2="78" stroke="currentColor" strokeOpacity="0.35" />
        </>
      )}
    </svg>
  );
};

/* Section 8 Technical Lift Planning & Ground-Bearing Schematic */
export const SafetyLiftDiagram: React.FC = () => (
  <div className="bg-[#141B3A] bg-blueprint-dark border border-[#2A3463] p-6 sm:p-8 text-[#F5F1E8]">
    <div className="flex items-center justify-between border-b border-[#F5F1E8]/15 pb-3 mb-5">
      <span className="font-mono text-xs text-[#F2A541]">Operational Lift Geometry Schematic</span>
      <span className="font-mono text-xs text-[#F5F1E8]/60">Planning Reference</span>
    </div>
    <svg viewBox="0 0 520 300" fill="none" className="w-full h-auto" aria-label="Technical lifting radius, clearance, and ground-bearing planning schematic">
      {/* Ground line & exclusion zone */}
      <line x1="20" y1="252" x2="500" y2="252" stroke="#F5F1E8" strokeWidth="1.5" strokeOpacity="0.45" />
      <rect x="290" y="252" width="175" height="12" fill="#4A0E0E" fillOpacity="0.85" />
      <text x="304" y="278" fill="#F5F1E8" fillOpacity="0.7" fontSize="10" fontFamily="IBM Plex Mono, monospace">
        Controlled Exclusion Perimeter
      </text>

      {/* Outrigger bearing pads */}
      <rect x="68" y="246" width="32" height="6" fill="#F2A541" />
      <rect x="168" y="246" width="32" height="6" fill="#F2A541" />
      <text x="64" y="278" fill="#F2A541" fontSize="10" fontFamily="IBM Plex Mono, monospace">
        Assessed Outrigger Bearing Pads
      </text>

      {/* Crane body */}
      <rect x="86" y="218" width="96" height="24" fill="#1C254B" stroke="#F5F1E8" strokeWidth="1.4" />
      <rect x="100" y="192" width="46" height="26" fill="#5B3A8C" fillOpacity="0.55" stroke="#F5F1E8" strokeWidth="1.4" />

      {/* Telescopic boom */}
      <path d="M132 198 L368 48 L377 56 L142 208 Z" fill="#1C254B" stroke="#F2A541" strokeWidth="1.8" />

      {/* Working radius dimension line */}
      <line x1="124" y1="168" x2="372" y2="168" stroke="#5B3A8C" strokeWidth="1.5" strokeDasharray="4 4" />
      <line x1="124" y1="160" x2="124" y2="176" stroke="#5B3A8C" strokeWidth="1.5" />
      <line x1="372" y1="160" x2="372" y2="176" stroke="#5B3A8C" strokeWidth="1.5" />
      <text x="198" y="160" fill="#F5F1E8" fontSize="10" fontFamily="IBM Plex Mono, monospace">
        Working Radius Envelope
      </text>

      {/* Overhead clearance marker */}
      <line x1="372" y1="22" x2="478" y2="22" stroke="#F2A541" strokeOpacity="0.6" strokeDasharray="2 4" />
      <text x="380" y="16" fill="#F2A541" fontSize="10" fontFamily="IBM Plex Mono, monospace">
        Overhead Clearance
      </text>

      {/* Hoist line & Suspended Load */}
      <line x1="372" y1="54" x2="372" y2="122" stroke="#F2A541" strokeWidth="1.6" strokeDasharray="5 3" />
      <path d="M372 122 L344 146 M372 122 L400 146" stroke="#F5F1E8" strokeWidth="1.4" />
      <rect x="336" y="146" width="72" height="32" fill="#1C254B" stroke="#F2A541" strokeWidth="1.6" />
      <text x="348" y="166" fill="#F5F1E8" fontSize="10" fontFamily="IBM Plex Mono, monospace">
        LOAD UNIT
      </text>

      {/* Landing foundation */}
      <rect x="330" y="224" width="84" height="28" fill="#1C254B" stroke="#F5F1E8" strokeOpacity="0.45" strokeDasharray="3 3" />
      <text x="338" y="242" fill="#F5F1E8" fillOpacity="0.7" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
        Target Pad
      </text>
    </svg>
    <div className="grid grid-cols-3 gap-4 mt-5 pt-4 border-t border-[#F5F1E8]/15 text-xs">
      <div>
        <span className="font-mono text-[#F2A541] block">01. Load & Radius</span>
        <span className="text-[#F5F1E8]/75">Confirmed before dispatch</span>
      </div>
      <div>
        <span className="font-mono text-[#F2A541] block">02. Ground & Clearances</span>
        <span className="text-[#F5F1E8]/75">Verified on site prior to lift</span>
      </div>
      <div>
        <span className="font-mono text-[#F2A541] block">03. Crew Briefing</span>
        <span className="text-[#F5F1E8]/75">Aligned signaller protocol</span>
      </div>
    </div>
  </div>
);
