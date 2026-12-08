import React, { useState, useRef } from 'react';
import {
  Upload,
  X,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  Clock,
  FileText,
  ArrowRight,
  AlertCircle,
} from 'lucide-react';
import { COMPANY_INFO, SERVICES } from '../data/siteData';

interface QuotePageProps {
  preselectedService?: string;
  onNavigate: (path: string) => void;
}

interface QuoteFormState {
  fullName: string;
  companyName: string;
  phoneNumber: string;
  emailAddress: string;
  projectLocation: string;
  requiredService: string;
  equipmentRequirements: string;
  projectDescription: string;
  expectedRentalDate: string;
  additionalInformation: string;
  privacyAccepted: boolean;
}

export const RequestQuotePage: React.FC<QuotePageProps> = ({
  preselectedService = '',
  onNavigate,
}) => {
  const [form, setForm] = useState<QuoteFormState>({
    fullName: '',
    companyName: '',
    phoneNumber: '',
    emailAddress: '',
    projectLocation: '',
    requiredService: preselectedService || '',
    equipmentRequirements: '',
    projectDescription: '',
    expectedRentalDate: '',
    additionalInformation: '',
    privacyAccepted: false,
  });

  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<Partial<Record<keyof QuoteFormState, string>>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const updateField = <K extends keyof QuoteFormState>(key: K, value: QuoteFormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const incoming = Array.from(e.target.files);
    setFiles((prev) => [...prev, ...incoming].slice(0, 5));
    e.target.value = '';
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof QuoteFormState, string>> = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Please enter your full name.';
    if (!form.companyName.trim()) nextErrors.companyName = 'Please enter your company or organisation name.';
    if (!/^[\d\s()+-]{7,20}$/.test(form.phoneNumber.trim())) {
      nextErrors.phoneNumber = 'Please provide a valid contact phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.emailAddress.trim())) {
      nextErrors.emailAddress = 'Please enter a valid business email address.';
    }
    if (!form.projectLocation.trim()) {
      nextErrors.projectLocation = 'Please enter the project site city, address, or sector.';
    }
    if (!form.requiredService.trim()) {
      nextErrors.requiredService = 'Please select the primary lifting service required.';
    }
    if (form.projectDescription.trim().length < 12) {
      nextErrors.projectDescription = 'Please briefly describe the load weights, reach, or project scope.';
    }
    if (!form.privacyAccepted) {
      nextErrors.privacyAccepted = 'Please confirm that we may use these details to respond to your enquiry.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const refId = `KHL-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#F5F1E8] text-[#141B3A]">
      {/* Page Hero */}
      <section className="bg-[#141B3A] bg-blueprint-dark text-[#F5F1E8] py-14 lg:py-20">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs text-[#F2A541] mb-3">
              Commercial Enquiries &amp; Lift Coordination
            </p>
            <h1 className="font-display font-extrabold text-[clamp(2rem,4vw,3.5rem)] leading-[1.06] tracking-tight">
              REQUEST A CRANE{' '}
              <span className="text-[#F2A541]">RENTAL QUOTE.</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#F5F1E8]/80 leading-relaxed">
              Share your project location, lifting requirements, and target schedule. Our coordination team will review your brief and follow up to discuss suitable crane rental options.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          {submittedRef ? (
            <div className="max-w-3xl mx-auto bg-[#EBE5D8] border border-[#141B3A]/20 p-8 sm:p-12">
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-8 h-8 text-[#5B3A8C] shrink-0 mt-0.5" />
                <div>
                  <p className="font-mono text-xs text-[#5B3A8C] tabular-nums">
                    Enquiry Reference · {submittedRef}
                  </p>
                  <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-[#141B3A]">
                    Your Project Enquiry Has Been Received
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-[#141B3A]/80 leading-relaxed">
                    Thank you, <strong>{form.fullName}</strong>. Our crane coordination desk has logged your enquiry for <strong>{form.requiredService}</strong> in <strong>{form.projectLocation}</strong> and will contact you via <strong>{form.emailAddress}</strong> or <strong>{form.phoneNumber}</strong>.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#DDD5C4] grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-mono text-xs text-[#5B3A8C] block">Company</span>
                  <span className="font-medium">{form.companyName}</span>
                </div>
                <div>
                  <span className="font-mono text-xs text-[#5B3A8C] block">Expected Rental Date</span>
                  <span className="font-medium tabular-nums">{form.expectedRentalDate || 'Flexible / To be discussed'}</span>
                </div>
                <div>
                  <span className="font-mono text-xs text-[#5B3A8C] block">Equipment Notes</span>
                  <span className="font-medium">{form.equipmentRequirements || 'To be recommended'}</span>
                </div>
                <div>
                  <span className="font-mono text-xs text-[#5B3A8C] block">Attached Files</span>
                  <span className="font-medium tabular-nums">
                    {files.length > 0 ? `${files.length} file(s) attached` : 'None attached'}
                  </span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRef(null);
                    setFiles([]);
                    setForm({
                      fullName: '',
                      companyName: '',
                      phoneNumber: '',
                      emailAddress: '',
                      projectLocation: '',
                      requiredService: '',
                      equipmentRequirements: '',
                      projectDescription: '',
                      expectedRentalDate: '',
                      additionalInformation: '',
                      privacyAccepted: false,
                    });
                  }}
                  className="px-6 py-3 bg-[#141B3A] text-[#F5F1E8] text-sm font-semibold hover:bg-[#5B3A8C] transition-colors"
                >
                  Submit Another Enquiry
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/')}
                  className="px-6 py-3 border border-[#141B3A]/30 text-[#141B3A] text-sm font-semibold hover:border-[#141B3A] transition-colors"
                >
                  Return to Homepage
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left Quote Form (8 Columns) */}
              <form
                onSubmit={handleSubmit}
                noValidate
                className="lg:col-span-8 bg-[#F5F1E8] border border-[#DDD5C4] p-6 sm:p-10 space-y-8"
              >
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#141B3A]">
                    01. Contact &amp; Company Details
                  </h2>
                  <p className="mt-1 text-xs text-[#141B3A]/70">
                    Fields marked with * are required so our team can respond promptly.
                  </p>
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="q-fullname" className="block text-xs font-mono text-[#141B3A] mb-2">
                        Full Name *
                      </label>
                      <input
                        id="q-fullname"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        placeholder="e.g. Jordan Mercer"
                        className="w-full px-4 py-3 bg-white border border-[#DDD5C4] focus:border-[#141B3A] text-sm text-[#141B3A] min-h-[46px]"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-[#4A0E0E] flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" /> {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="q-company" className="block text-xs font-mono text-[#141B3A] mb-2">
                        Company Name *
                      </label>
                      <input
                        id="q-company"
                        type="text"
                        value={form.companyName}
                        onChange={(e) => updateField('companyName', e.target.value)}
                        placeholder="e.g. Northbridge Civil Contractors"
                        className="w-full px-4 py-3 bg-white border border-[#DDD5C4] focus:border-[#141B3A] text-sm text-[#141B3A] min-h-[46px]"
                      />
                      {errors.companyName && (
                        <p className="mt-1.5 text-xs text-[#4A0E0E] flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" /> {errors.companyName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="q-phone" className="block text-xs font-mono text-[#141B3A] mb-2">
                        Phone Number *
                      </label>
                      <input
                        id="q-phone"
                        type="tel"
                        value={form.phoneNumber}
                        onChange={(e) => updateField('phoneNumber', e.target.value)}
                        placeholder="+1 (312) 555-0148"
                        className="w-full px-4 py-3 bg-white border border-[#DDD5C4] focus:border-[#141B3A] text-sm text-[#141B3A] min-h-[46px]"
                      />
                      {errors.phoneNumber && (
                        <p className="mt-1.5 text-xs text-[#4A0E0E] flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" /> {errors.phoneNumber}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="q-email" className="block text-xs font-mono text-[#141B3A] mb-2">
                        Email Address *
                      </label>
                      <input
                        id="q-email"
                        type="email"
                        value={form.emailAddress}
                        onChange={(e) => updateField('emailAddress', e.target.value)}
                        placeholder="name@company.com"
                        className="w-full px-4 py-3 bg-white border border-[#DDD5C4] focus:border-[#141B3A] text-sm text-[#141B3A] min-h-[46px]"
                      />
                      {errors.emailAddress && (
                        <p className="mt-1.5 text-xs text-[#4A0E0E] flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" /> {errors.emailAddress}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-[#DDD5C4]">
                  <h2 className="font-display text-2xl font-bold text-[#141B3A]">
                    02. Project &amp; Lifting Scope
                  </h2>
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="q-location" className="block text-xs font-mono text-[#141B3A] mb-2">
                        Project Location *
                      </label>
                      <input
                        id="q-location"
                        type="text"
                        value={form.projectLocation}
                        onChange={(e) => updateField('projectLocation', e.target.value)}
                        placeholder="Site address, industrial park, or city"
                        className="w-full px-4 py-3 bg-white border border-[#DDD5C4] focus:border-[#141B3A] text-sm text-[#141B3A] min-h-[46px]"
                      />
                      {errors.projectLocation && (
                        <p className="mt-1.5 text-xs text-[#4A0E0E] flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" /> {errors.projectLocation}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="q-date" className="block text-xs font-mono text-[#141B3A] mb-2">
                        Expected Rental Date
                      </label>
                      <input
                        id="q-date"
                        type="date"
                        value={form.expectedRentalDate}
                        onChange={(e) => updateField('expectedRentalDate', e.target.value)}
                        className="w-full px-4 py-3 bg-white border border-[#DDD5C4] focus:border-[#141B3A] text-sm text-[#141B3A] min-h-[46px] tabular-nums"
                      />
                    </div>

                    <div>
                      <label htmlFor="q-service" className="block text-xs font-mono text-[#141B3A] mb-2">
                        Required Service *
                      </label>
                      <select
                        id="q-service"
                        value={form.requiredService}
                        onChange={(e) => updateField('requiredService', e.target.value)}
                        className="w-full px-4 py-3 bg-white border border-[#DDD5C4] focus:border-[#141B3A] text-sm text-[#141B3A] min-h-[46px]"
                      >
                        <option value="">Select primary lifting service</option>
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                        <option value="Mobile Crane Rental">Mobile Crane Rental</option>
                        <option value="Tower Crane Support">Tower Crane Support</option>
                        <option value="Heavy Lifting Equipment">Heavy Lifting Equipment</option>
                        <option value="Other Heavy Lifting Requirement">Other Heavy Lifting Requirement</option>
                      </select>
                      {errors.requiredService && (
                        <p className="mt-1.5 text-xs text-[#4A0E0E] flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" /> {errors.requiredService}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="q-equipment" className="block text-xs font-mono text-[#141B3A] mb-2">
                        Crane or Equipment Requirements
                      </label>
                      <input
                        id="q-equipment"
                        type="text"
                        value={form.equipmentRequirements}
                        onChange={(e) => updateField('equipmentRequirements', e.target.value)}
                        placeholder="e.g. All-terrain mobile crane, approx. reach/weight"
                        className="w-full px-4 py-3 bg-white border border-[#DDD5C4] focus:border-[#141B3A] text-sm text-[#141B3A] min-h-[46px]"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="q-desc" className="block text-xs font-mono text-[#141B3A] mb-2">
                        Project Description *
                      </label>
                      <textarea
                        id="q-desc"
                        rows={4}
                        value={form.projectDescription}
                        onChange={(e) => updateField('projectDescription', e.target.value)}
                        placeholder="Describe what is being lifted, approximate weights and dimensions, distance from crane setup position to landing point, and any overhead or site access notes."
                        className="w-full px-4 py-3 bg-white border border-[#DDD5C4] focus:border-[#141B3A] text-sm text-[#141B3A]"
                      />
                      {errors.projectDescription && (
                        <p className="mt-1.5 text-xs text-[#4A0E0E] flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" /> {errors.projectDescription}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="q-additional" className="block text-xs font-mono text-[#141B3A] mb-2">
                        Additional Information
                      </label>
                      <textarea
                        id="q-additional"
                        rows={3}
                        value={form.additionalInformation}
                        onChange={(e) => updateField('additionalInformation', e.target.value)}
                        placeholder="Site induction requirements, delivery windows, multi-day scheduling notes, or preferred contact times."
                        className="w-full px-4 py-3 bg-white border border-[#DDD5C4] focus:border-[#141B3A] text-sm text-[#141B3A]"
                      />
                    </div>
                  </div>
                </div>

                {/* Optional Drawings / Site Photographs Upload */}
                <div className="pt-6 border-t border-[#DDD5C4]">
                  <h2 className="font-display text-lg font-bold text-[#141B3A] mb-1">
                    03. Optional Drawings or Site Photographs
                  </h2>
                  <p className="text-xs text-[#141B3A]/70 mb-4">
                    Attach lift sketches, equipment data sheets, or site access photos (PDF, JPG, PNG — up to 5 files).
                  </p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept=".pdf,.jpg,.jpeg,.png,.dwg"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full p-6 border border-dashed border-[#141B3A]/35 bg-[#EBE5D8]/60 hover:border-[#5B3A8C] transition-colors flex flex-col items-center justify-center text-center gap-2"
                  >
                    <Upload className="w-5 h-5 text-[#5B3A8C]" />
                    <span className="text-sm font-semibold text-[#141B3A]">
                      Select Project Drawings or Site Photographs
                    </span>
                    <span className="text-xs text-[#141B3A]/60">
                      Optional · Helps our team review site geometry accurately
                    </span>
                  </button>

                  {files.length > 0 && (
                    <ul className="mt-4 space-y-2">
                      {files.map((file, idx) => (
                        <li
                          key={`${file.name}-${idx}`}
                          className="flex items-center justify-between gap-3 px-4 py-2.5 bg-white border border-[#DDD5C4] text-xs"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <FileText className="w-4 h-4 text-[#5B3A8C] shrink-0" />
                            <span className="truncate font-medium">{file.name}</span>
                            <span className="font-mono text-[#141B3A]/50 tabular-nums shrink-0">
                              ({Math.max(1, Math.round(file.size / 1024))} KB)
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFile(idx)}
                            aria-label={`Remove ${file.name}`}
                            className="p-1 text-[#141B3A]/60 hover:text-[#4A0E0E]"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Privacy Consent & Submit */}
                <div className="pt-6 border-t border-[#DDD5C4] space-y-5">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.privacyAccepted}
                      onChange={(e) => updateField('privacyAccepted', e.target.checked)}
                      className="mt-1 w-4 h-4 accent-[#141B3A]"
                    />
                    <span className="text-xs text-[#141B3A]/80 leading-relaxed">
                      I consent to {COMPANY_INFO.name} reviewing this project enquiry and contacting me regarding crane rental services in accordance with the{' '}
                      <button
                        type="button"
                        onClick={() => onNavigate('/privacy-policy')}
                        className="underline font-semibold text-[#141B3A] hover:text-[#5B3A8C]"
                      >
                        Privacy Policy
                      </button>
                      .
                    </span>
                  </label>
                  {errors.privacyAccepted && (
                    <p className="text-xs text-[#4A0E0E] flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {errors.privacyAccepted}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-10 py-4 bg-[#F2A541] text-[#141B3A] font-display font-extrabold text-sm tracking-wide hover:bg-[#E0912B] transition-colors inline-flex items-center justify-center gap-2.5 min-h-[52px]"
                  >
                    <span>SUBMIT PROJECT ENQUIRY</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>

              {/* Right Sidebar: Direct Contact & Preparation Notes */}
              <aside className="lg:col-span-4 space-y-6">
                <div className="bg-[#141B3A] text-[#F5F1E8] p-7 sm:p-8">
                  <p className="font-mono text-xs text-[#F2A541] mb-2">Direct Coordination Desk</p>
                  <h3 className="font-display text-xl font-bold">Prefer to Discuss by Phone?</h3>
                  <p className="mt-2 text-sm text-[#F5F1E8]/75 leading-relaxed">
                    Speak directly with our dispatch and rental planners for time-sensitive construction or industrial lifts.
                  </p>
                  <div className="mt-6 space-y-4 text-sm">
                    <a
                      href={COMPANY_INFO.phoneHref}
                      className="flex items-center gap-3 p-3.5 bg-[#1C254B] border border-[#F5F1E8]/15 hover:border-[#F2A541] transition-colors"
                    >
                      <Phone className="w-4 h-4 text-[#F2A541] shrink-0" />
                      <span className="font-semibold tabular-nums">{COMPANY_INFO.phoneDisplay}</span>
                    </a>
                    <a
                      href={COMPANY_INFO.emailHref}
                      className="flex items-center gap-3 p-3.5 bg-[#1C254B] border border-[#F5F1E8]/15 hover:border-[#F2A541] transition-colors"
                    >
                      <Mail className="w-4 h-4 text-[#F2A541] shrink-0" />
                      <span className="truncate">{COMPANY_INFO.email}</span>
                    </a>
                  </div>
                </div>

                <div className="bg-[#EBE5D8] border border-[#DDD5C4] p-7">
                  <p className="font-mono text-xs text-[#5B3A8C] mb-2">Helpful Quote Checklist</p>
                  <h3 className="font-display text-lg font-bold text-[#141B3A] mb-3">
                    Details That Speed Up Quoting
                  </h3>
                  <ul className="space-y-2.5 text-sm text-[#141B3A]/80">
                    <li>— Approximate gross weight of the heaviest item</li>
                    <li>— Horizontal distance from crane pad to placement zone</li>
                    <li>— Required lift height or building parapet elevation</li>
                    <li>— Ground surface type and overhead powerline notes</li>
                  </ul>
                  <p className="mt-5 pt-4 border-t border-[#DDD5C4] text-xs text-[#141B3A]/65 leading-relaxed">
                    Note: Formal site inspections, engineering lift plans, and municipal permits are discussed separately where required by your site.
                  </p>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

/* ========================================================================= */
/* CONTACT US PAGE                                                           */
/* ========================================================================= */
export const ContactPage: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('General Crane Rental Enquiry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || message.trim().length < 8) {
      setError('Please enter your name, a valid email address, and a brief message.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <div className="bg-[#F5F1E8] text-[#141B3A]">
      <section className="bg-[#141B3A] bg-blueprint-dark text-[#F5F1E8] py-14 lg:py-20">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs text-[#F2A541] mb-3">Contact Our Team</p>
            <h1 className="font-display font-extrabold text-[clamp(2rem,4vw,3.5rem)] leading-[1.06] tracking-tight">
              CONNECT WITH OUR{' '}
              <span className="text-[#F2A541]">LIFTING COORDINATION DESK.</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#F5F1E8]/80 leading-relaxed">
              Reach out for project discussions, crane availability enquiries, trade references, or commercial account setup.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#EBE5D8] border border-[#DDD5C4] p-8 space-y-6">
              <div>
                <p className="font-mono text-xs text-[#5B3A8C] mb-1">Operations Yard &amp; Office</p>
                <div className="flex items-start gap-3 mt-2">
                  <MapPin className="w-5 h-5 text-[#5B3A8C] mt-0.5 shrink-0" />
                  <p className="text-sm sm:text-base font-medium">
                    {COMPANY_INFO.addressLine1}
                    <br />
                    {COMPANY_INFO.addressLine2}
                  </p>
                </div>
              </div>

              <div className="pt-5 border-t border-[#DDD5C4]">
                <p className="font-mono text-xs text-[#5B3A8C] mb-1">Telephone</p>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="flex items-center gap-3 mt-2 text-lg font-display font-bold text-[#141B3A] hover:text-[#5B3A8C] tabular-nums"
                >
                  <Phone className="w-5 h-5 text-[#F2A541] shrink-0" />
                  <span>{COMPANY_INFO.phoneDisplay}</span>
                </a>
              </div>

              <div className="pt-5 border-t border-[#DDD5C4]">
                <p className="font-mono text-xs text-[#5B3A8C] mb-1">Email</p>
                <a
                  href={COMPANY_INFO.emailHref}
                  className="flex items-center gap-3 mt-2 text-base font-medium text-[#141B3A] hover:text-[#5B3A8C] break-all"
                >
                  <Mail className="w-5 h-5 text-[#5B3A8C] shrink-0" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
              </div>

              <div className="pt-5 border-t border-[#DDD5C4]">
                <p className="font-mono text-xs text-[#5B3A8C] mb-1">Coordination Hours</p>
                <div className="flex items-start gap-3 mt-2 text-sm text-[#141B3A]/80">
                  <Clock className="w-5 h-5 text-[#5B3A8C] shrink-0" />
                  <span>{COMPANY_INFO.hours}</span>
                </div>
              </div>
            </div>

            <div className="bg-[#4A0E0E] text-[#F5F1E8] p-7">
              <p className="font-mono text-xs text-[#F2A541] mb-2">Need a Full Project Quote?</p>
              <p className="text-sm text-[#F5F1E8]/85 leading-relaxed mb-5">
                Use our structured Request a Quote form to share load weights, lift locations, expected rental dates, and project drawings.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/request-a-quote')}
                className="px-5 py-3 bg-[#F2A541] text-[#141B3A] text-xs font-bold hover:bg-[#E0912B] transition-colors inline-flex items-center gap-2"
              >
                <span>Open Quote Form</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Direct Message Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#DDD5C4] p-7 sm:p-10">
              <h2 className="font-display text-2xl font-bold text-[#141B3A]">Send a Direct Message</h2>
              <p className="mt-1 text-sm text-[#141B3A]/70">
                Suitable for general enquiries, commercial pre-qualification, or trade reference requests.
              </p>

              {sent ? (
                <div className="mt-8 p-6 bg-[#EBE5D8] border border-[#141B3A]/20">
                  <p className="font-display font-bold text-lg text-[#141B3A]">Message Sent</p>
                  <p className="mt-2 text-sm text-[#141B3A]/80">
                    Thank you, {name}. Our team has received your enquiry regarding &ldquo;{topic}&rdquo; and will respond to {email}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setName('');
                      setEmail('');
                      setPhone('');
                      setMessage('');
                    }}
                    className="mt-4 px-5 py-2.5 bg-[#141B3A] text-[#F5F1E8] text-xs font-semibold"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="mt-6 space-y-5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="c-name" className="block text-xs font-mono text-[#141B3A] mb-2">
                        Your Name *
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-3 bg-[#F5F1E8]/50 border border-[#DDD5C4] focus:border-[#141B3A] text-sm min-h-[46px]"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-email" className="block text-xs font-mono text-[#141B3A] mb-2">
                        Email Address *
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 bg-[#F5F1E8]/50 border border-[#DDD5C4] focus:border-[#141B3A] text-sm min-h-[46px]"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="c-phone" className="block text-xs font-mono text-[#141B3A] mb-2">
                        Phone Number
                      </label>
                      <input
                        id="c-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-4 py-3 bg-[#F5F1E8]/50 border border-[#DDD5C4] focus:border-[#141B3A] text-sm min-h-[46px]"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-topic" className="block text-xs font-mono text-[#141B3A] mb-2">
                        Enquiry Subject
                      </label>
                      <select
                        id="c-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full px-4 py-3 bg-[#F5F1E8]/50 border border-[#DDD5C4] focus:border-[#141B3A] text-sm min-h-[46px]"
                      >
                        <option>General Crane Rental Enquiry</option>
                        <option>Request Verified Trade References</option>
                        <option>Commercial Account &amp; Pre-Qualification</option>
                        <option>Schedule Availability Check</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="c-msg" className="block text-xs font-mono text-[#141B3A] mb-2">
                      Message *
                    </label>
                    <textarea
                      id="c-msg"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can our crane coordination team help?"
                      className="w-full px-4 py-3 bg-[#F5F1E8]/50 border border-[#DDD5C4] focus:border-[#141B3A] text-sm"
                    />
                  </div>
                  {error && (
                    <p className="text-xs text-[#4A0E0E] flex items-center gap-1.5">
                      <AlertCircle className="w-4 h-4" /> {error}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="px-8 py-4 bg-[#141B3A] text-[#F5F1E8] font-display font-bold text-sm hover:bg-[#5B3A8C] transition-colors inline-flex items-center gap-2"
                  >
                    <span>Send Message</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
