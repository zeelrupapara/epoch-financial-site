import Link from "next/link";
import FadeUp from "@/components/FadeUp";
import CTABanner from "@/components/CTABanner";
import { seoMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

export const metadata = seoMetadata("/financial-services/private-equity");

const capabilities = [
  "Platform and add-on acquisitions",
  "Portfolio company working capital",
  "Asset-based revolving credit facilities",
  "Debt refinancing",
  "Recapitalizations",
  "Corporate expansion",
  "Transitional and bridge financing",
];

export default function PrivateEquityPage() {
  return (
    <>
      <JsonLd route="/financial-services/private-equity" />
      {/* ─── HERO ─── */}
      <section className="bg-white pt-8 2xl:px-6 lg:px-16 md:px-12 px-4">
        <div className="mx-auto max-w-[1600px]">
          <div
            className="relative flex min-h-[420px] flex-col justify-center rounded-2xl overflow-hidden bg-cover bg-center bg-no-repeat p-8 md:p-16 lg:p-20"
            style={{
              backgroundImage:
                'linear-gradient(rgb(11 35 65 / 72%), rgb(11 35 65 / 88%)), url("/assets/images/businesscreditsolution.jfif")',
            }}
          >
            <div className="relative z-10 max-w-3xl flex flex-col items-start gap-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-sm text-white px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider border border-white/10">
                <span className="material-symbols-outlined" style={{ fontSize: 14 }}>domain</span>
                PRIVATE EQUITY
              </span>
              <h1 className="text-white xl:text-[48px] lg:text-[36px] text-[28px] font-extrabold leading-[1.15] tracking-tight">
                Private Equity Financing
              </h1>
              <p className="text-white xl:text-[26px] lg:text-[22px] text-[18px] font-semibold leading-tight">
                $10 Million to $250 Million and Above
              </p>
              <p className="text-primary text-[13px] font-semibold uppercase tracking-widest">
                Institutional Financing Solutions for Private Equity
              </p>
              <p className="text-white/80 md:text-base text-sm leading-relaxed">
                EPOCH Financial arranges customized institutional debt financing solutions for private equity firms and their portfolio companies nationwide.
              </p>
              <p className="text-white/80 md:text-base text-sm leading-relaxed">
                Through established relationships with institutional capital providers, private credit funds, and specialized non-bank lenders, EPOCH Financial facilitates complex financing transactions supporting acquisitions, leveraged buyouts, recapitalizations, refinancing, portfolio company growth, and corporate restructuring.
              </p>
              <Link
                href="/contact"
                className="rounded-full bg-primary px-4 sm:px-8 py-2.5 sm:py-3.5 sm:text-[15px] text-[14px] font-semibold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl hover:bg-[#0b8fcc]"
              >
                Discuss a Financing Opportunity
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CAPABILITIES ─── */}
      <section className="bg-white 2xl:py-20 xl:py-16 md:py-14 py-12 2xl:px-6 lg:px-16 md:px-12 px-4">
        <div className="mx-auto max-w-[1600px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <FadeUp delay={80}>
                <p className="text-primary text-[11px] font-semibold uppercase tracking-widest mb-3">Financing Capabilities</p>
                <h2 className="text-secondary 2xl:text-[34px] lg:text-[26px] md:text-[24px] text-[22px] font-bold leading-tight mb-4">
                  Our Financing Capabilities Include
                </h2>
                <p className="text-body-gray text-sm md:text-base leading-relaxed">
                  We facilitate financing structures aligned with the strategic, operational and financial objectives of private equity sponsors and their portfolio companies.
                </p>
              </FadeUp>
            </div>
            <div className="lg:col-span-7">
              <div className="flex flex-col gap-3">
                {capabilities.map((item, i) => (
                  <FadeUp key={item} delay={i * 50}>
                    <div className="flex items-center gap-4 rounded-xl border border-border-light bg-bg-alt px-5 py-4">
                      <span className="material-symbols-outlined text-primary" style={{ fontSize: 20 }}>check_circle</span>
                      <span className="text-secondary font-semibold text-sm md:text-base">{item}</span>
                    </div>
                  </FadeUp>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <CTABanner
        title="Discuss a Confidential Financing Opportunity"
        description="EPOCH Financial works directly with corporate executives and private equity professionals seeking institutional capital, structured credit and strategic financing solutions."
        buttonText="Discuss a Financing Opportunity"
      />
    </>
  );
}
