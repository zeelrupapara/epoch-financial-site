import Link from "next/link";
import FAQSection from "@/components/FAQSection";
import ProcessSteps from "@/components/ProcessSteps";
import FadeUp from "@/components/FadeUp";
import FinancingInquiryForm from "@/components/FinancingInquiryForm";
import { seoMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

export const metadata = seoMetadata("/financial-services/accounts-receivable-financing");

const RANGE = "$10 Million to $150 Million and Above";

const solutions = [
  { icon: "autorenew", title: "Accounts Receivable Revolving Credit Facilities" },
  { icon: "receipt_long", title: "Accounts Receivable Factoring" },
  { icon: "menu_book", title: "Ledgered Lines of Credit" },
  { icon: "verified_user", title: "Senior Secured Receivables Financing" },
  { icon: "account_tree", title: "Structured Receivables Financing" },
];

const benefits = [
  "Enhance corporate liquidity and working capital.",
  "Access capital secured by commercial receivables.",
  "Support acquisitions and corporate expansion.",
  "Increase borrowing availability as eligible receivables grow.",
  "Preserve existing equity ownership.",
  "Improve cash flow management and financial flexibility.",
  "Reduce reliance on traditional bank financing.",
  "Support refinancing and corporate restructuring initiatives.",
];

const companiesWeServe = [
  { icon: "business", title: "Privately Held Corporations" },
  { icon: "apartment", title: "Publicly Traded Corporations" },
  { icon: "domain", title: "Private Equity Portfolio Companies" },
  { icon: "public", title: "Multinational Corporations" },
  { icon: "trending_up", title: "Companies Undergoing Rapid Growth" },
  { icon: "restart_alt", title: "Companies Undergoing Financial Restructuring" },
];

const considerations = [
  "Accounts receivable balances and aging",
  "Customer creditworthiness",
  "Customer concentration",
  "Historical payment performance",
  "Existing debt and collateral obligations",
  "Financial reporting and operating performance",
  "Requested facility size and financing objectives",
];

const industries = [
  { icon: "business_center", name: "Business Services", href: "/industries/business-services" },
  { icon: "local_hospital", name: "Healthcare", href: "/industries/healthcare-financing" },
  { icon: "memory", name: "Technology & Software", href: "/industries/technology-financing" },
  { icon: "shopping_bag", name: "Consumer Products", href: "/industries/cpg-financing" },
  { icon: "precision_manufacturing", name: "Industrials & Manufacturing", href: "/industries/manufacturing-financing" },
  { icon: "local_shipping", name: "Distribution & Logistics", href: "/industries/distribution-logistics-financing" },
  { icon: "account_balance_wallet", name: "Financial Services", href: "/industries/financial-services" },
  { icon: "cell_tower", name: "Media & Telecommunications", href: "/industries/media-telecommunications-financing" },
  { icon: "oil_barrel", name: "Oil & Gas", href: "/industries/oil-gas-financing" },
  { icon: "directions_bus", name: "Transportation & Freight", href: "/industries/transportation-freight-financing" },
  { icon: "school", name: "Education Services", href: "/industries/education-services" },
  { icon: "assured_workload", name: "Government Contracting", href: "/industries/government-contract-financing" },
  { icon: "construction", name: "Construction", href: "/industries/commercial-construction-financing" },
  { icon: "bolt", name: "Energy & Infrastructure", href: "/industries/energy-infrastructure-financing" },
];

const processSteps = [
  { title: "Transaction Evaluation", description: "Review the company's financial position, receivables portfolio, existing financing arrangements, and capital requirements." },
  { title: "Facility Structuring", description: "Identify financing structures aligned with collateral quality, borrowing requirements, and corporate objectives." },
  { title: "Institutional Capital Placement", description: "Identify appropriate institutional capital providers and facilitate the financing proposal process." },
  { title: "Underwriting and Due Diligence", description: "Coordinate with capital providers and company management throughout the underwriting and collateral evaluation process." },
  { title: "Transaction Execution", description: "Facilitate negotiations, documentation, and transaction closing." },
];

const faqs = {
  intro: "Everything you need to know about our accounts receivable financing solutions. Can't find what you're looking for? Contact our team.",
  items: [
    { question: "What types of receivables qualify for financing?", answer: "Eligible receivables generally include invoices issued to creditworthy commercial or institutional customers with verifiable payment obligations. Qualification depends on obligor strength, payment history, invoice aging, and overall portfolio diversification." },
    { question: "How much capital can companies access through receivable financing?", answer: "Facility size depends on receivable volume, obligor credit quality, and portfolio performance. EPOCH Financial arranges facilities from $10 million to $150 million and above. Borrowing capacity increases as receivable balances grow, creating scalable liquidity aligned with revenue generation." },
    { question: "How is borrowing capacity determined?", answer: "Borrowing availability is calculated using a borrowing base formula applied to eligible receivables. Advance rates depend on customer credit quality, payment history, aging, and concentration. This structure ensures financing aligns directly with collateral performance and receivable stability." },
    { question: "How does receivable financing differ from traditional bank lending?", answer: "Receivable financing focuses primarily on collateral quality rather than enterprise valuation or cash flow alone. This allows companies to access larger and more flexible credit facilities, particularly when traditional bank capacity becomes constrained due to growth, acquisitions, or structural complexity." },
    { question: "How quickly can a receivable financing facility be implemented?", answer: "Implementation timelines depend on portfolio size, reporting quality, and transaction complexity. Facilities typically close within several weeks once underwriting, collateral review, and documentation are completed." },
  ],
};

export default function ARFinancingPage() {
  return (
    <>
      <JsonLd route="/financial-services/accounts-receivable-financing" />
      {/* HERO */}
      <section className="bg-white pt-8 2xl:px-6 lg:px-16 md:px-12 px-4">
        <div className="mx-auto max-w-[1600px]">
          <div
            className="relative flex min-h-[420px] flex-col justify-center rounded-2xl overflow-hidden bg-cover bg-center bg-no-repeat p-8 md:p-16 lg:p-20"
            style={{
              backgroundImage: 'linear-gradient(rgb(11 35 65 / 72%), rgb(11 35 65 / 88%)), url("/assets/images/accountreciveble.jfif")',
            }}
          >
            <div className="relative z-10 max-w-2xl flex flex-col items-start gap-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-sm text-white px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider border border-white/10">
                <span className="material-symbols-outlined" style={{ fontSize: 14 }}>receipt_long</span>
                ACCOUNTS RECEIVABLE FINANCING
              </span>
              <h1 className="text-white xl:text-[48px] lg:text-[36px] text-[28px] font-extrabold leading-[1.15] tracking-tight">
                Accounts Receivable Financing
              </h1>
              <p className="text-white xl:text-[26px] lg:text-[22px] text-[18px] font-semibold leading-tight">{RANGE}</p>
              <p className="text-primary text-[13px] font-semibold uppercase tracking-widest">Institutional Receivables Financing Solutions</p>
              <p className="text-white/80 md:text-base text-sm max-w-2xl leading-relaxed">
                EPOCH Financial arranges institutional accounts receivable financing solutions designed to enhance corporate liquidity, optimize working capital, and support strategic financial objectives.
              </p>
              <p className="text-white/80 md:text-base text-sm max-w-2xl leading-relaxed">
                We work directly with privately held and publicly traded corporations, private equity firms, and their portfolio companies nationwide to structure financing facilities aligned with their receivables portfolios and capital requirements.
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

      {/* STRUCTURED RECEIVABLES FINANCING SOLUTIONS */}
      <section className="bg-white 2xl:py-20 xl:py-16 md:py-14 py-12 2xl:px-6 lg:px-16 md:px-12 px-4">
        <div className="mx-auto max-w-[1600px]">
          <FadeUp className="pb-12 border-b border-border-light">
            <p className="text-primary text-[11px] font-semibold uppercase tracking-widest mb-3">Our Solutions</p>
            <h2 className="text-secondary 2xl:text-[36px] lg:text-[28px] md:text-[24px] text-[22px] font-bold leading-tight mb-4">
              Structured Receivables<br />Financing Solutions
            </h2>
            <p className="text-body-gray md:text-[15px] text-sm max-w-2xl leading-relaxed">
              EPOCH Financial specializes in arranging customized receivables financing facilities through institutional capital providers, private credit funds, and specialized non-bank lenders. Our financing solutions include:
            </p>
          </FadeUp>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-5 pt-12">
            {solutions.map((item, i) => (
              <FadeUp key={item.title} delay={i * 70}>
                <div className="group flex items-center gap-4 rounded-2xl border border-border-light bg-white p-6 h-full hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <span className="material-symbols-outlined" style={{ fontSize: 24 }}>{item.icon}</span>
                  </span>
                  <h3 className="text-secondary text-[15px] font-bold leading-snug group-hover:text-primary transition-colors duration-200">{item.title}</h3>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* FINANCING CAPABILITIES */}
      <section className="bg-secondary 2xl:py-20 xl:py-16 md:py-14 py-12 2xl:px-6 lg:px-16 md:px-12 px-4">
        <div className="mx-auto max-w-[1600px]">
          <FadeUp className="text-center max-w-3xl mx-auto">
            <p className="text-primary text-[11px] font-semibold uppercase tracking-widest mb-3">Financing Capabilities</p>
            <h2 className="text-white 2xl:text-[40px] lg:text-[32px] md:text-[26px] text-[24px] font-extrabold leading-tight mb-6">{RANGE}</h2>
            <p className="text-white/70 md:text-base text-sm leading-relaxed">
              Facility size and borrowing availability are determined by eligible receivables, customer credit quality, collateral performance, and transaction structure.
            </p>
            <p className="text-white/70 md:text-base text-sm leading-relaxed mt-4">
              Larger and more complex transactions may be considered through customized institutional financing structures.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="bg-white 2xl:py-20 xl:py-16 md:py-14 py-12 2xl:px-6 lg:px-16 md:px-12 px-4">
        <div className="mx-auto max-w-[1600px]">
          <FadeUp className="mb-12">
            <p className="text-primary text-[11px] font-semibold uppercase tracking-widest mb-3">Key Benefits</p>
            <h2 className="text-secondary 2xl:text-[36px] lg:text-[28px] md:text-[24px] text-[22px] font-bold leading-tight">
              Benefits of Accounts<br />Receivable Financing
            </h2>
          </FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-2 md:divide-x divide-border-light">
            <div className="divide-y divide-border-light md:pr-10">
              {benefits.slice(0, 4).map((b, i) => (
                <FadeUp key={b} delay={i * 80} className="group py-6 first:pt-0">
                  <div className="w-8 h-[2px] rounded-full mb-3" style={{ background: "linear-gradient(90deg, #0DA2E7, #11375F)" }} />
                  <h3 className="text-secondary lg:text-[17px] text-[16px] font-bold leading-snug group-hover:text-primary transition-colors duration-200">{b}</h3>
                </FadeUp>
              ))}
            </div>
            <div className="divide-y divide-border-light md:pl-10 border-t md:border-t-0 border-border-light">
              {benefits.slice(4).map((b, i) => (
                <FadeUp key={b} delay={(i + 4) * 80} className="group py-6 first:pt-0 md:first:pt-6">
                  <div className="w-8 h-[2px] rounded-full mb-3" style={{ background: "linear-gradient(90deg, #0DA2E7, #11375F)" }} />
                  <h3 className="text-secondary lg:text-[17px] text-[16px] font-bold leading-snug group-hover:text-primary transition-colors duration-200">{b}</h3>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* COMPANIES WE SERVE + FINANCING CONSIDERATIONS */}
      <section className="bg-bg-alt 2xl:py-20 xl:py-16 md:py-14 py-12 2xl:px-6 lg:px-16 md:px-12 px-4">
        <div className="mx-auto max-w-[1600px]">
          <FadeUp>
            <div className="flex flex-col lg:flex-row gap-0 rounded-2xl overflow-hidden shadow-xl">
              <div className="lg:w-[36%] shrink-0 bg-secondary flex flex-col justify-between p-8 md:p-10 lg:p-12">
                <div>
                  <p className="text-primary text-[11px] font-semibold uppercase tracking-widest mb-4">Companies We Serve</p>
                  <h2 className="text-white 2xl:text-[34px] lg:text-[26px] md:text-[24px] text-[22px] font-bold leading-tight mb-5">
                    Companies We Serve
                  </h2>
                  <p className="text-white/60 md:text-base text-sm leading-relaxed">
                    Our receivables financing solutions are designed for:
                  </p>
                </div>
                <div className="mt-10 pt-8 border-t border-white/10">
                  <p className="text-white/40 text-xs uppercase tracking-widest mb-2">Financing Capabilities</p>
                  <p className="text-white text-2xl font-extrabold">$10M–$150M+</p>
                  <p className="text-white/50 text-sm mt-1">Nationwide Financing Capabilities</p>
                </div>
              </div>
              <div className="lg:w-[64%] bg-white divide-y divide-border-light">
                {companiesWeServe.map((card, i) => (
                  <div key={card.title} className="flex items-center gap-5 px-8 md:px-10 py-6 group hover:bg-primary/[0.03] transition-colors duration-200">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-secondary group-hover:bg-primary/10 group-hover:text-primary transition-colors duration-200" style={{ background: "rgba(17,55,95,0.07)" }}>
                      <span className="material-symbols-outlined" style={{ fontSize: 20 }}>{card.icon}</span>
                    </div>
                    <h3 className="flex-1 lg:text-xl md:text-lg text-base font-bold text-secondary">{card.title}</h3>
                    <span className="text-[13px] font-bold text-primary/30 tabular-nums shrink-0 select-none">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-16">
            <div className="lg:col-span-5">
              <FadeUp delay={80}>
                <p className="text-primary text-[11px] font-semibold uppercase tracking-widest mb-3">Financing Considerations</p>
                <h2 className="text-secondary 2xl:text-[34px] lg:text-[26px] md:text-[24px] text-[22px] font-bold leading-tight mb-4">
                  Financing Considerations
                </h2>
                <p className="text-body-gray text-sm md:text-base leading-relaxed">
                  Each transaction is evaluated based on its individual characteristics, including:
                </p>
              </FadeUp>
            </div>
            <div className="lg:col-span-7">
              <div className="flex flex-col gap-3">
                {considerations.map((item, i) => (
                  <FadeUp key={item} delay={i * 50}>
                    <div className="flex items-center gap-4 rounded-xl border border-border-light bg-white px-5 py-4">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-white text-sm font-bold">{i + 1}</span>
                      <span className="text-secondary font-semibold text-sm md:text-base">{item}</span>
                    </div>
                  </FadeUp>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="bg-white 2xl:py-20 xl:py-16 md:py-14 py-12 2xl:px-6 lg:px-16 md:px-12 px-4">
        <div className="mx-auto max-w-[1600px]">
          <FadeUp className="text-center max-w-3xl mx-auto mb-10">
            <p className="text-primary text-[11px] font-semibold uppercase tracking-widest mb-3">Industries We Serve</p>
            <h2 className="text-secondary 2xl:text-[36px] lg:text-[28px] md:text-[24px] text-[22px] font-bold leading-tight mb-4">
              Industries We Serve
            </h2>
            <p className="text-body-gray md:text-base text-sm leading-relaxed">
              EPOCH Financial arranges accounts receivable financing across a diverse range of industries nationwide, including:
            </p>
          </FadeUp>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4">
            {industries.map((item, i) => (
              <FadeUp key={item.name} delay={i * 40}>
                <Link href={item.href} className="flex flex-col items-center text-center gap-3 p-5 rounded-xl bg-bg-alt border border-border-light hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 h-full">
                  <span className="material-symbols-outlined text-primary" style={{ fontSize: 28 }}>{item.icon}</span>
                  <span className="text-secondary font-medium text-[13px] leading-snug">{item.name}</span>
                </Link>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <ProcessSteps
        title="Our Financing Process"
        description="From transaction evaluation to closing, EPOCH Financial coordinates each stage of the accounts receivable financing process."
        steps={processSteps}
      />

      {/* WHY EPOCH */}
      <section className="bg-white 2xl:py-20 xl:py-16 md:py-14 py-12 2xl:px-6 lg:px-16 md:px-12 px-4">
        <div className="mx-auto max-w-[1600px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <FadeUp>
                <span className="inline-block text-primary text-[11px] font-semibold uppercase tracking-widest mb-4">Our Advantage</span>
                <h2 className="text-secondary 2xl:text-[36px] lg:text-[30px] md:text-[26px] text-[22px] font-bold leading-tight mb-5">
                  Why EPOCH Financial?
                </h2>
                <div className="w-12 h-1 bg-primary rounded-full" />
              </FadeUp>
            </div>
            <div className="lg:col-span-7 flex flex-col gap-5">
              <FadeUp delay={100}>
                <p className="text-body-gray md:text-base text-sm leading-relaxed">
                  Established in 1999, EPOCH Financial brings decades of commercial finance advisory experience, established institutional capital relationships, and specialized expertise in complex receivables financing transactions.
                </p>
              </FadeUp>
              <FadeUp delay={160}>
                <p className="text-body-gray md:text-base text-sm leading-relaxed">
                  We work directly with CEOs, CFOs, corporate treasurers, and private equity professionals to identify financing solutions aligned with their strategic financial objectives.
                </p>
              </FadeUp>
            </div>
          </div>
        </div>
      </section>

      {/* DISCUSS YOUR FINANCING REQUIREMENTS */}
      <section id="discuss" className="bg-bg-alt 2xl:py-20 xl:py-16 md:py-14 py-12 2xl:px-6 lg:px-16 md:px-12 px-4">
        <div className="mx-auto max-w-[1600px]">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">
            <FadeUp className="lg:w-[38%] shrink-0">
              <p className="text-primary text-[11px] font-semibold uppercase tracking-widest mb-4">Get In Touch</p>
              <h2 className="text-secondary 2xl:text-[34px] lg:text-[28px] md:text-[24px] text-[22px] font-bold leading-tight mb-5">
                Discuss Your Financing Requirements
              </h2>
              <p className="text-body-gray md:text-base text-sm leading-relaxed mb-6">
                Connect with EPOCH Financial to discuss your accounts receivable financing requirements and explore customized institutional financing solutions.
              </p>
              <div className="rounded-2xl bg-secondary p-7">
                <p className="text-white text-[22px] font-extrabold leading-tight mb-1">{RANGE}</p>
                <p className="text-white/70 text-[14px]">Nationwide Financing Capabilities</p>
              </div>
            </FadeUp>
            <FadeUp className="lg:w-[62%] w-full" delay={120}>
              <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
                <FinancingInquiryForm subject="New Accounts Receivable Financing inquiry — EPOCH Financial" defaultType="Accounts Receivable Financing" submitLabel="Discuss a Financing Opportunity" />
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQSection faqs={faqs} />
    </>
  );
}
