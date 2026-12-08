import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowDown,
  Plus,
  Minus,
  ChevronLeft,
  ChevronRight,
  Crosshair,
  X,
  Phone,
} from 'lucide-react';
import {
  SITE_IMAGES,
  COMPANY_INFO,
  EQUIPMENT_CATEGORIES,
  INDUSTRIES,
  PROCESS_STEPS,
  VALUE_PROPOSITIONS,
  PROJECT_APPLICATIONS,
  SAFETY_PILLARS,
  CLIENT_TRUST_SLIDES,
  HOMEPAGE_FAQS,
  ProjectApplication,
} from '../data/siteData';
import {
  SiteImage,
  HeroTechnicalGraphic,
  CentralCraneCapabilityMap,
  EquipmentSilhouette,
  SafetyLiftDiagram,
} from './TechnicalGraphics';

interface HomePageProps {
  onNavigate: (path: string, preselectService?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  // Section 3: Active equipment category & hotspot
  const [selectedEquipmentIdx, setSelectedEquipmentIdx] = useState(0);
  const activeEquipment = EQUIPMENT_CATEGORIES[selectedEquipmentIdx];
  const [activeHotspotId, setActiveHotspotId] = useState<string>(
    EQUIPMENT_CATEGORIES[0].hotspots[0].id
  );

  // Section 7: Project detail modal
  const [selectedProject, setSelectedProject] = useState<ProjectApplication | null>(null);

  // Section 9: Client trust & reference slider
  const [trustSlideIdx, setTrustSlideIdx] = useState(0);

  // Section 10: FAQ accordion
  const [openFaqId, setOpenFaqId] = useState<string>(HOMEPAGE_FAQS[0].id);

  const handleSelectEquipment = (index: number) => {
    setSelectedEquipmentIdx(index);
    setActiveHotspotId(EQUIPMENT_CATEGORIES[index].hotspots[0]?.id || '');
  };

  const activeHotspot =
    activeEquipment.hotspots.find((h) => h.id === activeHotspotId) ||
    activeEquipment.hotspots[0];

  const activeTrustSlide = CLIENT_TRUST_SLIDES[trustSlideIdx];

  return (
    <div className="overflow-x-clip">
      {/* ===================================================================== */}
      {/* SECTION 1 — CINEMATIC INDUSTRIAL HERO EXPERIENCE                      */}
      {/* ===================================================================== */}
      <section className="relative bg-[#141B3A] bg-blueprint-dark text-[#F5F1E8] overflow-hidden">
        {/* Subtle violet depth wash at top-right */}
        <div
          className="pointer-events-none absolute -top-40 right-0 w-[620px] h-[620px] rounded-full bg-[#5B3A8C]/20 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-stretch">
            {/* Left Asymmetrical Editorial Column */}
            <div className="lg:col-span-6 flex flex-col justify-between py-2 lg:pr-6 z-10">
              <div>
                <p className="font-mono text-xs text-[#F2A541] mb-5 tracking-wide">
                  {COMPANY_INFO.regionNote} · Crane Hire &amp; Heavy Lifting
                </p>

                <h1 className="font-display font-extrabold tracking-tight leading-[1.04] text-[clamp(2.4rem,4.6vw,4.35rem)] text-[#F5F1E8] max-w-xl">
                  POWERING PROJECTS WITH{' '}
                  <span className="text-[#F2A541]">PRECISION LIFTING.</span>
                </h1>

                <p className="mt-6 text-base sm:text-lg text-[#F5F1E8]/80 leading-relaxed max-w-lg">
                  Reliable Crane Rental and Heavy Lifting Solutions for Construction, Industrial and Infrastructure Projects.
                </p>

                {/* Primary & Secondary CTAs */}
                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('/request-a-quote')}
                    className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#F2A541] text-[#141B3A] font-display font-bold text-sm hover:bg-[#E0912B] transition-colors whitespace-nowrap min-h-[48px]"
                  >
                    <span>Request a Crane Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/services')}
                    className="inline-flex items-center gap-2.5 px-6 py-4 border border-[#F5F1E8]/30 text-[#F5F1E8] font-display font-semibold text-sm hover:border-[#F2A541] hover:text-[#F2A541] transition-colors whitespace-nowrap min-h-[48px]"
                  >
                    <span>Explore Our Services</span>
                  </button>
                </div>
              </div>

              {/* Scroll Indicator & Direct Phone */}
              <div className="mt-12 pt-6 border-t border-[#F5F1E8]/15 flex flex-wrap items-center justify-between gap-4">
                <a
                  href="#capabilities"
                  className="inline-flex items-center gap-2.5 text-xs font-mono text-[#F5F1E8]/70 hover:text-[#F2A541] transition-colors"
                >
                  <ArrowDown className="w-3.5 h-3.5 text-[#F2A541]" />
                  <span>Scroll to explore capabilities</span>
                </a>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-xs font-mono text-[#F5F1E8]/80 hover:text-[#F2A541] transition-colors tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-[#F2A541]" />
                  <span>{COMPANY_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Right Asymmetric Visual Stage with Crane Photo + Technical Overlay */}
            <div className="lg:col-span-6 relative min-h-[360px] sm:min-h-[460px] lg:min-h-[540px]">
              {/* Primary Crane Image */}
              <div className="relative w-full h-full overflow-hidden border border-[#F5F1E8]/15 bg-[#0E132B]">
                <SiteImage
                  src={SITE_IMAGES.heroMobile}
                  alt="All-terrain mobile crane with extended telescopic boom operating at a steel and concrete commercial construction site at twilight"
                  className="w-full h-full object-cover"
                  fallbackLabel="Mobile Crane Operations"
                />
                {/* Measured gradient scrim for edge contrast */}
                <div
                  className="absolute inset-0 bg-gradient-to-tr from-[#141B3A]/80 via-[#141B3A]/20 to-transparent"
                  aria-hidden="true"
                />

                {/* Animated Boom & Lifting Cable Technical Overlay */}
                <div className="absolute inset-0 opacity-75">
                  <HeroTechnicalGraphic />
                </div>

                {/* Floating Project Information Labels (Clean Architectural Callouts, No Pills) */}
                <div className="hidden sm:block absolute top-5 left-5 bg-[#141B3A]/90 backdrop-blur-sm border border-[#F5F1E8]/20 px-4 py-3">
                  <span className="font-mono text-[11px] text-[#F2A541] block">
                    Operational Focus
                  </span>
                  <span className="text-xs text-[#F5F1E8] font-medium">
                    Mobile Crane &amp; Structural Steel Support
                  </span>
                </div>

                <div className="absolute bottom-5 right-5 bg-[#141B3A]/92 backdrop-blur-sm border border-[#F5F1E8]/20 px-4 py-3 max-w-[260px]">
                  <span className="font-mono text-[11px] text-[#F2A541] block mb-0.5">
                    Project Coordination
                  </span>
                  <span className="text-xs text-[#F5F1E8]/90 leading-snug block">
                    Equipment matched to load weight, working radius, and site clearance.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Compact Full-Width 4-Column Service Information Strip Below Hero */}
        <div className="border-t border-[#F5F1E8]/12 bg-[#0E132B]">
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#F5F1E8]/12">
              {[
                {
                  index: '01',
                  title: 'Crane Rental Solutions',
                  detail: 'Mobile & site-matched hire',
                  path: '/crane-rental-services',
                },
                {
                  index: '02',
                  title: 'Heavy Equipment Handling',
                  detail: 'Loading, unloading & relocation',
                  path: '/services/loading-and-unloading-equipment',
                },
                {
                  index: '03',
                  title: 'Industrial Lifting',
                  detail: 'Factory & machinery positioning',
                  path: '/services/industrial-machinery-moving',
                },
                {
                  index: '04',
                  title: 'Construction Support',
                  detail: 'Steelwork, precast & civil lifts',
                  path: '/services/heavy-construction-material-lifting',
                },
              ].map((item) => (
                <button
                  key={item.index}
                  type="button"
                  onClick={() => onNavigate(item.path)}
                  className="group text-left py-5 sm:px-6 first:sm:pl-0 last:sm:pr-0 flex items-center justify-between gap-4 hover:bg-[#141B3A]/60 transition-colors"
                >
                  <div>
                    <span className="font-mono text-[11px] text-[#F2A541] tabular-nums block mb-1">
                      {item.index}
                    </span>
                    <span className="font-display font-semibold text-sm text-[#F5F1E8] block group-hover:text-[#F2A541] transition-colors">
                      {item.title}
                    </span>
                    <span className="text-xs text-[#F5F1E8]/60">{item.detail}</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#F5F1E8]/40 group-hover:text-[#F2A541] group-hover:translate-x-0.5 transition-all shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 2 — INDUSTRIAL CAPABILITIES: WHAT WE LIFT                     */}
      {/* ===================================================================== */}
      <section id="capabilities" className="py-20 lg:py-28 bg-[#F5F1E8] bg-blueprint-light">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs text-[#5B3A8C] mb-3">
                Industrial Capabilities · Eight Core Lifting Services
              </p>
              <h2 className="font-display font-extrabold text-[clamp(1.9rem,3.4vw,3.1rem)] leading-[1.08] tracking-tight text-[#141B3A]">
                THE RIGHT LIFTING SUPPORT FOR{' '}
                <span className="text-[#5B3A8C]">EVERY CHALLENGE.</span>
              </h2>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <p className="text-sm sm:text-base text-[#141B3A]/75 leading-relaxed lg:ml-auto max-w-md">
                Select any lifting discipline around our crane diagram to inspect operational scope and open its dedicated service page.
              </p>
            </div>
          </div>

          <CentralCraneCapabilityMap onNavigate={(path) => onNavigate(path)} />
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 3 — OUR EQUIPMENT AND LIFTING SOLUTIONS                       */}
      {/* ===================================================================== */}
      <section className="py-20 lg:py-28 bg-[#141B3A] text-[#F5F1E8]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-[#F2A541] mb-3">
                Equipment &amp; Lifting Solutions · Interactive Inspection
              </p>
              <h2 className="font-display font-extrabold text-[clamp(1.9rem,3.4vw,3.1rem)] leading-[1.08] tracking-tight">
                ENGINEERED FOR{' '}
                <span className="text-[#F2A541]">DEMANDING LIFTING OPERATIONS.</span>
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/equipment-and-crane-solutions')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#F2A541] hover:text-[#F5F1E8] transition-colors whitespace-nowrap self-start lg:self-auto"
            >
              <span>View All Equipment Categories</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Interactive Segmented Category Selector */}
          <div
            role="tablist"
            aria-label="Equipment categories"
            className="flex flex-wrap gap-2 pb-8 border-b border-[#F5F1E8]/15"
          >
            {EQUIPMENT_CATEGORIES.map((cat, idx) => {
              const selected = idx === selectedEquipmentIdx;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => handleSelectEquipment(idx)}
                  className={`px-4 py-2.5 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap min-h-[42px] ${
                    selected
                      ? 'bg-[#F2A541] text-[#141B3A] font-bold'
                      : 'bg-[#1C254B] text-[#F5F1E8]/80 hover:text-[#F5F1E8] border border-[#F5F1E8]/10'
                  }`}
                >
                  <span className="font-mono mr-2 opacity-75">{cat.code}</span>
                  {cat.name}
                </button>
              );
            })}
          </div>

          {/* Asymmetric Equipment Composition with Interactive Hotspots */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Large Photographic Panel with Clickable Technical Hotspots */}
            <div className="lg:col-span-7 relative bg-[#0E132B] border border-[#F5F1E8]/15 overflow-hidden min-h-[360px] sm:min-h-[440px]">
              <SiteImage
                src={activeEquipment.image}
                alt={activeEquipment.imageAlt}
                className="w-full h-full object-cover"
                fallbackLabel={activeEquipment.name}
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#141B3A]/90 via-[#141B3A]/20 to-transparent"
                aria-hidden="true"
              />

              {/* Interactive Hotspots */}
              {activeEquipment.hotspots.map((hotspot) => {
                const isSelected = activeHotspot?.id === hotspot.id;
                return (
                  <button
                    key={hotspot.id}
                    type="button"
                    style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
                    onClick={() => setActiveHotspotId(hotspot.id)}
                    aria-label={`Inspect ${hotspot.label}`}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center transition-transform duration-200 ${
                      isSelected
                        ? 'bg-[#F2A541] text-[#141B3A] scale-110'
                        : 'bg-[#141B3A]/85 text-[#F2A541] border border-[#F2A541] hover:scale-105'
                    }`}
                  >
                    <Crosshair className="w-4 h-4" />
                  </button>
                );
              })}

              {/* Hotspot Technical Readout Overlay */}
              {activeHotspot && (
                <div className="absolute bottom-5 left-5 right-5 sm:right-auto sm:max-w-md bg-[#141B3A]/95 backdrop-blur-sm border border-[#F2A541]/50 p-4">
                  <div className="flex items-center justify-between gap-3 mb-1">
                    <span className="font-mono text-[11px] text-[#F2A541]">
                      Inspection Point · {activeEquipment.code}
                    </span>
                    <span className="font-mono text-[11px] text-[#F5F1E8]/50">
                      Click markers to inspect
                    </span>
                  </div>
                  <p className="font-display font-bold text-sm text-[#F5F1E8]">
                    {activeHotspot.label}
                  </p>
                  <p className="text-xs text-[#F5F1E8]/80 mt-1 leading-relaxed">
                    {activeHotspot.detail}
                  </p>
                </div>
              )}
            </div>

            {/* Right Technical Specification & Silhouette Column */}
            <div className="lg:col-span-5 flex flex-col justify-between bg-[#1C254B] border border-[#F5F1E8]/12 p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between border-b border-[#F5F1E8]/12 pb-4 mb-5">
                  <span className="font-mono text-xs text-[#F2A541]">{activeEquipment.code}</span>
                  <span className="font-mono text-[11px] text-[#F5F1E8]/60">
                    Illustrative Fleet Profile
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-[#F5F1E8]">
                  {activeEquipment.name}
                </h3>
                <p className="mt-2 text-sm text-[#F5F1E8]/80 leading-relaxed">
                  {activeEquipment.description}
                </p>

                {/* Technical Elevation Outline Graphic */}
                <div className="my-6 py-4 px-3 bg-[#141B3A] border border-[#F5F1E8]/10 text-[#F5F1E8]">
                  <EquipmentSilhouette type={activeEquipment.silhouetteType} className="w-full h-24" />
                </div>

                {/* Planning Factors Table */}
                <dl className="space-y-3 border-t border-[#F5F1E8]/12 pt-5">
                  {activeEquipment.planningFactors.map((factor) => (
                    <div key={factor.label} className="flex flex-col sm:flex-row sm:justify-between gap-1 text-xs">
                      <dt className="font-mono text-[#F5F1E8]/60">{factor.label}</dt>
                      <dd className="text-[#F5F1E8] font-medium sm:text-right">{factor.value}</dd>
                    </div>
                  ))}
                </dl>

                {/* Illustrative Transparency Disclaimer */}
                <p className="mt-5 text-[11px] font-mono text-[#F2A541]/90 leading-relaxed border-t border-[#F5F1E8]/10 pt-4">
                  {activeEquipment.illustrativeNote}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/request-a-quote', activeEquipment.name)}
                  className="flex-1 py-3 px-5 bg-[#F2A541] text-[#141B3A] text-sm font-bold hover:bg-[#E0912B] transition-colors text-center whitespace-nowrap"
                >
                  Enquire About This Category
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 4 — INDUSTRIES WE SUPPORT (Editorial Asymmetric Composition)  */}
      {/* ===================================================================== */}
      <section className="py-20 lg:py-28 bg-[#F5F1E8]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs text-[#5B3A8C] mb-3">
                Sector Experience · Commercial &amp; Civil Scope
              </p>
              <h2 className="font-display font-extrabold text-[clamp(1.9rem,3.4vw,3.1rem)] leading-[1.08] tracking-tight text-[#141B3A]">
                LIFTING SOLUTIONS ACROSS{' '}
                <span className="text-[#5B3A8C]">MULTIPLE INDUSTRIES.</span>
              </h2>
            </div>
            <div className="lg:col-span-5 lg:flex lg:justify-end">
              <button
                type="button"
                onClick={() => onNavigate('/industries-we-serve')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#141B3A] hover:text-[#5B3A8C] border-b border-[#141B3A] pb-1 transition-colors whitespace-nowrap"
              >
                <span>Explore All Six Sectors</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Varied-Proportion Editorial Grid (No Identical Card Clones) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Industry 01 — Wide Lead Editorial Band */}
            <article className="lg:col-span-8 group border border-[#DDD5C4] bg-[#EBE5D8] grid grid-cols-1 md:grid-cols-12 overflow-hidden">
              <div className="md:col-span-7 relative min-h-[260px] overflow-hidden">
                <SiteImage
                  src={INDUSTRIES[0].image}
                  alt={INDUSTRIES[0].imageAlt}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  fallbackLabel={INDUSTRIES[0].title}
                />
              </div>
              <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-xs text-[#5B3A8C] tabular-nums">
                    {INDUSTRIES[0].number} · Sector
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#141B3A]">
                    {INDUSTRIES[0].title}
                  </h3>
                  <p className="mt-3 text-sm text-[#141B3A]/80 leading-relaxed">
                    {INDUSTRIES[0].summary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(`/services/${INDUSTRIES[0].relatedServiceSlug}`)}
                  className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-[#141B3A] hover:text-[#5B3A8C] transition-colors"
                >
                  <span>{INDUSTRIES[0].relatedServiceLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>

            {/* Industry 05 — Tall Portrait Editorial Frame */}
            <article className="lg:col-span-4 lg:row-span-2 group relative overflow-hidden bg-[#141B3A] text-[#F5F1E8] flex flex-col justify-end min-h-[420px]">
              <SiteImage
                src={INDUSTRIES[4].image}
                alt={INDUSTRIES[4].imageAlt}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                fallbackLabel={INDUSTRIES[4].title}
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#141B3A] via-[#141B3A]/55 to-transparent"
                aria-hidden="true"
              />
              <div className="relative p-7">
                <span className="font-mono text-xs text-[#F2A541] tabular-nums">
                  {INDUSTRIES[4].number} · Sector
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold">{INDUSTRIES[4].title}</h3>
                <p className="mt-3 text-sm text-[#F5F1E8]/85 leading-relaxed">
                  {INDUSTRIES[4].summary}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate(`/services/${INDUSTRIES[4].relatedServiceSlug}`)}
                  className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#F2A541] hover:text-[#F5F1E8] transition-colors"
                >
                  <span>{INDUSTRIES[4].relatedServiceLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>

            {/* Industries 02 & 03 — Asymmetric Twin Split */}
            <article className="lg:col-span-4 group border border-[#DDD5C4] bg-[#F5F1E8] flex flex-col">
              <div className="aspect-[16/10] overflow-hidden">
                <SiteImage
                  src={INDUSTRIES[1].image}
                  alt={INDUSTRIES[1].imageAlt}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  fallbackLabel={INDUSTRIES[1].title}
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-xs text-[#5B3A8C] tabular-nums">
                    {INDUSTRIES[1].number} · Sector
                  </span>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-[#141B3A]">
                    {INDUSTRIES[1].title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#141B3A]/75 leading-relaxed">
                    {INDUSTRIES[1].summary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(`/services/${INDUSTRIES[1].relatedServiceSlug}`)}
                  className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#141B3A] hover:text-[#5B3A8C]"
                >
                  <span>{INDUSTRIES[1].relatedServiceLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>

            <article className="lg:col-span-4 group border border-[#DDD5C4] bg-[#F5F1E8] flex flex-col">
              <div className="aspect-[16/10] overflow-hidden">
                <SiteImage
                  src={INDUSTRIES[2].image}
                  alt={INDUSTRIES[2].imageAlt}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  fallbackLabel={INDUSTRIES[2].title}
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-xs text-[#5B3A8C] tabular-nums">
                    {INDUSTRIES[2].number} · Sector
                  </span>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-[#141B3A]">
                    {INDUSTRIES[2].title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#141B3A]/75 leading-relaxed">
                    {INDUSTRIES[2].summary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(`/services/${INDUSTRIES[2].relatedServiceSlug}`)}
                  className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#141B3A] hover:text-[#5B3A8C]"
                >
                  <span>{INDUSTRIES[2].relatedServiceLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>

            {/* Industries 04 & 06 — Editorial Horizontal Ledger Strips */}
            <div className="lg:col-span-12 grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
              {[INDUSTRIES[3], INDUSTRIES[5]].map((ind) => (
                <article
                  key={ind.id}
                  className="p-7 bg-[#EBE5D8] border border-[#DDD5C4] flex flex-col sm:flex-row sm:items-center justify-between gap-6"
                >
                  <div className="max-w-lg">
                    <span className="font-mono text-xs text-[#5B3A8C] tabular-nums">
                      {ind.number} · Sector
                    </span>
                    <h3 className="mt-1.5 font-display text-xl font-bold text-[#141B3A]">
                      {ind.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#141B3A]/80 leading-relaxed">{ind.summary}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/services/${ind.relatedServiceSlug}`)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#141B3A] text-[#F5F1E8] text-xs font-semibold hover:bg-[#5B3A8C] transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
                  >
                    <span>Related Service</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 5 — HOW OUR CRANE RENTAL PROCESS WORKS                        */}
      {/* ===================================================================== */}
      <section className="py-20 lg:py-28 bg-[#EBE5D8] border-y border-[#DDD5C4]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-[#5B3A8C] mb-3">
                Five-Stage Operational Workflow
              </p>
              <h2 className="font-display font-extrabold text-[clamp(1.9rem,3.4vw,3.1rem)] leading-[1.08] tracking-tight text-[#141B3A]">
                FROM PROJECT REQUIREMENT TO{' '}
                <span className="text-[#5B3A8C]">LIFTING SUPPORT.</span>
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/request-a-quote')}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#F2A541] text-[#141B3A] font-display font-bold text-sm hover:bg-[#E0912B] transition-colors whitespace-nowrap self-start lg:self-auto"
            >
              <span>Discuss Your Lifting Requirements</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Horizontal Technical Timeline on Desktop / Vertical on Mobile */}
          <div className="relative">
            {/* Connecting horizontal cable line on desktop */}
            <div
              className="hidden lg:block absolute top-6 left-6 right-6 h-[2px] bg-gradient-to-r from-[#5B3A8C] via-[#F2A541] to-[#141B3A]"
              aria-hidden="true"
            />
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
              {PROCESS_STEPS.map((step) => (
                <div key={step.number} className="relative flex flex-col">
                  {/* Numbered Technical Node */}
                  <div className="flex items-center gap-3 mb-5">
                    <div className="relative z-10 w-12 h-12 bg-[#141B3A] text-[#F2A541] font-mono text-sm font-medium flex items-center justify-center border border-[#5B3A8C] tabular-nums shrink-0">
                      {step.number}
                    </div>
                    <div className="lg:hidden flex-1 h-[1px] bg-[#141B3A]/20" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#141B3A] leading-snug">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#141B3A]/80 leading-relaxed flex-1">
                    {step.description}
                  </p>
                  <p className="mt-4 pt-3 border-t border-[#141B3A]/15 font-mono text-[11px] text-[#5B3A8C] leading-relaxed">
                    {step.clarification}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-10 text-xs text-[#141B3A]/65 max-w-3xl">
            Scope note: Site inspections, formal engineering lift plans, ground-bearing assessments, and road or statutory approvals are not automatically included and are confirmed separately where required by your project.
          </p>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 6 — WHY CHOOSE OUR CRANE RENTAL SERVICES?                     */}
      {/* ===================================================================== */}
      <section className="py-20 lg:py-28 bg-[#141B3A] text-[#F5F1E8] relative overflow-hidden">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Dominant Anchor Column with Deep Maroon Architectural Block */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-8">
              <div>
                <p className="font-mono text-xs text-[#F2A541] mb-3">
                  Operational Discipline
                </p>
                <h2 className="font-display font-extrabold text-[clamp(2rem,3.6vw,3.35rem)] leading-[1.06] tracking-tight">
                  A PROFESSIONAL APPROACH TO{' '}
                  <span className="text-[#F2A541]">EVERY LIFT.</span>
                </h2>
                <p className="mt-5 text-base text-[#F5F1E8]/75 leading-relaxed">
                  Contractors and industrial plant managers rely on crane partners who communicate plainly, plan realistically, and treat site safety as non-negotiable.
                </p>
              </div>

              {/* Deep Maroon Contrast Accent Frame */}
              <div className="bg-[#4A0E0E] bg-blueprint-maroon p-7 border border-[#F5F1E8]/15">
                <p className="font-mono text-xs text-[#F2A541] mb-2">Commercial Clarity</p>
                <p className="font-display text-lg font-semibold text-[#F5F1E8] leading-snug">
                  No inflated claims. Every equipment proposal is grounded in your real load weights, reach envelope, and site access conditions.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('/about-us')}
                  className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#F2A541] hover:text-[#F5F1E8] transition-colors"
                >
                  <span>About Kestrel Heavy Lift</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Right Asymmetric Numbered Proposition Matrix */}
            <div className="lg:col-span-7 divide-y divide-[#F5F1E8]/15 border-y border-[#F5F1E8]/15">
              {VALUE_PROPOSITIONS.map((item) => (
                <div
                  key={item.number}
                  className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline"
                >
                  <div className="sm:col-span-2">
                    <span className="font-display text-3xl font-extrabold text-[#F2A541] tabular-nums">
                      {item.number}
                    </span>
                  </div>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-xl font-bold text-[#F5F1E8]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#F5F1E8]/75 leading-relaxed max-w-xl">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 7 — FEATURED PROJECTS AND APPLICATIONS                        */}
      {/* ===================================================================== */}
      <section className="py-20 lg:py-28 bg-[#F5F1E8]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-[#5B3A8C] mb-3">
                Featured Applications · Representative Lifting Scenarios
              </p>
              <h2 className="font-display font-extrabold text-[clamp(1.9rem,3.4vw,3.1rem)] leading-[1.08] tracking-tight text-[#141B3A]">
                LIFTING SOLUTIONS{' '}
                <span className="text-[#5B3A8C]">IN ACTION.</span>
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/projects')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#141B3A] hover:text-[#5B3A8C] border-b border-[#141B3A] pb-1 transition-colors whitespace-nowrap self-start lg:self-auto"
            >
              <span>Open Full Project Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Editorial Mixed-Proportion Gallery */}
          <div className="space-y-8">
            {/* Full-Width Lead Application Frame */}
            <article className="group relative overflow-hidden bg-[#141B3A] text-[#F5F1E8] min-h-[420px] sm:min-h-[480px] flex items-end">
              <SiteImage
                src={PROJECT_APPLICATIONS[0].image}
                alt={PROJECT_APPLICATIONS[0].imageAlt}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                fallbackLabel={PROJECT_APPLICATIONS[0].title}
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#141B3A] via-[#141B3A]/45 to-transparent"
                aria-hidden="true"
              />
              <div className="relative w-full p-7 sm:p-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                <div className="max-w-2xl">
                  <p className="font-mono text-xs text-[#F2A541] mb-2">
                    {PROJECT_APPLICATIONS[0].category} · {PROJECT_APPLICATIONS[0].applicationLabel}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold">
                    {PROJECT_APPLICATIONS[0].title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-[#F5F1E8]/85 leading-relaxed">
                    {PROJECT_APPLICATIONS[0].summary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(PROJECT_APPLICATIONS[0])}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#F2A541] text-[#141B3A] text-sm font-bold hover:bg-[#E0912B] transition-colors whitespace-nowrap shrink-0 self-start lg:self-end"
                >
                  <span>Inspect Application</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>

            {/* Supporting Asymmetric 3-Frame Row */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              {PROJECT_APPLICATIONS.slice(1, 4).map((project, idx) => (
                <article
                  key={project.id}
                  className={`${
                    idx === 0 ? 'md:col-span-5' : idx === 1 ? 'md:col-span-4' : 'md:col-span-3'
                  } group border border-[#DDD5C4] bg-[#EBE5D8] flex flex-col overflow-hidden`}
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#141B3A]">
                    <SiteImage
                      src={project.image}
                      alt={project.imageAlt}
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                      fallbackLabel={project.title}
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="font-mono text-[11px] text-[#5B3A8C] mb-1.5">
                        {project.category}
                      </p>
                      <h3 className="font-display text-lg font-bold text-[#141B3A] leading-snug">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-[#141B3A]/75 leading-relaxed">
                        {project.summary}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#141B3A] hover:text-[#5B3A8C]"
                    >
                      <span>View Scope Breakdown</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 8 — SAFETY AND OPERATIONAL RESPONSIBILITY                     */}
      {/* ===================================================================== */}
      <section className="py-20 lg:py-28 bg-[#EBE5D8] border-t border-[#DDD5C4]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Technical Schematic + CTA */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="font-mono text-xs text-[#5B3A8C] mb-3">
                  Operational Responsibility &amp; Planning
                </p>
                <h2 className="font-display font-extrabold text-[clamp(1.9rem,3.3vw,3rem)] leading-[1.08] tracking-tight text-[#141B3A]">
                  PRECISION, PLANNING AND{' '}
                  <span className="text-[#5B3A8C]">RESPONSIBLE LIFTING.</span>
                </h2>
              </div>

              <SafetyLiftDiagram />

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/safety-and-operational-practices')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#141B3A] hover:text-[#5B3A8C] border-b border-[#141B3A] pb-1 transition-colors"
                >
                  <span>Read Our Full Safety &amp; Operational Practices</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Structured Operational Responsibility Blocks */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {SAFETY_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="p-6 bg-[#F5F1E8] border border-[#DDD5C4] flex flex-col justify-between"
                >
                  <div>
                    <span className="font-mono text-xs text-[#5B3A8C] tabular-nums">
                      {pillar.number}
                    </span>
                    <h3 className="mt-2 font-display text-lg font-bold text-[#141B3A]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#141B3A]/75 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 9 — CUSTOMER TESTIMONIALS & VERIFIED REFERENCES               */}
      {/* ===================================================================== */}
      <section className="py-20 lg:py-24 bg-[#F5F1E8] border-t border-[#DDD5C4]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs text-[#5B3A8C] mb-3">
                Client Feedback &amp; Commercial References
              </p>
              <h2 className="font-display font-extrabold text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.1] tracking-tight text-[#141B3A]">
                TRUST BUILT THROUGH{' '}
                <span className="text-[#5B3A8C]">PROFESSIONAL SERVICE.</span>
              </h2>
              <div className="mt-8 flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Previous reference statement"
                  onClick={() =>
                    setTrustSlideIdx((prev) =>
                      prev === 0 ? CLIENT_TRUST_SLIDES.length - 1 : prev - 1
                    )
                  }
                  className="w-11 h-11 border border-[#141B3A]/30 text-[#141B3A] hover:bg-[#141B3A] hover:text-[#F5F1E8] flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next reference statement"
                  onClick={() =>
                    setTrustSlideIdx((prev) => (prev + 1) % CLIENT_TRUST_SLIDES.length)
                  }
                  className="w-11 h-11 border border-[#141B3A]/30 text-[#141B3A] hover:bg-[#141B3A] hover:text-[#F5F1E8] flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                <span className="ml-2 font-mono text-xs text-[#141B3A]/60 tabular-nums">
                  0{trustSlideIdx + 1} / 0{CLIENT_TRUST_SLIDES.length}
                </span>
              </div>
            </div>

            {/* Editorial Quotation & Reference Slider Frame */}
            <div className="lg:col-span-8 bg-[#141B3A] text-[#F5F1E8] p-8 sm:p-12 relative overflow-hidden">
              <div
                className="font-display text-7xl leading-none text-[#F2A541]/30 select-none mb-2"
                aria-hidden="true"
              >
                &ldquo;
              </div>
              <p className="font-mono text-xs text-[#F2A541] mb-3">
                {activeTrustSlide.label} · {activeTrustSlide.sector}
              </p>
              <blockquote className="font-display text-xl sm:text-2xl font-bold leading-snug text-[#F5F1E8] max-w-2xl">
                {activeTrustSlide.headline}
              </blockquote>
              <p className="mt-4 text-sm sm:text-base text-[#F5F1E8]/80 leading-relaxed max-w-2xl">
                {activeTrustSlide.body}
              </p>
              <div className="mt-8 pt-6 border-t border-[#F5F1E8]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="font-mono text-xs text-[#F5F1E8]/70">
                  {activeTrustSlide.verificationNote}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact-us')}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#F2A541] hover:text-[#F5F1E8] whitespace-nowrap"
                >
                  <span>Request Verified Trade References</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 10 — FREQUENTLY ASKED QUESTIONS                               */}
      {/* ===================================================================== */}
      <section className="py-20 lg:py-28 bg-[#EBE5D8] border-t border-[#DDD5C4]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs text-[#5B3A8C] mb-3">
                Common Project Enquiries
              </p>
              <h2 className="font-display font-extrabold text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.1] tracking-tight text-[#141B3A]">
                CRANE RENTAL –{' '}
                <span className="text-[#5B3A8C]">YOUR QUESTIONS ANSWERED.</span>
              </h2>
              <p className="mt-4 text-sm text-[#141B3A]/75 leading-relaxed">
                Straightforward answers for project managers, contractors, and industrial planners preparing a crane rental enquiry.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/faqs')}
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#141B3A] hover:text-[#5B3A8C] border-b border-[#141B3A] pb-1"
              >
                <span>View Complete FAQ Directory</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#141B3A]/15 border-y border-[#141B3A]/15">
              {HOMEPAGE_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                      aria-expanded={isOpen}
                      className="w-full py-5 flex items-center justify-between gap-6 text-left min-h-[56px] group"
                    >
                      <span className="font-display font-bold text-base sm:text-lg text-[#141B3A] group-hover:text-[#5B3A8C] transition-colors">
                        {faq.question}
                      </span>
                      <span className="w-8 h-8 flex items-center justify-center border border-[#141B3A]/20 text-[#141B3A] shrink-0">
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="pb-6 pr-10 text-sm sm:text-base text-[#141B3A]/80 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 11 — STRONG CONVERSION-FOCUSED CTA                            */}
      {/* ===================================================================== */}
      <section className="relative bg-[#141B3A] bg-blueprint-dark text-[#F5F1E8] overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <SiteImage
            src={SITE_IMAGES.infrastructureBridge}
            alt="Heavy lattice-boom cranes lifting precast infrastructure girders at dawn"
            className="w-full h-full object-cover"
            fallbackLabel="Heavy Lifting Projects"
          />
        </div>
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#141B3A] via-[#141B3A]/92 to-[#141B3A]/75"
          aria-hidden="true"
        />

        <div className="relative max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-3xl">
            <p className="font-mono text-xs text-[#F2A541] mb-4">
              Commercial Quote &amp; Scheduling Desk
            </p>
            <h2 className="font-display font-extrabold text-[clamp(2.1rem,4vw,3.75rem)] leading-[1.06] tracking-tight">
              YOUR NEXT LIFTING PROJECT{' '}
              <span className="text-[#F2A541]">STARTS HERE.</span>
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[#F5F1E8]/85 leading-relaxed max-w-2xl">
              Tell us about your project requirements and connect with our team to discuss suitable crane rental and heavy lifting solutions.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/request-a-quote')}
                className="inline-flex items-center gap-2.5 px-8 py-4 bg-[#F2A541] text-[#141B3A] font-display font-bold text-sm hover:bg-[#E0912B] transition-colors whitespace-nowrap min-h-[48px]"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/contact-us')}
                className="inline-flex items-center gap-2.5 px-7 py-4 border border-[#F5F1E8]/35 text-[#F5F1E8] font-display font-semibold text-sm hover:border-[#F2A541] hover:text-[#F2A541] transition-colors whitespace-nowrap min-h-[48px]"
              >
                <span>Contact Our Team</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Project Application Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 bg-[#141B3A]/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-[#F5F1E8] text-[#141B3A] max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-[#DDD5C4]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64 sm:h-80 bg-[#141B3A]">
              <SiteImage
                src={selectedProject.image}
                alt={selectedProject.imageAlt}
                className="w-full h-full object-cover"
                fallbackLabel={selectedProject.title}
              />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close application details"
                className="absolute top-4 right-4 w-10 h-10 bg-[#141B3A] text-[#F5F1E8] hover:text-[#F2A541] flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <p className="font-mono text-xs text-[#5B3A8C] mb-2">
                {selectedProject.category} · {selectedProject.applicationLabel}
              </p>
              <h3 id="project-modal-title" className="font-display text-2xl font-bold">
                {selectedProject.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#141B3A]/80 leading-relaxed">
                {selectedProject.scopeOverview}
              </p>
              <div className="mt-6 pt-6 border-t border-[#DDD5C4]">
                <h4 className="font-mono text-xs text-[#5B3A8C] mb-3">
                  Key Operational Considerations
                </h4>
                <ul className="space-y-2.5">
                  {selectedProject.keyConsiderations.map((point) => (
                    <li key={point} className="text-sm text-[#141B3A]/85 flex items-start gap-3">
                      <span className="font-mono text-[#F2A541] font-bold">—</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    const slug = selectedProject.relatedServiceSlug;
                    setSelectedProject(null);
                    onNavigate(`/services/${slug}`);
                  }}
                  className="px-6 py-3 bg-[#141B3A] text-[#F5F1E8] text-sm font-semibold hover:bg-[#5B3A8C] transition-colors inline-flex items-center gap-2"
                >
                  <span>View Related Service</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const title = selectedProject.category;
                    setSelectedProject(null);
                    onNavigate('/request-a-quote', title);
                  }}
                  className="px-6 py-3 bg-[#F2A541] text-[#141B3A] text-sm font-bold hover:bg-[#E0912B] transition-colors"
                >
                  Enquire About Similar Lift
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
