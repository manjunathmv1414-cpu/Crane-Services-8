import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, Plus, Minus, Search, X } from 'lucide-react';
import {
  SITE_IMAGES,
  COMPANY_INFO,
  SERVICES,
  EQUIPMENT_CATEGORIES,
  INDUSTRIES,
  PROCESS_STEPS,
  VALUE_PROPOSITIONS,
  PROJECT_APPLICATIONS,
  SAFETY_PILLARS,
  EXTENDED_FAQS,
  INSIGHT_ARTICLES,
  ProjectApplication,
  InsightArticle,
} from '../data/siteData';
import { SiteImage, EquipmentSilhouette, SafetyLiftDiagram } from './TechnicalGraphics';

interface NavProps {
  onNavigate: (path: string, preselectService?: string) => void;
}

/* ========================================================================= */
/* ABOUT US PAGE                                                             */
/* ========================================================================= */
export const AboutPage: React.FC<NavProps> = ({ onNavigate }) => (
  <div className="bg-[#F5F1E8] text-[#141B3A]">
    <section className="bg-[#141B3A] bg-blueprint-dark text-[#F5F1E8] py-16 lg:py-24">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs text-[#F2A541] mb-3">About {COMPANY_INFO.name}</p>
          <h1 className="font-display font-extrabold text-[clamp(2.1rem,4vw,3.6rem)] leading-[1.06] tracking-tight">
            INDUSTRIAL STRENGTH BUILT ON{' '}
            <span className="text-[#F2A541]">DISCIPLINED COORDINATION.</span>
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#F5F1E8]/80 leading-relaxed max-w-2xl">
            {COMPANY_INFO.name} provides commercial crane rental and heavy lifting services for construction contractors, civil infrastructure developers, manufacturing facilities, and industrial logistics operators.
          </p>
        </div>
        <div className="lg:col-span-5 aspect-[4/3] overflow-hidden border border-[#F5F1E8]/15">
          <SiteImage
            src={SITE_IMAGES.industrialMachinery}
            alt="Heavy rigging and crane team positioning industrial equipment inside a manufacturing plant"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>

    <section className="py-16 lg:py-24">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-4">
          <p className="font-mono text-xs text-[#5B3A8C]">Our Operating Philosophy</p>
          <h2 className="font-display text-3xl font-extrabold text-[#141B3A]">
            Practical planning over inflated promises.
          </h2>
          <p className="text-sm sm:text-base text-[#141B3A]/80 leading-relaxed">
            Heavy lifting leaves no room for ambiguity. Project managers and plant engineers need straightforward answers about crane suitability, site access readiness, and realistic operational timelines.
          </p>
          <p className="text-sm sm:text-base text-[#141B3A]/80 leading-relaxed">
            We focus on clear communication before mobilisation, matching lifting equipment to real load and radius data, and maintaining safety-conscious discipline from crane setup through final load placement.
          </p>
        </div>

        <div className="lg:col-span-7 divide-y divide-[#DDD5C4] border-y border-[#DDD5C4]">
          {VALUE_PROPOSITIONS.map((val) => (
            <div key={val.number} className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-3">
              <span className="sm:col-span-2 font-mono text-sm text-[#5B3A8C] tabular-nums">
                {val.number}
              </span>
              <div className="sm:col-span-10">
                <h3 className="font-display font-bold text-lg text-[#141B3A]">{val.title}</h3>
                <p className="mt-1 text-sm text-[#141B3A]/75 leading-relaxed">{val.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="bg-[#4A0E0E] bg-blueprint-maroon text-[#F5F1E8] py-16">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-[#F2A541] mb-2">Explore Our Standards</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold">
            Review our safety practices or speak directly with our coordination team.
          </h2>
        </div>
        <div className="flex flex-wrap gap-4">
          <button
            type="button"
            onClick={() => onNavigate('/safety-and-operational-practices')}
            className="px-6 py-3.5 border border-[#F5F1E8]/35 text-[#F5F1E8] text-sm font-semibold hover:border-[#F2A541] hover:text-[#F2A541] transition-colors whitespace-nowrap"
          >
            Safety Practices
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/request-a-quote')}
            className="px-6 py-3.5 bg-[#F2A541] text-[#141B3A] text-sm font-bold hover:bg-[#E0912B] transition-colors whitespace-nowrap"
          >
            Request a Quote
          </button>
        </div>
      </div>
    </section>
  </div>
);

/* ========================================================================= */
/* OUR SERVICES & CRANE RENTAL SERVICES PAGES                                */
/* ========================================================================= */
export const ServicesOverviewPage: React.FC<NavProps & { isCraneRentalFocus?: boolean }> = ({
  onNavigate,
  isCraneRentalFocus = false,
}) => (
  <div className="bg-[#F5F1E8] text-[#141B3A]">
    <section className="bg-[#141B3A] bg-blueprint-dark text-[#F5F1E8] py-16 lg:py-24">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs text-[#F2A541] mb-3">
            {isCraneRentalFocus ? 'Crane Hire & Mobilisation' : 'Eight Core Lifting Capabilities'}
          </p>
          <h1 className="font-display font-extrabold text-[clamp(2.1rem,4vw,3.6rem)] leading-[1.06] tracking-tight">
            {isCraneRentalFocus ? (
              <>
                CRANE RENTAL SERVICES FOR{' '}
                <span className="text-[#F2A541]">CONSTRUCTION &amp; INDUSTRY.</span>
              </>
            ) : (
              <>
                SPECIALISED HEAVY LIFTING{' '}
                <span className="text-[#F2A541]">SERVICES.</span>
              </>
            )}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#F5F1E8]/80 leading-relaxed">
            {isCraneRentalFocus
              ? 'Flexible project crane rental matched to your working radius, load profile, and site schedule across commercial construction, civil infrastructure, and industrial facilities.'
              : 'Explore our eight dedicated lifting disciplines—each structured around practical site coordination, clear scope planning, and dependable equipment support.'}
          </p>
        </div>
      </div>
    </section>

    <section className="py-16 lg:py-24">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {SERVICES.map((service, idx) => (
          <article
            key={service.slug}
            className="grid grid-cols-1 lg:grid-cols-12 border border-[#DDD5C4] bg-[#EBE5D8] overflow-hidden"
          >
            <div
              className={`lg:col-span-5 relative min-h-[240px] ${
                idx % 2 === 1 ? 'lg:order-2' : ''
              }`}
            >
              <SiteImage
                src={service.image}
                alt={service.imageAlt}
                className="w-full h-full object-cover"
                fallbackLabel={service.title}
              />
            </div>
            <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 font-mono text-xs text-[#5B3A8C] mb-2">
                  <span className="tabular-nums">Service {service.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>Dedicated Page Available</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141B3A]">
                  {service.title}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#141B3A]/80 leading-relaxed">
                  {service.intro}
                </p>
              </div>
              <div className="mt-7 pt-5 border-t border-[#DDD5C4] flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate(`/services/${service.slug}`)}
                  className="px-5 py-3 bg-[#141B3A] text-[#F5F1E8] text-sm font-semibold hover:bg-[#5B3A8C] transition-colors inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <span>Explore Service Details</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/request-a-quote', service.title)}
                  className="px-5 py-3 border border-[#141B3A]/30 text-[#141B3A] text-sm font-semibold hover:border-[#141B3A] transition-colors whitespace-nowrap"
                >
                  Request Quote
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>

    {/* Process Recap Strip */}
    <section className="py-16 bg-[#141B3A] text-[#F5F1E8]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-xs text-[#F2A541] mb-2">Rental Coordination</p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
              How Crane Rental Bookings Progress
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/request-a-quote')}
            className="px-6 py-3.5 bg-[#F2A541] text-[#141B3A] text-sm font-bold hover:bg-[#E0912B] transition-colors whitespace-nowrap self-start"
          >
            Start Your Project Brief
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {PROCESS_STEPS.map((step) => (
            <div key={step.number} className="p-5 bg-[#1C254B] border border-[#F5F1E8]/10">
              <span className="font-mono text-xs text-[#F2A541] tabular-nums">{step.number}</span>
              <h3 className="mt-2 font-display font-bold text-base">{step.title}</h3>
              <p className="mt-2 text-xs text-[#F5F1E8]/75 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

/* ========================================================================= */
/* EQUIPMENT & CRANE SOLUTIONS PAGE                                          */
/* ========================================================================= */
export const EquipmentPage: React.FC<NavProps> = ({ onNavigate }) => (
  <div className="bg-[#F5F1E8] text-[#141B3A]">
    <section className="bg-[#141B3A] bg-blueprint-dark text-[#F5F1E8] py-16 lg:py-24">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs text-[#F2A541] mb-3">
            Equipment &amp; Crane Solutions · Illustrative Fleet Categories
          </p>
          <h1 className="font-display font-extrabold text-[clamp(2.1rem,4vw,3.6rem)] leading-[1.06] tracking-tight">
            LIFTING EQUIPMENT MATCHED TO{' '}
            <span className="text-[#F2A541]">REAL SITE GEOMETRY.</span>
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#F5F1E8]/80 leading-relaxed">
            Specific crane models, boom lengths, counterweight packages, and rigging configurations are verified strictly against your project load and working-radius brief.
          </p>
        </div>
      </div>
    </section>

    <section className="py-16 lg:py-24">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {EQUIPMENT_CATEGORIES.map((eq) => (
          <article
            key={eq.id}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-[#EBE5D8] border border-[#DDD5C4] p-6 sm:p-8 items-stretch"
          >
            <div className="lg:col-span-5 relative min-h-[260px] overflow-hidden bg-[#141B3A]">
              <SiteImage
                src={eq.image}
                alt={eq.imageAlt}
                className="w-full h-full object-cover"
                fallbackLabel={eq.name}
              />
            </div>
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#DDD5C4]">
                  <span className="font-mono text-xs text-[#5B3A8C]">{eq.code}</span>
                  <span className="font-mono text-[11px] text-[#141B3A]/60">
                    Illustrative Category Overview
                  </span>
                </div>
                <h2 className="mt-4 font-display text-2xl sm:text-3xl font-bold text-[#141B3A]">
                  {eq.name}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[#141B3A]/80 leading-relaxed">
                  {eq.description}
                </p>

                <div className="mt-5 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  <ul className="md:col-span-7 space-y-2 text-sm text-[#141B3A]/85">
                    {eq.typicalUses.map((use) => (
                      <li key={use} className="flex items-start gap-2.5">
                        <span className="font-mono text-[#5B3A8C]">—</span>
                        <span>{use}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="md:col-span-5 p-3 bg-[#141B3A] text-[#F5F1E8]">
                    <EquipmentSilhouette type={eq.silhouetteType} className="w-full h-20" />
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#DDD5C4] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="font-mono text-[11px] text-[#5B3A8C] max-w-md">{eq.illustrativeNote}</p>
                <button
                  type="button"
                  onClick={() => onNavigate('/request-a-quote', eq.name)}
                  className="px-5 py-3 bg-[#F2A541] text-[#141B3A] text-sm font-bold hover:bg-[#E0912B] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
                >
                  Enquire About {eq.name}
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  </div>
);

/* ========================================================================= */
/* INDUSTRIES WE SERVE PAGE                                                  */
/* ========================================================================= */
export const IndustriesPage: React.FC<NavProps> = ({ onNavigate }) => (
  <div className="bg-[#F5F1E8] text-[#141B3A]">
    <section className="bg-[#141B3A] bg-blueprint-dark text-[#F5F1E8] py-16 lg:py-24">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs text-[#F2A541] mb-3">Industries We Support</p>
          <h1 className="font-display font-extrabold text-[clamp(2.1rem,4vw,3.6rem)] leading-[1.06] tracking-tight">
            DEPENDABLE LIFTING ACROSS{' '}
            <span className="text-[#F2A541]">SIX COMMERCIAL SECTORS.</span>
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#F5F1E8]/80 leading-relaxed">
            Every industrial sector carries its own access constraints, scheduling demands, and coordination standards. Explore how we support projects across your industry.
          </p>
        </div>
      </div>
    </section>

    <section className="py-16 lg:py-24">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {INDUSTRIES.map((ind) => (
          <article
            key={ind.id}
            className="grid grid-cols-1 lg:grid-cols-12 border border-[#DDD5C4] bg-[#EBE5D8] overflow-hidden"
          >
            <div className="lg:col-span-5 min-h-[260px] bg-[#141B3A]">
              <SiteImage
                src={ind.image}
                alt={ind.imageAlt}
                className="w-full h-full object-cover"
                fallbackLabel={ind.title}
              />
            </div>
            <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs text-[#5B3A8C] tabular-nums">
                  Sector {ind.number}
                </span>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#141B3A]">
                  {ind.title}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#141B3A]/80 leading-relaxed">
                  {ind.summary}
                </p>
                <ul className="mt-5 space-y-2 text-sm text-[#141B3A]/85">
                  {ind.typicalRequirements.map((req) => (
                    <li key={req} className="flex items-start gap-2.5">
                      <span className="font-mono text-[#5B3A8C]">—</span>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-7 pt-5 border-t border-[#DDD5C4] flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate(`/services/${ind.relatedServiceSlug}`)}
                  className="px-5 py-3 bg-[#141B3A] text-[#F5F1E8] text-sm font-semibold hover:bg-[#5B3A8C] transition-colors inline-flex items-center gap-2"
                >
                  <span>{ind.relatedServiceLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/request-a-quote', ind.relatedServiceLabel)}
                  className="px-5 py-3 border border-[#141B3A]/30 text-[#141B3A] text-sm font-semibold hover:border-[#141B3A]"
                >
                  Discuss Sector Project
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  </div>
);

/* ========================================================================= */
/* PROJECTS & APPLICATIONS PAGE                                              */
/* ========================================================================= */
export const ProjectsPage: React.FC<NavProps> = ({ onNavigate }) => {
  const categories = ['All Applications', ...Array.from(new Set(PROJECT_APPLICATIONS.map((p) => p.category)))];
  const [selectedCat, setSelectedCat] = useState('All Applications');
  const [activeProject, setActiveProject] = useState<ProjectApplication | null>(null);

  const visibleProjects =
    selectedCat === 'All Applications'
      ? PROJECT_APPLICATIONS
      : PROJECT_APPLICATIONS.filter((p) => p.category === selectedCat);

  return (
    <div className="bg-[#F5F1E8] text-[#141B3A]">
      <section className="bg-[#141B3A] bg-blueprint-dark text-[#F5F1E8] py-16 lg:py-24">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs text-[#F2A541] mb-3">
              Projects &amp; Applications · Illustrative Lifting Scenarios
            </p>
            <h1 className="font-display font-extrabold text-[clamp(2.1rem,4vw,3.6rem)] leading-[1.06] tracking-tight">
              HEAVY LIFTING APPLICATIONS{' '}
              <span className="text-[#F2A541]">IN PRACTICE.</span>
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#F5F1E8]/80 leading-relaxed">
              Representative construction, civil infrastructure, structural steel, and industrial machinery lifting applications illustrating how we plan and coordinate site operations.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter Controls */}
          <div className="flex flex-wrap gap-2 pb-8 border-b border-[#DDD5C4]">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`px-4 py-2.5 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap min-h-[42px] ${
                  selectedCat === cat
                    ? 'bg-[#141B3A] text-[#F2A541] font-bold'
                    : 'bg-[#EBE5D8] text-[#141B3A] hover:bg-[#DDD5C4]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Editorial Project Cards */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            {visibleProjects.map((project, idx) => (
              <article
                key={project.id}
                className={`${
                  idx === 0 && selectedCat === 'All Applications' ? 'md:col-span-2 grid md:grid-cols-12' : 'flex flex-col'
                } border border-[#DDD5C4] bg-[#EBE5D8] overflow-hidden`}
              >
                <div
                  className={`${
                    idx === 0 && selectedCat === 'All Applications' ? 'md:col-span-7 min-h-[300px]' : 'aspect-[16/10]'
                  } bg-[#141B3A] overflow-hidden`}
                >
                  <SiteImage
                    src={project.image}
                    alt={project.imageAlt}
                    className="w-full h-full object-cover"
                    fallbackLabel={project.title}
                  />
                </div>
                <div
                  className={`${
                    idx === 0 && selectedCat === 'All Applications' ? 'md:col-span-5' : 'flex-1'
                  } p-6 sm:p-8 flex flex-col justify-between`}
                >
                  <div>
                    <p className="font-mono text-xs text-[#5B3A8C] mb-2">{project.category}</p>
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-[#141B3A]">
                      {project.title}
                    </h2>
                    <p className="mt-3 text-sm text-[#141B3A]/80 leading-relaxed">{project.summary}</p>
                    <p className="mt-3 font-mono text-[11px] text-[#141B3A]/60">
                      {project.applicationLabel}
                    </p>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="px-5 py-2.5 bg-[#141B3A] text-[#F5F1E8] text-xs font-semibold hover:bg-[#5B3A8C] transition-colors inline-flex items-center gap-2"
                    >
                      <span>View Application Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#141B3A]/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="bg-[#F5F1E8] text-[#141B3A] max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-[#DDD5C4]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64 sm:h-80 bg-[#141B3A]">
              <SiteImage src={activeProject.image} alt={activeProject.imageAlt} className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 w-10 h-10 bg-[#141B3A] text-[#F5F1E8] flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <p className="font-mono text-xs text-[#5B3A8C] mb-1">
                {activeProject.category} · {activeProject.applicationLabel}
              </p>
              <h3 className="font-display text-2xl font-bold">{activeProject.title}</h3>
              <p className="mt-3 text-sm sm:text-base text-[#141B3A]/80 leading-relaxed">
                {activeProject.scopeOverview}
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-[#141B3A]/85 border-t border-[#DDD5C4] pt-5">
                {activeProject.keyConsiderations.map((c) => (
                  <li key={c} className="flex items-start gap-2.5">
                    <span className="font-mono text-[#F2A541] font-bold">—</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const slug = activeProject.relatedServiceSlug;
                    setActiveProject(null);
                    onNavigate(`/services/${slug}`);
                  }}
                  className="px-5 py-3 bg-[#141B3A] text-[#F5F1E8] text-sm font-semibold"
                >
                  Open Related Service
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const cat = activeProject.category;
                    setActiveProject(null);
                    onNavigate('/request-a-quote', cat);
                  }}
                  className="px-5 py-3 bg-[#F2A541] text-[#141B3A] text-sm font-bold"
                >
                  Request Similar Lift Quote
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* ========================================================================= */
/* SAFETY & OPERATIONAL PRACTICES PAGE                                       */
/* ========================================================================= */
export const SafetyPage: React.FC<NavProps> = ({ onNavigate }) => (
  <div className="bg-[#F5F1E8] text-[#141B3A]">
    <section className="bg-[#141B3A] bg-blueprint-dark text-[#F5F1E8] py-16 lg:py-24">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs text-[#F2A541] mb-3">Safety &amp; Operational Practices</p>
          <h1 className="font-display font-extrabold text-[clamp(2.1rem,4vw,3.6rem)] leading-[1.06] tracking-tight">
            RESPONSIBLE LIFTING STARTS{' '}
            <span className="text-[#F2A541]">BEFORE THE HOOK MOVES.</span>
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#F5F1E8]/80 leading-relaxed">
            Careful preparation, realistic site assessment, appropriate equipment matching, and disciplined site communication form the backbone of every lift we coordinate.
          </p>
        </div>
      </div>
    </section>

    <section className="py-16 lg:py-24">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-6 space-y-6">
          <SafetyLiftDiagram />
          <div className="p-6 bg-[#EBE5D8] border border-[#DDD5C4]">
            <h2 className="font-display text-lg font-bold text-[#141B3A]">
              Shared Site Responsibility
            </h2>
            <p className="mt-2 text-sm text-[#141B3A]/80 leading-relaxed">
              Safe crane operations rely on transparent coordination between the crane rental supplier and the controlling site contractor. Ground condition disclosure, underground utility marking, overhead hazard identification, and clear site exclusion perimeters are essential on every job.
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 divide-y divide-[#DDD5C4] border-y border-[#DDD5C4]">
          {SAFETY_PILLARS.map((pillar) => (
            <div key={pillar.number} className="py-6">
              <span className="font-mono text-xs text-[#5B3A8C] tabular-nums">{pillar.number}</span>
              <h3 className="mt-1 font-display text-xl font-bold text-[#141B3A]">{pillar.title}</h3>
              <p className="mt-2 text-sm text-[#141B3A]/80 leading-relaxed">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="bg-[#141B3A] text-[#F5F1E8] py-14">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <p className="font-mono text-xs text-[#F2A541] mb-1">Pre-Lift Coordination</p>
          <p className="font-display text-2xl font-bold">
            Need to discuss site constraints for an upcoming lift?
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('/request-a-quote')}
          className="px-6 py-3.5 bg-[#F2A541] text-[#141B3A] text-sm font-bold hover:bg-[#E0912B] transition-colors whitespace-nowrap"
        >
          Discuss Your Project
        </button>
      </div>
    </section>
  </div>
);

/* ========================================================================= */
/* FAQS PAGE                                                                 */
/* ========================================================================= */
export const FaqsPage: React.FC<NavProps> = ({ onNavigate }) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | 'Services' | 'Project Planning' | 'Quoting & Booking'>('All');
  const [openId, setOpenId] = useState<string>(EXTENDED_FAQS[0].id);

  const filtered = EXTENDED_FAQS.filter((item) => {
    const matchCat = category === 'All' || item.category === category;
    const matchQuery =
      !query.trim() ||
      item.question.toLowerCase().includes(query.toLowerCase()) ||
      item.answer.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQuery;
  });

  return (
    <div className="bg-[#F5F1E8] text-[#141B3A]">
      <section className="bg-[#141B3A] bg-blueprint-dark text-[#F5F1E8] py-16 lg:py-24">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs text-[#F2A541] mb-3">Frequently Asked Questions</p>
            <h1 className="font-display font-extrabold text-[clamp(2.1rem,4vw,3.5rem)] leading-[1.06] tracking-tight">
              CRANE RENTAL –{' '}
              <span className="text-[#F2A541]">YOUR QUESTIONS ANSWERED.</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#F5F1E8]/80 leading-relaxed">
              Practical guidance on our lifting services, site preparation considerations, and how to submit an accurate crane rental enquiry.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search & Category Filter */}
          <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center mb-10">
            <div className="flex flex-wrap gap-2">
              {(['All', 'Services', 'Project Planning', 'Quoting & Booking'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap min-h-[40px] ${
                    category === cat
                      ? 'bg-[#141B3A] text-[#F2A541] font-bold'
                      : 'bg-[#EBE5D8] text-[#141B3A] hover:bg-[#DDD5C4]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative min-w-[240px]">
              <Search className="w-4 h-4 text-[#141B3A]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter questions..."
                aria-label="Filter FAQs"
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#DDD5C4] text-sm focus:border-[#141B3A] min-h-[42px]"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="p-8 bg-[#EBE5D8] border border-[#DDD5C4] text-center">
              <p className="text-sm text-[#141B3A]/80">No questions matched &ldquo;{query}&rdquo;.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategory('All');
                }}
                className="mt-3 text-xs font-semibold text-[#5B3A8C] underline"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#141B3A]/15 border-y border-[#141B3A]/15">
              {filtered.map((faq) => {
                const open = openId === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      onClick={() => setOpenId(open ? '' : faq.id)}
                      aria-expanded={open}
                      className="w-full py-5 flex items-center justify-between gap-6 text-left min-h-[56px]"
                    >
                      <div>
                        <span className="font-mono text-[11px] text-[#5B3A8C] block mb-1">
                          {faq.category}
                        </span>
                        <span className="font-display font-bold text-base sm:text-lg text-[#141B3A]">
                          {faq.question}
                        </span>
                      </div>
                      <span className="w-8 h-8 border border-[#141B3A]/20 flex items-center justify-center shrink-0">
                        {open ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>
                    {open && (
                      <div className="pb-6 pr-10 text-sm sm:text-base text-[#141B3A]/80 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          <div className="mt-12 p-8 bg-[#141B3A] text-[#F5F1E8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-xl font-bold">Still have a project-specific question?</h2>
              <p className="mt-1 text-sm text-[#F5F1E8]/75">
                Share your requirements and our team will respond directly.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/request-a-quote')}
              className="px-6 py-3.5 bg-[#F2A541] text-[#141B3A] text-sm font-bold whitespace-nowrap"
            >
              Request a Quote
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ========================================================================= */
/* BLOG / INSIGHTS PAGE                                                      */
/* ========================================================================= */
export const InsightsPage: React.FC<NavProps & { activeSlug?: string }> = ({
  onNavigate,
  activeSlug,
}) => {
  const activeArticle: InsightArticle | undefined = activeSlug
    ? INSIGHT_ARTICLES.find((a) => a.slug === activeSlug)
    : undefined;

  if (activeArticle) {
    return (
      <div className="bg-[#F5F1E8] text-[#141B3A]">
        <section className="bg-[#141B3A] text-[#F5F1E8] py-14 lg:py-20">
          <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => onNavigate('/insights')}
              className="inline-flex items-center gap-2 text-xs font-mono text-[#F2A541] hover:text-[#F5F1E8] mb-6"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Industry Insights</span>
            </button>
            <p className="font-mono text-xs text-[#F2A541] mb-3">
              {activeArticle.category} · {activeArticle.readTime}
            </p>
            <h1 className="font-display font-extrabold text-[clamp(1.9rem,3.6vw,3.1rem)] leading-[1.1]">
              {activeArticle.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#F5F1E8]/80 leading-relaxed">
              {activeArticle.summary}
            </p>
          </div>
        </section>

        <article className="py-14 lg:py-20">
          <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="aspect-[16/9] overflow-hidden border border-[#DDD5C4] mb-10 bg-[#141B3A]">
              <SiteImage
                src={activeArticle.image}
                alt={activeArticle.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-8 max-w-3xl">
              {activeArticle.sections.map((sec) => (
                <section key={sec.heading}>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#141B3A]">
                    {sec.heading}
                  </h2>
                  <p className="mt-3 text-base text-[#141B3A]/85 leading-relaxed">{sec.body}</p>
                </section>
              ))}
            </div>

            <div className="mt-14 pt-8 border-t border-[#DDD5C4] flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => onNavigate(`/services/${activeArticle.relatedServiceSlug}`)}
                className="px-6 py-3 bg-[#141B3A] text-[#F5F1E8] text-sm font-semibold hover:bg-[#5B3A8C] transition-colors inline-flex items-center gap-2"
              >
                <span>Explore Related Lifting Service</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/request-a-quote')}
                className="px-6 py-3 bg-[#F2A541] text-[#141B3A] text-sm font-bold hover:bg-[#E0912B] transition-colors"
              >
                Request a Crane Quote
              </button>
            </div>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="bg-[#F5F1E8] text-[#141B3A]">
      <section className="bg-[#141B3A] bg-blueprint-dark text-[#F5F1E8] py-16 lg:py-24">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs text-[#F2A541] mb-3">Field Briefings &amp; Planning Notes</p>
            <h1 className="font-display font-extrabold text-[clamp(2.1rem,4vw,3.5rem)] leading-[1.06] tracking-tight">
              HEAVY LIFTING{' '}
              <span className="text-[#F2A541]">INSIGHTS &amp; GUIDES.</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#F5F1E8]/80 leading-relaxed">
              Practical articles written for project managers, site engineers, and industrial facility coordinators preparing crane rental operations.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {INSIGHT_ARTICLES.map((article) => (
            <article
              key={article.slug}
              className="group border border-[#DDD5C4] bg-[#EBE5D8] flex flex-col overflow-hidden"
            >
              <div className="aspect-[16/9] overflow-hidden bg-[#141B3A]">
                <SiteImage
                  src={article.image}
                  alt={article.imageAlt}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
              <div className="p-7 flex-1 flex flex-col justify-between">
                <div>
                  <p className="font-mono text-xs text-[#5B3A8C] mb-2">
                    {article.category} · {article.readTime}
                  </p>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#141B3A] leading-snug">
                    {article.title}
                  </h2>
                  <p className="mt-3 text-sm text-[#141B3A]/80 leading-relaxed">{article.summary}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(`/insights/${article.slug}`)}
                  className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-[#141B3A] hover:text-[#5B3A8C]"
                >
                  <span>Read Full Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

/* ========================================================================= */
/* LEGAL PAGES (PRIVACY POLICY & TERMS)                                      */
/* ========================================================================= */
export const LegalPage: React.FC<{ type: 'privacy' | 'terms'; onNavigate: (path: string) => void }> = ({
  type,
  onNavigate,
}) => (
  <div className="bg-[#F5F1E8] text-[#141B3A]">
    <section className="bg-[#141B3A] text-[#F5F1E8] py-14">
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs text-[#F2A541] mb-2">Commercial Documentation</p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold">
          {type === 'privacy' ? 'Privacy Policy' : 'Terms and Conditions'}
        </h1>
      </div>
    </section>

    <section className="py-14 lg:py-20">
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-sm sm:text-base text-[#141B3A]/85 leading-relaxed">
        {type === 'privacy' ? (
          <>
            <p>
              {COMPANY_INFO.name} respects the privacy of project managers, contractors, and business contacts who submit crane rental enquiries through this website.
            </p>
            <h2 className="font-display text-xl font-bold text-[#141B3A] pt-2">
              Information Collected Through Quote &amp; Contact Forms
            </h2>
            <p>
              When you request a crane quote or contact our coordination desk, we collect only the business contact details, project location notes, lifting scope information, and optional site drawings that you voluntarily submit so we can respond to your enquiry.
            </p>
            <h2 className="font-display text-xl font-bold text-[#141B3A] pt-2">
              Use &amp; Retention of Enquiry Information
            </h2>
            <p>
              Submitted project details are used strictly to prepare commercial rental discussions, coordinate operational logistics, and communicate with your nominated contacts. We do not sell enquiry data to third-party marketing lists.
            </p>
          </>
        ) : (
          <>
            <p>
              All crane rental quotations, equipment availability discussions, and heavy lifting services coordinated by {COMPANY_INFO.name} are subject to written commercial confirmation prior to mobilisation.
            </p>
            <h2 className="font-display text-xl font-bold text-[#141B3A] pt-2">
              Scope &amp; Illustrative Website Information
            </h2>
            <p>
              Equipment categories, lifting scenarios, and technical diagrams shown on this website are illustrative of typical commercial and industrial crane applications. Final crane model selection, boom configuration, rigging accessories, and pricing are determined strictly from verified project data.
            </p>
            <h2 className="font-display text-xl font-bold text-[#141B3A] pt-2">
              Site Readiness, Permits &amp; Engineering Assessments
            </h2>
            <p>
              Unless explicitly confirmed in writing, formal site inspections, structural engineering assessments, ground-bearing certifications, and municipal road or traffic permits remain separate from standard crane rental quotations.
            </p>
          </>
        )}

        <div className="pt-8 border-t border-[#DDD5C4]">
          <button
            type="button"
            onClick={() => onNavigate('/request-a-quote')}
            className="px-6 py-3 bg-[#141B3A] text-[#F5F1E8] text-sm font-semibold hover:bg-[#5B3A8C] transition-colors"
          >
            Return to Quote Enquiry
          </button>
        </div>
      </div>
    </section>
  </div>
);
