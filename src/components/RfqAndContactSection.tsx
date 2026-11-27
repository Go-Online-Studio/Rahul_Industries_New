import React, { useState, useEffect } from 'react';
import {
  Upload,
  FileCode2,
  Phone,
  MessageSquare,
  Mail,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Send,
  Trash2,
} from 'lucide-react';
import { COMPANY_INFO, PARTNERS } from '../data/rahulData';
import { GEO_FAQS, SITE_CONFIG } from '../config/site';
import { AnimatedHeadline } from './AnimatedHeadline';

interface RfqAndContactSectionProps {
  preselectedService: string;
}

const SERVICE_OPTIONS = [
  'Plastic Injection Moulds & Rubber Moulds',
  'Die Work (Press Tools, Cutting, Bending, Piercing & Blanking)',
  'VMC M/C Job Works & 3D CNC Milling',
  'CNC EDM Wire Cut & Spark EDM Job Works',
  'Jigs, Fixtures & Checking Gauges',
  'Plastic Injection Molding Batch Production (100T–200T)',
  'All Kinds of Engineering Works & Custom Products',
];

const MATERIAL_OPTIONS = [
  'P20 / H13 / D2 / Stavax Tool Steel',
  'Aluminum 6061-T6 / 7075 Aerospace Grade',
  'Stainless Steel SS 304 / SS 316L',
  'EN8 / EN24 / EN31 Alloy Steel',
  'Engineering Polymers (PA66-GF, POM Delrin, PC, ABS, PP)',
  'Brass / Copper / Elastomer / Per Drawing Callout',
];

const TOLERANCE_OPTIONS = [
  '±0.005 mm (Wire Cut / Precision Die & Gear Profile)',
  '±0.010 mm (VMC / Jig & Fixture Datum Accuracy)',
  '±0.025 mm (Precision CNC Turning & Milling)',
  '±0.050 mm (Standard Molded / Stamped Component)',
  'Per Attached 2D GD&T Drawing + VMM-CMM Report Required',
];

