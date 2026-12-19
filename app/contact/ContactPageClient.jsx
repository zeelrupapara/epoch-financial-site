"use client";

import FadeUp from "@/components/FadeUp";
import FinancingInquiryForm from "@/components/FinancingInquiryForm";

export default function ContactPageClient() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="bg-white pt-8 2xl:px-6 lg:px-16 md:px-12 px-4 mb-8 xl:mb-16">
        <div className="mx-auto max-w-[1600px]">
          <div
            className="relative flex min-h-[340px] flex-col justify-center rounded-2xl overflow-hidden bg-cover bg-center bg-no-repeat p-8 md:p-16 lg:p-20"
            style={{
              backgroundImage:
                'linear-gradient(rgb(11 35 65 / 75%), rgb(11 35 65 / 90%)), url("/assets/images/contact-hero.jpg")',
            }}
          >
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage:
                  "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
            />
            <div className="relative z-10 max-w-2xl flex flex-col items-start gap-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-sm text-white px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider border border-white/10">
                <span className="material-symbols-outlined" style={{ fontSize: 14 }}>mail</span>
                Get In Touch
              </span>
              <h1 className="text-white xl:text-[44px] lg:text-[36px] text-[28px] font-extrabold leading-[1.12] tracking-tight">
                Discuss a Confidential Financing Opportunity
              </h1>
              <p className="text-white/80 md:text-base text-sm max-w-2xl leading-relaxed">
                EPOCH Financial works directly with corporate executives and private equity professionals seeking institutional capital, structured credit and strategic financing solutions.
              </p>
              <p className="text-white/80 md:text-base text-sm max-w-2xl leading-relaxed">
                We welcome confidential discussions regarding corporate financing requirements, acquisitions, refinancing, working capital and commercial bridge financing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── MAIN CONTENT ── */}
      <section className="bg-white 2xl:py-20 xl:py-16 md:py-14 py-12 2xl:px-6 lg:px-16 md:px-12 px-4">
        <div className="mx-auto max-w-[1600px]">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 xl:gap-20">

            {/* Left: contact info */}
            <FadeUp>
              <div className="flex flex-col gap-8">
                <div>
                  <p className="text-primary text-[11px] font-semibold uppercase tracking-widest mb-3">Contact Us</p>
                  <h2 className="text-secondary 2xl:text-[30px] lg:text-[24px] text-[22px] font-bold leading-tight mb-4">
                    Let's Discuss Your Financing Needs
                  </h2>
                  <p className="text-body-gray text-sm leading-relaxed">
                    Whether you're exploring a new credit facility, looking to restructure existing capital, or evaluating financing options, our team is ready to help.
                  </p>
                </div>

                <div className="flex flex-col gap-4">
                  {[
                    {
                      icon: "mail",
                      label: "Email",
                      value: "reachus@epochfinancial.com",
                    },
                    {
                      icon: "phone",
                      label: "Phone",
                      value: "888-400-0170",
                    },
                    {
                      icon: "location_on",
                      label: "Office",
                      value: "3350 Riverwood Pkwy, Suite 1900\nAtlanta, Georgia 30339",
                    },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <span className="material-symbols-outlined" style={{ fontSize: 20 }}>{item.icon}</span>
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold text-body-gray/60 uppercase tracking-widest mb-0.5">{item.label}</p>
                        <p className="text-secondary font-semibold text-sm whitespace-pre-line">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </FadeUp>

            {/* Right: form */}
            <FadeUp delay={80}>
              <div className="bg-bg-alt rounded-2xl border border-border-light p-8 xl:p-10">
                <h3 className="text-secondary font-bold text-[20px] mb-1">Financing Inquiry</h3>
                <p className="text-body-gray text-sm mb-8">All inquiries are confidential. We'll get back to you within 1 business day.</p>

                <FinancingInquiryForm subject="New financing inquiry — EPOCH Financial" submitLabel="Submit Inquiry" />
              </div>
            </FadeUp>

          </div>
        </div>
      </section>
    </>
  );
}
