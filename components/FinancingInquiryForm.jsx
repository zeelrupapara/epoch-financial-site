"use client";

import { useState, useEffect } from "react";
import { submitContactForm } from "@/lib/submitContactForm";
import Turnstile from "@/components/Turnstile";
import HoneypotField from "@/components/HoneypotField";

export const FINANCING_AMOUNTS = [
  "$10M to $25M",
  "$25M to $50M",
  "$50M to $100M",
  "$100M to $250M",
  "$250M to $500M",
  "$500M+",
];

export const FINANCING_TYPES = [
  "Accounts Receivable Financing",
  "Asset-Based Lending",
  "Strategic Capital Solutions",
  "Commercial Bridge Financing",
  "Senior Secured Private Credit",
  "Other",
];

const EMPTY = {
  companyName: "",
  contactName: "",
  title: "",
  email: "",
  phone: "",
  website: "",
  annualRevenue: "",
  financingAmount: "",
  financingType: "",
  outstandingReceivables: "",
  purpose: "",
  fundingTimeframe: "",
};

// One financing inquiry form for the whole site. `compact` tightens spacing for
// hero side cards; `extra` merges hidden context (service area, page) into the
// payload; `defaultType` preselects the financing type on service pages.
export default function FinancingInquiryForm({
  subject = "New financing inquiry — EPOCH Financial",
  defaultType = "",
  extra = {},
  compact = false,
  submitLabel = "Submit Financing Inquiry",
  thankYou = "Your inquiry has been received. A member of our team will be in touch shortly to discuss your financing opportunity.",
}) {
  const [form, setForm] = useState({ ...EMPTY, financingType: defaultType });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [captchaToken, setCaptchaToken] = useState("");
  const [captchaReset, setCaptchaReset] = useState(0);
  const [honeypot, setHoneypot] = useState("");
  const [startedAt, setStartedAt] = useState(0);
  useEffect(() => {
    setStartedAt(Date.now());
  }, []);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!captchaToken) {
      setError("Please complete the CAPTCHA before submitting.");
      return;
    }
    setSubmitting(true);
    try {
      await submitContactForm(
        { ...form, ...extra },
        { subject, replyTo: form.email, captchaToken, honeypot, startedAt }
      );
      setSubmitted(true);
    } catch (err) {
      setCaptchaReset((n) => n + 1);
      setError(
        err?.message && err.message !== "Submission failed"
          ? err.message
          : "Sorry, your inquiry couldn't be sent. Please try again or email reachus@epochfinancial.com."
      );
    } finally {
      setSubmitting(false);
    }
  }

  const labelCls = compact
    ? "text-[13px] font-semibold text-secondary"
    : "text-sm font-semibold text-secondary";
  const inputCls = compact
    ? "rounded-lg border border-border-light px-3.5 py-2.5 text-sm text-secondary placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all bg-white"
    : "rounded-xl border border-border-light bg-white px-4 py-3 text-sm text-secondary placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all";
  const fieldCls = compact ? "flex flex-col gap-1" : "flex flex-col gap-1.5";
  const gridCls = compact
    ? "grid grid-cols-1 sm:grid-cols-2 gap-3.5"
    : "grid grid-cols-1 md:grid-cols-2 gap-5";
  const spanCls = compact ? "sm:col-span-2" : "md:col-span-2";

  if (submitted) {
    return (
      <div className={`flex flex-col items-center justify-center ${compact ? "py-12 gap-3" : "py-16 gap-4"} text-center`}>
        <div className={`flex ${compact ? "h-14 w-14" : "h-16 w-16"} items-center justify-center rounded-full bg-primary/10`}>
          <span className="material-symbols-outlined text-primary" style={{ fontSize: compact ? 32 : 36 }}>check_circle</span>
        </div>
        <h3 className={`text-secondary ${compact ? "text-xl" : "text-2xl"} font-bold`}>Thank You</h3>
        <p className={`text-body-gray ${compact ? "text-sm max-w-xs" : "max-w-md"}`}>{thankYou}</p>
      </div>
    );
  }

  const req = <span className="text-primary">*</span>;

  return (
    <form onSubmit={handleSubmit} className={gridCls}>
      <div className={fieldCls}>
        <label className={labelCls} htmlFor="fi-companyName">Company Name {req}</label>
        <input id="fi-companyName" type="text" name="companyName" required value={form.companyName} onChange={handleChange} placeholder="Your company name" className={inputCls} />
      </div>
      <div className={fieldCls}>
        <label className={labelCls} htmlFor="fi-website">Company Website</label>
        <input id="fi-website" type="url" name="website" value={form.website} onChange={handleChange} placeholder="https://www.company.com" className={inputCls} />
      </div>
      <div className={fieldCls}>
        <label className={labelCls} htmlFor="fi-contactName">Contact Name {req}</label>
        <input id="fi-contactName" type="text" name="contactName" required value={form.contactName} onChange={handleChange} placeholder="Your full name" className={inputCls} />
      </div>
      <div className={fieldCls}>
        <label className={labelCls} htmlFor="fi-title">Title {req}</label>
        <input id="fi-title" type="text" name="title" required value={form.title} onChange={handleChange} placeholder="CFO, Treasurer, Managing Partner" className={inputCls} />
      </div>
      <div className={fieldCls}>
        <label className={labelCls} htmlFor="fi-email">Business Email {req}</label>
        <input id="fi-email" type="email" name="email" required value={form.email} onChange={handleChange} placeholder="you@company.com" className={inputCls} />
      </div>
      <div className={fieldCls}>
        <label className={labelCls} htmlFor="fi-phone">Telephone Number {req}</label>
        <input id="fi-phone" type="tel" name="phone" required value={form.phone} onChange={handleChange} placeholder="+1 (555) 000-0000" className={inputCls} />
      </div>
      <div className={fieldCls}>
        <label className={labelCls} htmlFor="fi-annualRevenue">Annual Revenue {req}</label>
        <input id="fi-annualRevenue" type="text" name="annualRevenue" required value={form.annualRevenue} onChange={handleChange} placeholder="e.g. $150M" className={inputCls} />
      </div>
      <div className={fieldCls}>
        <label className={labelCls} htmlFor="fi-financingAmount">Financing Amount Requested {req}</label>
        <select id="fi-financingAmount" name="financingAmount" required value={form.financingAmount} onChange={handleChange} className={inputCls}>
          <option value="">Select an amount</option>
          {FINANCING_AMOUNTS.map((a) => (
            <option key={a} value={a}>{a}</option>
          ))}
        </select>
      </div>
      <div className={fieldCls}>
        <label className={labelCls} htmlFor="fi-financingType">Financing Type {req}</label>
        <select id="fi-financingType" name="financingType" required value={form.financingType} onChange={handleChange} className={inputCls}>
          <option value="">Select a financing type</option>
          {FINANCING_TYPES.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>
      <div className={fieldCls}>
        <label className={labelCls} htmlFor="fi-outstandingReceivables">Outstanding Accounts Receivable</label>
        <input id="fi-outstandingReceivables" type="text" name="outstandingReceivables" value={form.outstandingReceivables} onChange={handleChange} placeholder="Where applicable, e.g. $40M" className={inputCls} />
      </div>
      <div className={fieldCls}>
        <label className={labelCls} htmlFor="fi-fundingTimeframe">Anticipated Funding Timeframe {req}</label>
        <input id="fi-fundingTimeframe" type="text" name="fundingTimeframe" required value={form.fundingTimeframe} onChange={handleChange} placeholder="e.g. 60 to 90 days" className={inputCls} />
      </div>
      <div className={`${fieldCls} ${spanCls}`}>
        <label className={labelCls} htmlFor="fi-purpose">Purpose of Financing {req}</label>
        <textarea id="fi-purpose" name="purpose" required value={form.purpose} onChange={handleChange} rows={compact ? 3 : 4} placeholder="Acquisition, refinancing, recapitalization, working capital, expansion..." className={inputCls + " resize-none"} />
      </div>
      <div className={spanCls}>
        {error && <p className="text-red-600 text-sm mb-3">{error}</p>}
        <HoneypotField value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
        <Turnstile onVerify={setCaptchaToken} resetKey={captchaReset} className="mb-4" />
        <button
          type="submit"
          disabled={submitting || !captchaToken}
          className={`${compact ? "w-full px-6 py-3" : "px-8 py-3.5"} rounded-full bg-primary text-[15px] font-semibold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl hover:bg-[#0b8fcc] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:bg-primary`}
        >
          {submitting ? "Sending…" : submitLabel}
        </button>
      </div>
    </form>
  );
}
