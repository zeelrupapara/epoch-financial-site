import Link from "next/link";
import FadeUp from "@/components/FadeUp";
import CTABanner from "@/components/CTABanner";
import JsonLd from "@/components/JsonLd";
import { engagements } from "@/lib/engagements";
import { seoMetadata } from "@/lib/seo";

export const metadata = seoMetadata("/transactions");

export default function TransactionsPage() {
  return (
    <>
      <JsonLd route="/transactions" />
      {/* HERO */}
      <section className="bg-white pt-8 2xl:px-6 lg:px-16 md:px-12 px-4">
        <div className="mx-auto max-w-[1600px]">
          <div
            className="relative flex min-h-[340px] flex-col justify-center rounded-2xl overflow-hidden bg-cover bg-center bg-no-repeat p-8 md:p-16 lg:p-20"
            style={{ backgroundImage: 'linear-gradient(rgb(11 35 65 / 75%), rgb(11 35 65 / 88%)), url("/assets/images/cta-bg-new.jpg")' }}
          >
            <div className="relative z-10 max-w-3xl flex flex-col items-start gap-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-sm text-white px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider border border-white/10">
                <span className="material-symbols-outlined" style={{ fontSize: 14 }}>handshake</span>
                REPRESENTATIVE TRANSACTIONS
              </span>
              <h1 className="text-white xl:text-[48px] lg:text-[36px] text-[28px] font-extrabold leading-[1.15] tracking-tight">
                Transactions
              </h1>
              <p className="text-white/80 md:text-base text-sm max-w-2xl leading-relaxed">
                Representative financing engagements facilitated by EPOCH Financial across asset-based lending, lines of credit, equipment financing, and bridge capital.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* GRID */}
      <section className="bg-white 2xl:py-20 xl:py-16 md:py-14 py-12 2xl:px-6 lg:px-16 md:px-12 px-4">
        <div className="mx-auto max-w-[1600px]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {engagements.map((deal, i) => (
              <FadeUp key={`${deal.amount}-${deal.industry}`} delay={(i % 4) * 80}>
                <div className="group flex flex-col h-full rounded-2xl border border-border-light bg-white p-7 md:p-8 hover:border-primary/40 hover:shadow-xl transition-all duration-300 relative overflow-hidden">
                  <div className="absolute top-0 left-0 h-1.5 w-16 bg-primary rounded-br-lg" />
                  <span className="inline-flex w-fit items-center rounded-full bg-primary/10 text-primary px-3 py-1 text-[10px] font-semibold uppercase tracking-wider mb-6">
                    {deal.type}
                  </span>
                  <div className="text-secondary 2xl:text-[44px] xl:text-[40px] text-[34px] font-extrabold leading-none mb-3 tracking-tight group-hover:text-primary transition-colors">
                    {deal.amount}
                  </div>
                  <p className="text-body-gray/60 text-[11px] font-semibold uppercase tracking-wider mb-4">Total Facility</p>
                  <p className="text-body-gray text-sm leading-relaxed mb-8 flex-1">{deal.industry}</p>
                  <Link href="/contact" className="inline-flex items-center gap-2 text-primary font-semibold text-sm group-hover:gap-3 transition-all">
                    Discuss a similar opportunity
                    <span className="material-symbols-outlined" style={{ fontSize: 16 }}>arrow_forward</span>
                  </Link>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Discuss a Confidential Financing Opportunity"
        description="EPOCH Financial works directly with corporate executives and private equity professionals seeking institutional capital, structured credit and strategic financing solutions."
        buttonText="Discuss a Financing Opportunity"
      />
    </>
  );
}
