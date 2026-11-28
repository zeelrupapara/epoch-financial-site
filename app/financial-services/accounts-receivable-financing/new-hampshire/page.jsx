import StateARFinancingPage from "@/components/StateARFinancingPage";
import { seoMetadata } from "@/lib/seo";

const ROUTE = "/financial-services/accounts-receivable-financing/new-hampshire";

export const metadata = seoMetadata(ROUTE);

const data = {
  "route": ROUTE,
  "state": "New Hampshire",
  "hero": {
    "title": "Accounts Receivable Financing in New Hampshire",
    "intro": "EPOCH Financial advises middle-market companies across New Hampshire on accounts receivable financing, assessing eligible invoices, customer payment patterns, existing debt, and collateral availability. We structure financing opportunities around borrowing capacity, working capital requirements, and capital objectives while coordinating lender engagement through a competitive financing process.",
    "cta": "Discuss Your Financing Requirements"
  },
  "profile": {
    "title": "New Hampshire Accounts Receivable Financing Parameters",
    "intro": "Accounts receivable financing is structured around the quality of a company's receivables, customer payment performance, and overall collateral position. Actual facility availability depends on receivables eligibility, customer concentration, dilution, existing liens, and the results of collateral review.",
    "columnLabel": "General Criteria",
    "rows": [
      {
        "label": "Annual Revenue",
        "value": "$15MM+"
      },
      {
        "label": "Facility Size",
        "value": "$3MM-$75MM+"
      },
      {
        "label": "Primary Collateral",
        "value": "Eligible commercial B2B accounts receivable"
      },
      {
        "label": "Advance Rate",
        "value": "Up to 90% of eligible receivables"
      },
      {
        "label": "Facility Structure",
        "value": "Revolving working capital facilities"
      },
      {
        "label": "Potential Financing Channels",
        "value": "Asset-based finance, private credit funds, and institutional capital providers"
      }
    ]
  },
  "review": {
    "title": "What We Consider When Structuring Receivables Financing",
    "intro": "We examine the company's receivables portfolio alongside existing debt and liquidity requirements to determine the borrowing capacity that eligible invoices may support.",
    "factors": [
      {
        "title": "Receivables Aging and Eligibility",
        "description": "We review outstanding invoices by payment status, aging categories, customer terms, and applicable eligibility criteria."
      },
      {
        "title": "Customer Concentration",
        "description": "We examine revenue exposure across major customers to identify concentration risks and their potential impact on borrowing capacity."
      },
      {
        "title": "Dilution and Collection History",
        "description": "We review credit notes, customer disputes, returns, deductions, and collection history to assess receivables quality."
      },
      {
        "title": "Existing Debt and Liens",
        "description": "We examine current financing arrangements, UCC filings, collateral assignments, and outstanding obligations to identify structural constraints."
      },
      {
        "title": "Borrowing Base Availability",
        "description": "We estimate available borrowing capacity by applying relevant advance rates, reserves, and customer concentration limits to eligible receivables."
      }
    ]
  },
  "triggers": {
    "title": "When New Hampshire Businesses May Consider Accounts Receivable Financing",
    "intro": "Companies may consider receivables financing when existing credit arrangements cannot adequately support their working capital, operating, or strategic requirements.",
    "items": [
      {
        "title": "Working Capital Requirements",
        "description": "Outstanding customer invoices restrict cash availability for payroll, inventory purchases, supplier payments, and other operating commitments."
      },
      {
        "title": "Business Expansion",
        "description": "Higher sales volumes increase accounts receivable balances and create additional liquidity requirements before customer payments are collected."
      },
      {
        "title": "Large Commercial Contracts",
        "description": "New customer agreements, extended payment terms, or increased order volumes require additional working capital."
      },
      {
        "title": "Existing Facility Limitations",
        "description": "Current credit arrangements do not adequately reflect receivables growth or the company's changing collateral position."
      },
      {
        "title": "Refinancing Requirements",
        "description": "An existing receivables facility requires restructuring, replacement, or improved alignment with current business requirements."
      },
      {
        "title": "Acquisitions and Strategic Growth",
        "description": "Companies may need additional liquidity to finance acquisitions, integrate new operations, or support planned expansion."
      }
    ]
  },
  "industries": {
    "title": "New Hampshire Industries That May Benefit From Accounts Receivable Financing",
    "intro": "New Hampshire has established business activity across advanced manufacturing, technology, healthcare, life sciences, and other commercial sectors. Companies operating with substantial B2B receivables may consider receivables financing to address working capital requirements and support business operations.",
    "items": [
      {
        "icon": "precision_manufacturing",
        "title": "Advanced Manufacturing and Aerospace",
        "description": "Manufacturers supplying industrial equipment, fabricated components, aerospace parts, and machinery may carry significant receivables from commercial customers."
      },
      {
        "icon": "memory",
        "title": "Technology and Electronics",
        "description": "Technology businesses, electronic component manufacturers, and IT service providers may experience extended payment cycles across corporate contracts and commercial accounts."
      },
      {
        "icon": "biotech",
        "title": "Healthcare and Life Sciences",
        "description": "Medical equipment suppliers, healthcare service providers, and life sciences companies may have receivables associated with institutional customers, distributors, and commercial agreements."
      },
      {
        "icon": "warehouse",
        "title": "Wholesale and Distribution",
        "description": "Wholesale distributors and industrial suppliers may require additional liquidity to manage inventory purchases, customer credit terms, and increasing order volumes."
      },
      {
        "icon": "construction",
        "title": "Construction and Industrial Services",
        "description": "Established contractors and commercial service providers may need additional liquidity to manage progress billings, approved invoices, and contractual payment schedules."
      }
    ]
  },
  "locations": {
    "title": "Locations We Serve Across New Hampshire",
    "intro": "EPOCH Financial advises middle-market companies across New Hampshire, including Manchester, Nashua, Concord, Portsmouth, Dover, Rochester, Derry, Bedford, Merrimack, Keene, and Lebanon, supporting businesses throughout the state's major commercial centers and surrounding regional markets.",
    "cities": [
      "Manchester",
      "Nashua",
      "Concord",
      "Portsmouth",
      "Dover",
      "Rochester",
      "Derry",
      "Bedford",
      "Merrimack",
      "Keene",
      "Lebanon"
    ]
  },
  "cta": {
    "title": "Assess Your Company's Receivables and Liquidity Position",
    "body": "Discuss your receivables portfolio, borrowing capacity, and working capital objectives with EPOCH Financial's advisory team.",
    "button": "Discuss Your Financing Requirements"
  },
  "faqs": {
    "items": [
      {
        "question": "What is the typical facility size for accounts receivable financing in New Hampshire?",
        "answer": "Middle-market accounts receivable financing facilities generally range from $3MM to $75MM+, depending on eligible receivables, annual revenue, customer concentration, and overall collateral availability."
      },
      {
        "question": "How much can a New Hampshire company borrow against its accounts receivable?",
        "answer": "Eligible businesses may receive advance rates of up to 90% against qualifying receivables. Actual borrowing capacity depends on invoice eligibility, customer concentration, aging, dilution, reserves, and applicable financing terms."
      },
      {
        "question": "How does EPOCH Financial assist with accounts receivable financing?",
        "answer": "EPOCH Financial evaluates the company's receivables, borrowing capacity, existing obligations, and financing objectives. We structure the opportunity, prepare lender-ready materials, coordinate lender engagement, and manage the financing process through execution."
      }
    ]
  }
};

export default function NewHampshirePage() {
  return <StateARFinancingPage data={data} />;
}