export const RfqAndContactSection: React.FC<RfqAndContactSectionProps> = ({
  preselectedService,
}) => {
  const [selectedService, setSelectedService] = useState(SERVICE_OPTIONS[0]);
  const [selectedMaterial, setSelectedMaterial] = useState(MATERIAL_OPTIONS[0]);
  const [selectedTolerance, setSelectedTolerance] = useState(TOLERANCE_OPTIONS[0]);
  const [batchQuantity, setBatchQuantity] = useState('1 Turnkey Tool + 5,000 Trial/Batch Parts');
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [technicalNotes, setTechnicalNotes] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<
    { name: string; sizeKb: string; format: string }[]
  >([]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRfqId, setSubmittedRfqId] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setSelectedService(preselectedService);
    }
  }, [preselectedService]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || !files.length) return;

    const nextFiles: { name: string; sizeKb: string; format: string }[] = [];
    for (let i = 0; i < files.length; i++) {
      const f = files[i];
      const ext = f.name.split('.').pop()?.toUpperCase() || 'CAD';
      const sizeKb =
        f.size > 1024 * 1024
          ? `${(f.size / (1024 * 1024)).toFixed(2)} MB`
          : `${Math.max(1, Math.round(f.size / 1024))} KB`;
      nextFiles.push({ name: f.name, sizeKb, format: ext });
    }
    setUploadedFiles((prev) => [...prev, ...nextFiles]);
    e.target.value = '';
  };

  const handleLoadSampleCad = () => {
    setUploadedFiles([
      {
        name: 'RI_Switchgear_Housing_Cavity_Rev04.STEP',
        sizeKb: '4.82 MB',
        format: 'STEP',
      },
      {
        name: 'RI_Switchgear_GD&T_Inspection_Drawing.PDF',
        sizeKb: '1.15 MB',
        format: 'PDF',
      },
    ]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!contactName.trim() || !companyName.trim()) {
      setErrorMsg('Please enter your name and company / organization name.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setErrorMsg('Please enter a valid business email address.');
      return;
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile or direct phone number.');
      return;
    }

    const rfqCode = `RI-RFQ-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRfqId(rfqCode);
  };

  const buildWhatsAppRfqText = (partnerName: string) => {
    const filesList =
      uploadedFiles.length > 0
        ? uploadedFiles.map((f) => `${f.name} (${f.sizeKb})`).join(', ')
        : 'Drawing to be shared on thread';
    const text = `Hello ${partnerName} (Rahul Industries),
I would like to request an engineering quotation:
• Service: ${selectedService}
• Material: ${selectedMaterial}
• Tolerance: ${selectedTolerance}
• Quantity / Volume: ${batchQuantity}
• Company: ${companyName || 'B2B Inquiry'} (${contactName || 'Procurement Team'})
• CAD / Drawings: ${filesList}
• Notes: ${technicalNotes || 'Please review for DFM & lead time.'}`;
    return encodeURIComponent(text);
  };

  return (
    <section
      id="contact"
      className="py-10 sm:py-16 lg:py-20 bg-[#F2F6FA] dark:bg-[#0E1420] bg-cad-grid border-t border-slate-200/90 dark:border-slate-800/80 transition-colors"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Semantic Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-4 text-xs font-mono text-slate-500 dark:text-slate-400">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <a href="/" className="hover:text-[#0B7BC1] dark:hover:text-[#38BDF8] transition-colors">
                Home
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-[#0B7BC1] dark:text-[#38BDF8] font-semibold">
              Contact &amp; Request a Quote
            </li>
          </ol>
        </nav>

        {/* Top Section Header */}
        <div className="max-w-3xl space-y-2.5 mb-8 sm:mb-10">
          <div className="text-xs font-mono font-semibold tracking-wider text-[#0B7BC1] dark:text-[#38BDF8]">
            ENGINEER-TO-ENGINEER RFQ &amp; CAD FILE UPLOAD · DIRECT PARTNER HOTLINES · MAKARPURA GIDC, VADODARA
          </div>
          <AnimatedHeadline
            as="h1"
            triggerOnScroll={false}
            text="Upload Your CAD Drawing or Connect Directly With Our Four Partners"
            highlightWords={['Upload', 'CAD', 'Drawing', 'Four', 'Partners']}
            highlightClassName="text-[#0B7BC1] dark:text-[#38BDF8]"
            className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 dark:text-white"
          />
          <p className="text-xs sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            &ldquo;If you need a custom part, we can produce it. At Rahul Industries we provide you the right product, at the right price in your time frame. Because everyone at Rahul Industries understands that the world doesn’t stop and you don’t have time.&rdquo;
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left 7 Columns: Structured Technical RFQ & CAD Configurator */}
          <div className="lg:col-span-7 bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-8 shadow-md">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-slate-200 dark:border-slate-800">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  Technical Request for Quotation (RFQ)
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Supports .STEP, .IGES, .DWG, .DXF &amp; 2D .PDF Engineering Blueprints (Up to 20MB)
                </p>
              </div>
              <span className="text-xs font-mono font-bold text-[#0B7BC1] dark:text-[#38BDF8]">
                NDA PROTECTED
              </span>
            </div>

            {submittedRfqId ? (
              <div className="p-4 sm:p-6 rounded-xl bg-[#F2F6FA] dark:bg-slate-900 border border-[#0B7BC1]/40 space-y-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#0B7BC1] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-mono font-bold text-[#0B7BC1] dark:text-[#38BDF8]">
                      RFQ LOGGED · REFERENCE ID: {submittedRfqId}
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                      Technical Dossier Ready for Partner Review
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                      Thank you, <strong className="text-slate-900 dark:text-white">{contactName}</strong> ({companyName}). Your specifications for <strong className="text-slate-900 dark:text-white">{selectedService}</strong> have been packaged. Send this dossier immediately via WhatsApp or Email to our managing partners below:
                    </p>
                  </div>
                </div>

                <div className="p-3.5 sm:p-4 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-xs space-y-1.5 text-slate-700 dark:text-slate-300 break-words">
                  <div>SERVICE: {selectedService}</div>
                  <div>MATERIAL: {selectedMaterial}</div>
                  <div>TOLERANCE: {selectedTolerance}</div>
                  <div>BATCH / VOLUME: {batchQuantity}</div>
                  <div>
                    ATTACHED DRAWINGS:{' '}
                    {uploadedFiles.length > 0
                      ? uploadedFiles.map((f) => f.name).join(', ')
                      : 'None attached'}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 pt-2">
                  <a
                    href={`https://wa.me/919429311498?text=${buildWhatsAppRfqText(
                      'Rohan J. Patel'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#0B7BC1] hover:bg-[#0966a3] text-white transition-colors shadow-sm"
                  >
                    <MessageSquare className="w-4 h-4 shrink-0" />
                    <span>Send via WhatsApp (+91 94293 11498)</span>
                  </a>

                  <a
                    href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                      `[${submittedRfqId}] RFQ: ${selectedService} - ${companyName}`
                    )}&body=${buildWhatsAppRfqText('Rahul Industries Engineering Team')}`}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#E85D2A] hover:bg-[#d1491b] text-white transition-colors shadow-sm"
                  >
                    <Mail className="w-4 h-4 shrink-0" />
                    <span>Open Pre-Filled Email Client</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmittedRfqId(null)}
                    className="px-3.5 py-2.5 rounded-xl text-xs font-mono text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                  >
                    Edit Specifications
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {errorMsg && (
                  <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/60 border border-red-300 dark:border-red-500/50 flex items-center gap-2.5 text-xs text-red-700 dark:text-red-200">
                    <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {/* Step 1: Service & Material Selectors */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      1. REQUIRED SERVICE / DIVISION *
                    </label>
                    <select
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F2F6FA] dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-base sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0B7BC1]"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      2. MATERIAL / STEEL / POLYMER GRADE *
                    </label>
                    <select
                      value={selectedMaterial}
                      onChange={(e) => setSelectedMaterial(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F2F6FA] dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-base sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0B7BC1]"
                    >
                      {MATERIAL_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Step 2: Tolerance & Quantity */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      3. CRITICAL TOLERANCE &amp; QC *
                    </label>
                    <select
                      value={selectedTolerance}
                      onChange={(e) => setSelectedTolerance(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F2F6FA] dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-base sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0B7BC1]"
                    >
                      {TOLERANCE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      4. QUANTITY / ANNUAL VOLUME
                    </label>
                    <input
                      type="text"
                      value={batchQuantity}
                      onChange={(e) => setBatchQuantity(e.target.value)}
                      placeholder="e.g., 2 Cavity Mould + 10,000 pcs/month"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F2F6FA] dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-base sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#0B7BC1]"
                    />
                  </div>
                </div>

                {/* Step 3: CAD / Blueprint Dropzone */}
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 mb-1.5">
                    <label className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-300">
                      5. ATTACH 3D CAD OR 2D ENGINEERING DRAWINGS (.STEP, .IGES, .DWG, .PDF)
                    </label>
                    <button
                      type="button"
                      onClick={handleLoadSampleCad}
                      className="text-xs font-mono font-semibold text-[#0B7BC1] dark:text-[#38BDF8] hover:underline cursor-pointer text-left"
                    >
                      + Load Sample Switchgear STEP Package
                    </button>
                  </div>

                  <label className="flex flex-col items-center justify-center p-4 sm:p-5 border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-[#0B7BC1] rounded-xl bg-[#F2F6FA]/70 dark:bg-slate-950/60 cursor-pointer transition-colors text-center">
                    <Upload className="w-6 h-6 text-[#0B7BC1] mb-2" />
                    <span className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white">
                      Click to select CAD / Blueprint files from your workstation
                    </span>
                    <span className="text-[11px] sm:text-xs font-mono text-slate-500 dark:text-slate-400 mt-1">
                      Accepted: .STEP, .STP, .IGES, .DWG, .DXF, .PDF (Max 20 MB per file)
                    </span>
                    <input
                      type="file"
                      multiple
                      accept=".step,.stp,.iges,.igs,.dwg,.dxf,.pdf,.zip"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>

                  {uploadedFiles.length > 0 && (
                    <div className="mt-3 space-y-2">
                      {uploadedFiles.map((file, idx) => (
                        <div
                          key={`${file.name}-${idx}`}
                          className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#F2F6FA] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <FileCode2 className="w-4 h-4 text-[#0B7BC1] shrink-0" />
                            <span className="font-mono font-semibold text-slate-900 dark:text-white truncate">
                              {file.name}
                            </span>
                            <span className="font-mono text-slate-500 shrink-0">({file.sizeKb})</span>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setUploadedFiles((prev) => prev.filter((_, i) => i !== idx))
                            }
                            className="text-slate-400 hover:text-red-500 p-1 cursor-pointer shrink-0"
                            aria-label="Remove file"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Step 4: Buyer Contact Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      YOUR FULL NAME *
                    </label>
                    <input
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="e.g., Rajesh Sharma (Head of Tooling)"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F2F6FA] dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-base sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#0B7BC1]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      COMPANY / OEM ORGANIZATION *
                    </label>
                    <input
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="e.g., Apex Electricals Pvt Ltd"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F2F6FA] dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-base sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#0B7BC1]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      BUSINESS EMAIL *
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="procurement@company.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F2F6FA] dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-base sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#0B7BC1]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      DIRECT PHONE / WHATSAPP NUMBER *
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98244 XXXXX"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F2F6FA] dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-base sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#0B7BC1]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    ADDITIONAL TECHNICAL NOTES (CAVITATION, HEAT TREATMENT, DELIVERY TARGET)
                  </label>
                  <textarea
                    rows={3}
                    value={technicalNotes}
                    onChange={(e) => setTechnicalNotes(e.target.value)}
                    placeholder="Specify required mould life, steel hardness (HRC), surface finish, or target dispatch date..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F2F6FA] dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#0B7BC1]"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pt-2">
                  <div className="text-xs font-mono text-slate-500 dark:text-slate-400 break-all">
                    DIRECT DISPATCH TO: {COMPANY_INFO.email}
                  </div>
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold bg-[#0B7BC1] hover:bg-[#0966a3] text-white transition-colors cursor-pointer shadow-md"
                  >
                    <Send className="w-4 h-4 shrink-0" />
                    <span>Generate &amp; Submit Technical RFQ</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right 5 Columns: Direct Partner Directory (4 Partners from Page 16 of PDF) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-6 shadow-md space-y-4">
              <div>
                <div className="text-xs font-mono font-bold text-[#0B7BC1] dark:text-[#38BDF8] mb-1">
                  OUR TEAM — CONTACT PERSONS (BROCHURE PAGE 16)
                </div>
                <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  Speak Directly With Our Four Managing Partners
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Click below to call the managing partner heading your required engineering division directly:
                </p>
              </div>

              <div className="space-y-3">
                {PARTNERS.map((partner) => (
                  <div
                    key={partner.name}
                    className="p-3.5 sm:p-4 rounded-xl bg-[#F2F6FA] dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 hover:border-[#0B7BC1] transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1.5 sm:gap-3">
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                          {partner.name}
                        </h3>
                        <div className="text-xs text-[#0B7BC1] dark:text-[#38BDF8] font-semibold mt-0.5">
                          {partner.role}
                        </div>
                        <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                          {partner.department}
                        </div>
                      </div>
                      <span className="font-mono text-xs font-bold text-slate-800 dark:text-slate-200 tabular-nums shrink-0">
                        {partner.phoneDisplay}
                      </span>
                    </div>

                    <div className="mt-3 pt-3 border-t border-slate-200/80 dark:border-slate-800/80">
                      <a
                        href={`tel:+${partner.phoneRaw}`}
                        className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-[#0B7BC1] hover:bg-[#0966a3] text-xs font-semibold text-white transition-colors shadow-xs"
                      >
                        <Phone className="w-3.5 h-3.5 shrink-0" />
                        <span>Call Direct ({partner.phoneDisplay})</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Facility Address, Operating Hours & Email Card */}
            <div className="bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-6 shadow-md space-y-4">
              <div className="text-xs font-mono font-bold text-[#E85D2A]">
                MANUFACTURING PLANT &amp; TOOL ROOM LOCATION (VADODARA, GUJARAT)
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#0B7BC1] shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    {COMPANY_INFO.name} (Est. 1995)
                  </div>
                  <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                    {COMPANY_INFO.address}
                  </div>
                  <div className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1.5">
                    Hours: {SITE_CONFIG.openingHours.display}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
                <Mail className="w-4 h-4 text-[#E85D2A] shrink-0" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-xs sm:text-sm font-mono font-semibold text-slate-900 dark:text-white hover:text-[#0B7BC1] transition-colors break-all"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* GEO / AI CITATION READY FAQ & ENTITY DISAMBIGUATION BLOCK */}
        <div className="mt-12 sm:mt-16 bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-8 shadow-sm space-y-6">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
            <div className="text-xs font-mono font-bold text-[#0B7BC1] dark:text-[#38BDF8]">
              FREQUENTLY ASKED TECHNICAL &amp; PROCUREMENT QUESTIONS (MAKARPURA GIDC, VADODARA)
            </div>
            <h2 className="text-lg sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">
              Verified Manufacturing Specifications &amp; Entity Facts
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {GEO_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="p-4 sm:p-5 rounded-xl bg-[#F2F6FA] dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 space-y-2"
              >
                <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-snug">
                  {faq.question}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
