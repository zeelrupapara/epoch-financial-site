import Link from "next/link";
import CTABanner from "@/components/CTABanner";
import FadeUp from "@/components/FadeUp";
import { seoMetadata } from "@/lib/seo";

export const metadata = seoMetadata("/about");

const coreSolutions = [
  { icon: "receipt_long", title: "Accounts Receivable Financing", href: "/financial-services/accounts-receivable-financing" },
  { icon: "account_balance", title: "Asset-Based Lending", href: "/financial-services/asset-based-lending" },
  { icon: "auto_awesome", title: "Strategic Capital Solutions", href: "/financial-services/strategic-capital-solutions" },
  { icon: "swap_horiz", title: "Commercial Bridge Financing", href: "/financial-services/bridge-financing" },
  { icon: "domain", title: "Private Equity Portfolio Company Financing", href: "/financial-services/private-equity" },
];

export default function AboutPage() {
  return (
    <>
      {/* HERO */}
      <section className="bg-white pt-8 2xl:px-6 lg:px-16 md:px-12 px-4">
        <div className="mx-auto max-w-[1600px]">
          <div
            className="relative flex min-h-[300px] lg:min-h-[420px] flex-col justify-center rounded-2xl overflow-hidden bg-cover bg-right bg-no-repeat p-8 md:p-16 lg:p-20"
            style={{
              backgroundImage:
                'linear-gradient(rgb(11 35 65 / 75%), rgb(11 35 65 / 86%)), url("/assets/images/about-hero-glass.jpg")',
            }}
          >
            <div className="relative z-10 w-full flex flex-col items-center text-center gap-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-sm text-white px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider border border-white/10">
                <span className="material-symbols-outlined" style={{ fontSize: 14 }}>business</span>
                ABOUT US
              </span>
              <h1 className="text-white xl:text-[48px] lg:text-[36px] text-[28px] font-extrabold leading-[1.15] tracking-tight">
                About EPOCH Financial
              </h1>
              <p className="text-white/70 md:text-lg text-base max-w-2xl leading-relaxed">
                Institutional Financing Solutions
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INSTITUTIONAL FINANCING SOLUTIONS */}
      <section className="bg-white 2xl:py-20 xl:py-16 md:py-14 py-12 2xl:px-6 lg:px-16 md:px-12 px-4">
        <div className="mx-auto max-w-[1600px]">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-stretch">
            <FadeUp className="lg:col-span-2 h-full" delay={100}>
              <div className="h-full rounded-2xl bg-secondary p-8 md:p-10 lg:p-12 flex flex-col justify-between min-h-[360px]">
                <div>
                  <p className="text-primary text-[11px] font-semibold uppercase tracking-widest mb-4">Who We Are</p>
                  <h2 className="text-white 2xl:text-[30px] lg:text-[24px] md:text-[22px] text-[20px] font-bold leading-snug">
                    Institutional Financing Solutions
                  </h2>
                  <div className="w-10 h-[2px] rounded-full mt-5" style={{ background: "linear-gradient(90deg, #0DA2E7, #11375F)" }} />
                </div>
                <div className="grid grid-cols-2 gap-x-6 gap-y-8 pt-8 mt-8 border-t border-white/10">
                  <div>
                    <p className="text-white 2xl:text-[36px] text-[28px] font-extrabold leading-none mb-1">1999</p>
                    <p className="text-white/50 text-[12px] leading-snug mt-1">Established</p>
                  </div>
                  <div>
                    <p className="text-white 2xl:text-[30px] text-[24px] font-extrabold leading-none mb-1">$10M–$250M+</p>
                    <p className="text-white/50 text-[12px] leading-snug mt-1">Financing Capabilities</p>
                  </div>
                  <div>
                    <p className="text-primary 2xl:text-[30px] text-[24px] font-extrabold leading-none mb-1">Nationwide</p>
                    <p className="text-white/50 text-[12px] leading-snug mt-1">Geographic Coverage</p>
                  </div>
                  <div>
                    <p className="text-primary 2xl:text-[30px] text-[24px] font-extrabold leading-none mb-1">Institutional</p>
                    <p className="text-white/50 text-[12px] leading-snug mt-1">Capital Relationships</p>
                  </div>
                </div>
              </div>
            </FadeUp>

            <FadeUp className="lg:col-span-3 flex flex-col gap-6 justify-center" delay={80}>
              <div>
                <p className="text-primary text-[11px] font-semibold uppercase tracking-widest mb-4">Our Firm</p>
                <h2 className="text-secondary 2xl:text-[36px] lg:text-[28px] md:text-[24px] text-[22px] font-bold leading-tight mb-2">
                  Institutional Financing Solutions
                </h2>
                <div className="w-10 h-[3px] rounded-full" style={{ background: "linear-gradient(90deg, #0DA2E7, #11375F)" }} />
              </div>
              <div className="divide-y divide-border-light">
                <p className="text-body-gray md:text-base text-sm leading-relaxed pb-5">
                  Established in 1999, EPOCH Financial Group, Inc. is a commercial finance advisory firm specializing in
                  custom-structured, collateral-backed financing solutions for privately held and publicly traded
                  corporations, private equity firms, and their portfolio companies nationwide.
                </p>
                <p className="text-body-gray md:text-base text-sm leading-relaxed pt-5">
                  With financing capabilities ranging from $10 Million to $250 Million and Above, EPOCH Financial connects
                  clients with established institutional capital providers, private credit funds, and specialized non-bank
                  lenders.
                </p>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* OUR EXPERTISE */}
      <section className="bg-bg-alt 2xl:py-20 xl:py-16 md:py-14 py-12 2xl:px-6 lg:px-16 md:px-12 px-4">
        <div className="mx-auto max-w-[1600px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <FadeUp delay={80}>
                <p className="text-primary text-[11px] font-semibold uppercase tracking-widest mb-3">Our Expertise</p>
                <h2 className="text-secondary 2xl:text-[34px] lg:text-[26px] md:text-[24px] text-[22px] font-bold leading-tight mb-4">
                  Our Expertise
                </h2>
                <p className="text-body-gray text-sm md:text-base leading-relaxed mb-4">
                  We specialize in structuring and facilitating complex financing transactions tailored to the financial
                  objectives, collateral profiles, and capital requirements of our clients.
                </p>
                <p className="text-body-gray text-sm md:text-base leading-relaxed">Our core financing solutions include:</p>
              </FadeUp>
            </div>
            <div className="lg:col-span-7">
              <div className="flex flex-col gap-3">
                {coreSolutions.map((item, i) => (
                  <FadeUp key={item.title} delay={i * 50}>
                    <Link
                      href={item.href}
                      className="group flex items-center gap-4 rounded-xl border border-border-light bg-white px-5 py-4 hover:border-primary/40 hover:shadow-md transition-all duration-200"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <span className="material-symbols-outlined" style={{ fontSize: 22 }}>{item.icon}</span>
                      </span>
                      <span className="text-secondary font-semibold text-sm md:text-base group-hover:text-primary transition-colors">{item.title}</span>
                      <span className="material-symbols-outlined text-primary/40 ml-auto group-hover:text-primary transition-colors" style={{ fontSize: 18 }}>arrow_forward</span>
                    </Link>
                  </FadeUp>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR APPROACH + OUR COMMITMENT */}
      <section className="bg-white 2xl:py-20 xl:py-16 md:py-14 py-12 2xl:px-6 lg:px-16 md:px-12 px-4">
        <div className="mx-auto max-w-[1600px]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FadeUp delay={80}>
              <div className="flex flex-col gap-4 rounded-2xl border border-border-light bg-white p-8 md:p-10 h-full">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <span className="material-symbols-outlined" style={{ fontSize: 26 }}>tune</span>
                </div>
                <h2 className="text-secondary 2xl:text-[28px] lg:text-[24px] text-[22px] font-bold leading-tight">Our Approach</h2>
                <p className="text-body-gray text-sm md:text-base leading-relaxed">
                  We work directly with CEOs, CFOs, corporate treasurers, and private equity professionals to evaluate
                  capital requirements, identify appropriate financing structures, and facilitate transaction execution.
                </p>
                <p className="text-body-gray text-sm md:text-base leading-relaxed">
                  Our established relationships with institutional capital providers allow us to identify financing
                  solutions aligned with each client&apos;s strategic and financial objectives.
                </p>
              </div>
            </FadeUp>
            <FadeUp delay={160}>
              <div className="flex flex-col gap-4 rounded-2xl border border-border-light bg-white p-8 md:p-10 h-full">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <span className="material-symbols-outlined" style={{ fontSize: 26 }}>handshake</span>
                </div>
                <h2 className="text-secondary 2xl:text-[28px] lg:text-[24px] text-[22px] font-bold leading-tight">Our Commitment</h2>
                <p className="text-body-gray text-sm md:text-base leading-relaxed">
                  Since 1999, EPOCH Financial has been committed to professionalism, integrity, confidentiality, and
                  developing long-term relationships with our clients and capital partners.
                </p>
                <p className="text-body-gray text-sm md:text-base leading-relaxed">
                  Our objective is to deliver strategically aligned financing solutions that support liquidity,
                  acquisitions, recapitalizations, corporate growth, and other complex capital requirements.
                </p>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <CTABanner
        title="Nationwide Reach. Institutional Relationships. Strategic Execution."
        description="EPOCH Financial brings together decades of experience, established capital relationships, and specialized financing expertise to help corporations navigate an increasingly complex capital marketplace."
        buttonText="Discuss a Financing Opportunity"
        bgImage="/assets/images/cta-bg-new.jpg"
      />
    </>
  );
}
