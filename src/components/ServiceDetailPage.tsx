import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Plus, Minus, Phone } from 'lucide-react';
import { SERVICES, ServiceItem, COMPANY_INFO } from '../data/siteData';
import { SiteImage, EquipmentSilhouette } from './TechnicalGraphics';

interface ServiceDetailPageProps {
  service: ServiceItem;
  onNavigate: (path: string, preselectService?: string) => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ service, onNavigate }) => {
  const [openFaqIdx, setOpenFaqIdx] = useState<number>(0);

  const relatedServices = SERVICES.filter((s) => service.relatedSlugs.includes(s.slug));

  const silhouetteMap: Record<
    ServiceItem['diagramType'],
    'mobile' | 'tower' | 'crawler' | 'industrial' | 'site-support' | 'specialised'
  > = {
    mobile: 'mobile',
    gantry: 'industrial',
    loading: 'site-support',
    structural: 'tower',
    relocation: 'specialised',
    bridge: 'crawler',
    warehouse: 'industrial',
    precision: 'specialised',
  };

  return (
    <div className="bg-[#F5F1E8] text-[#141B3A]">
      {/* ===================================================================== */}
      {/* DISTINCTIVE HERO PER SERVICE LAYOUT VARIANT                           */}
      {/* ===================================================================== */}
      {service.layoutVariant === 'split-editorial' && (
        <section className="bg-[#141B3A] bg-blueprint-dark text-[#F5F1E8]">
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="inline-flex items-center gap-2 text-xs font-mono text-[#F2A541] hover:text-[#F5F1E8] mb-8"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Lifting Services</span>
            </button>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <p className="font-mono text-xs text-[#F2A541] mb-3 tabular-nums">
                    Service {service.number} · Dedicated Crane &amp; Lifting Scope
                  </p>
                  <h1 className="font-display font-extrabold text-[clamp(2rem,4vw,3.5rem)] leading-[1.06] tracking-tight">
                    {service.title}
                  </h1>
                  <p className="mt-5 text-base sm:text-lg text-[#F5F1E8]/80 leading-relaxed max-w-xl">
                    {service.intro}
                  </p>
                </div>
                <div className="mt-8 flex flex-wrap gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('/request-a-quote', service.title)}
                    className="px-7 py-4 bg-[#F2A541] text-[#141B3A] font-display font-bold text-sm hover:bg-[#E0912B] transition-colors inline-flex items-center gap-2 whitespace-nowrap"
                  >
                    <span>Request a Quote for This Service</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="lg:col-span-6 min-h-[320px] lg:min-h-[420px] border border-[#F5F1E8]/15 overflow-hidden bg-[#0E132B]">
                <SiteImage
                  src={service.image}
                  alt={service.imageAlt}
                  className="w-full h-full object-cover"
                  fallbackLabel={service.title}
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {service.layoutVariant === 'twilight-bleed' && (
        <section className="relative bg-[#141B3A] text-[#F5F1E8] min-h-[500px] flex items-end overflow-hidden">
          <div className="absolute inset-0">
            <SiteImage
              src={service.image}
              alt={service.imageAlt}
              className="w-full h-full object-cover"
              fallbackLabel={service.title}
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#141B3A] via-[#141B3A]/75 to-[#141B3A]/45"
              aria-hidden="true"
            />
          </div>
          <div className="relative w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="inline-flex items-center gap-2 text-xs font-mono text-[#F2A541] hover:text-[#F5F1E8] mb-6"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Lifting Services</span>
            </button>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8">
                <p className="font-mono text-xs text-[#F2A541] mb-3 tabular-nums">
                  Service {service.number} · Heavy Lifting Operations
                </p>
                <h1 className="font-display font-extrabold text-[clamp(2.1rem,4.2vw,3.75rem)] leading-[1.06] tracking-tight">
                  {service.title}
                </h1>
                <p className="mt-4 text-base sm:text-lg text-[#F5F1E8]/85 leading-relaxed max-w-2xl">
                  {service.intro}
                </p>
              </div>
              <div className="lg:col-span-4 lg:flex lg:justify-end">
                <button
                  type="button"
                  onClick={() => onNavigate('/request-a-quote', service.title)}
                  className="px-7 py-4 bg-[#F2A541] text-[#141B3A] font-display font-bold text-sm hover:bg-[#E0912B] transition-colors inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {service.layoutVariant === 'blueprint-asymmetric' && (
        <section className="bg-[#EBE5D8] bg-blueprint-light border-b border-[#DDD5C4]">
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="inline-flex items-center gap-2 text-xs font-mono text-[#5B3A8C] hover:text-[#141B3A] mb-8"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Lifting Services</span>
            </button>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <p className="font-mono text-xs text-[#5B3A8C] mb-3 tabular-nums">
                  Service {service.number} · {service.headline}
                </p>
                <h1 className="font-display font-extrabold text-[clamp(2rem,4vw,3.5rem)] leading-[1.06] tracking-tight text-[#141B3A]">
                  {service.title}
                </h1>
                <p className="mt-5 text-base sm:text-lg text-[#141B3A]/80 leading-relaxed max-w-2xl">
                  {service.intro}
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('/request-a-quote', service.title)}
                    className="px-7 py-4 bg-[#141B3A] text-[#F5F1E8] font-display font-bold text-sm hover:bg-[#5B3A8C] transition-colors inline-flex items-center gap-2 whitespace-nowrap"
                  >
                    <span>Enquire About This Service</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="px-6 py-4 border border-[#141B3A]/30 text-[#141B3A] font-medium text-sm inline-flex items-center gap-2 hover:border-[#141B3A] whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 text-[#5B3A8C]" />
                    <span className="tabular-nums">{COMPANY_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>
              <div className="lg:col-span-5 space-y-4">
                <div className="aspect-[4/3] overflow-hidden border border-[#141B3A]/15 bg-[#141B3A]">
                  <SiteImage
                    src={service.image}
                    alt={service.imageAlt}
                    className="w-full h-full object-cover"
                    fallbackLabel={service.title}
                  />
                </div>
                <div className="p-4 bg-[#141B3A] text-[#F5F1E8]">
                  <EquipmentSilhouette type={silhouetteMap[service.diagramType]} className="w-full h-20" />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {service.layoutVariant === 'vertical-focus' && (
        <section className="bg-[#141B3A] text-[#F5F1E8]">
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              <div className="lg:col-span-5 order-2 lg:order-1 min-h-[380px] lg:min-h-[520px] overflow-hidden border border-[#F5F1E8]/15">
                <SiteImage
                  src={service.image}
                  alt={service.imageAlt}
                  className="w-full h-full object-cover"
                  fallbackLabel={service.title}
                />
              </div>
              <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-between lg:pl-6">
                <div>
                  <button
                    type="button"
                    onClick={() => onNavigate('/services')}
                    className="inline-flex items-center gap-2 text-xs font-mono text-[#F2A541] hover:text-[#F5F1E8] mb-8"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>All Lifting Services</span>
                  </button>
                  <p className="font-mono text-xs text-[#F2A541] mb-3 tabular-nums">
                    Service {service.number} · Precision Lifting Discipline
                  </p>
                  <h1 className="font-display font-extrabold text-[clamp(2rem,4vw,3.6rem)] leading-[1.06] tracking-tight">
                    {service.title}
                  </h1>
                  <p className="mt-5 text-base sm:text-lg text-[#F5F1E8]/85 leading-relaxed max-w-2xl">
                    {service.intro}
                  </p>
                  <p className="mt-4 text-sm sm:text-base text-[#F5F1E8]/70 leading-relaxed max-w-2xl">
                    {service.detailParagraph}
                  </p>
                </div>

                <div className="mt-10 pt-8 border-t border-[#F5F1E8]/15 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('/request-a-quote', service.title)}
                    className="px-7 py-4 bg-[#F2A541] text-[#141B3A] font-display font-bold text-sm hover:bg-[#E0912B] transition-colors inline-flex items-center gap-2 whitespace-nowrap"
                  >
                    <span>Discuss Your Project Scope</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ===================================================================== */}
      {/* SERVICE DETAILS: APPLICATIONS & PROJECT REQUIREMENTS                  */}
      {/* ===================================================================== */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Operational Overview & Typical Applications */}
            <div className="lg:col-span-7 space-y-10">
              <div>
                <p className="font-mono text-xs text-[#5B3A8C] mb-2">Service Overview</p>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#141B3A]">
                  {service.headline}
                </h2>
                <p className="mt-4 text-base text-[#141B3A]/80 leading-relaxed">
                  {service.detailParagraph}
                </p>
              </div>

              <div>
                <p className="font-mono text-xs text-[#5B3A8C] mb-4">Typical Lifting Applications</p>
                <div className="divide-y divide-[#DDD5C4] border-y border-[#DDD5C4]">
                  {service.applications.map((app, i) => (
                    <div key={app} className="py-4 flex items-start gap-4">
                      <span className="font-mono text-xs text-[#5B3A8C] tabular-nums pt-0.5">
                        0{i + 1}
                      </span>
                      <p className="text-sm sm:text-base text-[#141B3A]/85 leading-relaxed">{app}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Project Requirements Preparation Panel */}
            <div className="lg:col-span-5">
              <div className="bg-[#EBE5D8] border border-[#DDD5C4] p-7 sm:p-8 sticky top-24">
                <p className="font-mono text-xs text-[#5B3A8C] mb-2">
                  Preparing Your Enquiry
                </p>
                <h3 className="font-display text-xl font-bold text-[#141B3A]">
                  Helpful Project Requirements to Share
                </h3>
                <p className="mt-2 text-xs text-[#141B3A]/70 leading-relaxed">
                  Providing these details upfront helps our coordination team discuss suitable crane categories and realistic setup windows.
                </p>

                <ul className="mt-6 space-y-4">
                  {service.projectRequirements.map((req, idx) => (
                    <li key={req} className="flex items-start gap-3 text-sm text-[#141B3A]/85">
                      <span className="w-6 h-6 bg-[#141B3A] text-[#F2A541] font-mono text-[11px] flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="leading-relaxed">{req}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 pt-6 border-t border-[#DDD5C4] space-y-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('/request-a-quote', service.title)}
                    className="w-full py-3.5 px-5 bg-[#F2A541] text-[#141B3A] font-display font-bold text-sm hover:bg-[#E0912B] transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Request a Crane Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <p className="text-[11px] text-[#141B3A]/65 text-center">
                    Or call our coordination desk on{' '}
                    <a href={COMPANY_INFO.phoneHref} className="font-semibold text-[#141B3A] underline tabular-nums">
                      {COMPANY_INFO.phoneDisplay}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SERVICE-SPECIFIC FAQS                                                 */}
      {/* ===================================================================== */}
      <section className="py-16 bg-[#EBE5D8] border-y border-[#DDD5C4]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs text-[#5B3A8C] mb-2">Service FAQs</p>
              <h2 className="font-display text-2xl font-bold text-[#141B3A]">
                Questions About {service.shortTitle}
              </h2>
            </div>
            <div className="lg:col-span-8 divide-y divide-[#141B3A]/15 border-y border-[#141B3A]/15">
              {service.faqs.map((faq, idx) => {
                const open = openFaqIdx === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(open ? -1 : idx)}
                      aria-expanded={open}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left"
                    >
                      <span className="font-display font-bold text-base text-[#141B3A]">
                        {faq.question}
                      </span>
                      <span className="w-8 h-8 border border-[#141B3A]/20 flex items-center justify-center shrink-0">
                        {open ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>
                    {open && (
                      <p className="pb-5 pr-8 text-sm text-[#141B3A]/80 leading-relaxed">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* RELATED SERVICES                                                      */}
      {/* ===================================================================== */}
      <section className="py-16 lg:py-24 bg-[#F5F1E8]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-xs text-[#5B3A8C] mb-2">Connected Capabilities</p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#141B3A]">
                Related Lifting Services
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="text-xs font-semibold text-[#141B3A] hover:text-[#5B3A8C] border-b border-[#141B3A] pb-0.5 whitespace-nowrap"
            >
              All 8 Services
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedServices.map((rel) => (
              <button
                key={rel.slug}
                type="button"
                onClick={() => onNavigate(`/services/${rel.slug}`)}
                className="group text-left p-6 bg-[#EBE5D8] border border-[#DDD5C4] hover:border-[#141B3A] transition-colors flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs text-[#5B3A8C] tabular-nums">{rel.number}</span>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#141B3A] group-hover:text-[#5B3A8C] transition-colors">
                    {rel.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#141B3A]/75 leading-relaxed">
                    {rel.shortSummary}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#141B3A]">
                  <span>View Service</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* FINAL SERVICE CONVERSION BAND                                         */}
      {/* ===================================================================== */}
      <section className="bg-[#141B3A] text-[#F5F1E8] py-16">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <p className="font-mono text-xs text-[#F2A541] mb-2">Ready to Discuss Your Lift?</p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
              Request crane support for {service.shortTitle.toLowerCase()}.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/request-a-quote', service.title)}
            className="px-7 py-4 bg-[#F2A541] text-[#141B3A] font-display font-bold text-sm hover:bg-[#E0912B] transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <span>Request a Quote</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
};
