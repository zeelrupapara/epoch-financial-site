import StateARFinancingPage from "@/components/StateARFinancingPage";
import { seoMetadata } from "@/lib/seo";

const ROUTE = "/financial-services/accounts-receivable-financing/tennessee";

export const metadata = seoMetadata(ROUTE);

const data = {
  "route": ROUTE,
  "state": "Tennessee",
  "hero": {
    "title": "Accounts Receivable Financing in Tennessee",
    "intro": "We work with Tennessee middle-market companies to evaluate $3MM-$75MM+ accounts receivable financing opportunities, reviewing receivables quality, customer concentration, borrowing capacity, and capital requirements while coordinating financing structures and lender engagement.",
    "cta": "Discuss Your Financing Requirements"
  },
  "profile": {
    "title": "AR Financing Parameters for Tennessee Companies",
    "intro": "Actual facility sizing and advance availability depend on collateral quality, customer creditworthiness, portfolio composition, and transaction-specific requirements.",
    "columnLabel": "Details",
    "rows": [
      {
        "label": "Annual Revenue",
        "value": "$15MM+"
      },
      {
        "label": "Potential Facility Size",
        "value": "$3MM-$75MM+"
      },
      {
        "label": "Eligible Collateral",
        "value": "Commercial business-to-business (B2B) accounts receivable"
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
        "label": "Assessment Criteria",
        "value": "Receivables eligibility, customer concentration, dilution, payment history, and existing obligations"
      }
    ]
  },
  "review": {
    "title": "Key Considerations in Tennessee Receivables Financing",
    "intro": "A receivables-backed facility should reflect the company's billing practices, customer payment cycles, and available collateral. Outstanding invoice balances alone do not establish borrowing capacity. Our assessment considers several factors:",
    "factors": [
      {
        "title": "Receivables Eligibility",
        "description": "Review of invoice aging, customer obligations, payment terms, and outstanding balances to identify eligible collateral."
      },
      {
        "title": "Customer Concentration",
        "description": "Analysis of exposure to major accounts and the impact of individual customer relationships on the borrowing base."
      },
      {
        "title": "Dilution Exposure",
        "description": "Evaluation of credit memos, returns, rebates, deductions, disputes, and other adjustments that reduce collectible receivables."
      },
      {
        "title": "Collection Performance",
        "description": "Assessment of historical payment patterns, days sales outstanding (DSO), and collection consistency."
      },
      {
        "title": "Existing Obligations",
        "description": "Review of current credit facilities, UCC filings, collateral assignments, and other debt commitments."
      },
      {
        "title": "Borrowing Base Availability",
        "description": "Analysis of eligible receivables, applicable advance rates, reserves, and availability requirements."
      }
    ],
    "outro": "These considerations help establish a financing structure that reflects the company's actual collateral position and working capital needs."
  },
  "borrowingBase": {
    "title": "Illustrative Receivables Financing Capacity",
    "intro": "For a Tennessee middle-market business holding $20MM in outstanding receivables, with $16MM meeting eligibility requirements, a 90% advance rate could generate approximately $14.4MM in gross borrowing availability before applicable adjustments.",
    "columnLabel": "Amount",
    "rows": [
      {
        "label": "Outstanding Receivables",
        "value": "$20MM"
      },
      {
        "label": "Receivables Excluded from Eligibility",
        "value": "($4MM)"
      },
      {
        "label": "Net Eligible Receivables",
        "value": "$16MM"
      },
      {
        "label": "Applicable Advance Rate",
        "value": "90%"
      },
      {
        "label": "Estimated Gross Facility Availability",
        "value": "$14.4MM"
      }
    ],
    "disclaimer": "Final borrowing availability is determined by collateral eligibility, customer concentration, dilution, reserves, and other facility-specific requirements."
  },
  "triggers": {
    "title": "When Tennessee Companies May Consider Receivables Financing",
    "intro": "Companies may evaluate accounts receivable financing when their working capital requirements extend beyond existing credit arrangements or when operating conditions create additional pressure on cash flow. Common situations include:",
    "items": [
      {
        "title": "Increasing Sales and Receivables Balances",
        "description": "Growing sales can increase outstanding receivables and extend the time between invoicing and collection. A revolving facility may help align available working capital with the company's billing and collection cycle."
      },
      {
        "title": "Large Customer Contracts",
        "description": "New contracts and increased order volumes can require additional inventory, labor, and operating expenditure before customer payments are received. Receivables financing can be evaluated against the resulting collateral base."
      },
      {
        "title": "Existing Credit Facility Constraints",
        "description": "Companies with limited availability under current bank facilities may assess alternative receivables-backed structures to address borrowing capacity requirements."
      },
      {
        "title": "Refinancing Existing Obligations",
        "description": "Businesses reviewing their current capital structure may consider receivables financing as part of a broader refinancing or lender replacement strategy."
      },
      {
        "title": "Acquisition and Expansion Requirements",
        "description": "Acquisitions, facility expansions, and business combinations can increase working capital requirements. Receivables-backed financing may form part of the capital structure supporting these activities."
      },
      {
        "title": "Seasonal Working Capital Fluctuations",
        "description": "Businesses with seasonal sales cycles may experience changes in invoice volume and collection timing. Facility availability can be evaluated against these fluctuations."
      }
    ]
  },
  "industries": {
    "title": "Industries We Serve Across Tennessee",
    "intro": "Tennessee has established commercial activity across manufacturing, distribution, transportation, automotive, and other industrial sectors. These industries often involve substantial B2B transactions, extended payment terms, and recurring receivables balances. Potential applications include:",
    "items": [
      {
        "icon": "factory",
        "title": "Manufacturing",
        "description": "Companies supplying industrial components, machinery, automotive parts, and finished products to commercial customers. Their receivables portfolios may reflect recurring supply agreements and large-volume purchase orders."
      },
      {
        "icon": "warehouse",
        "title": "Wholesale and Distribution",
        "description": "Businesses managing large customer accounts, recurring purchase orders, and extended invoice payment cycles. Financing assessments can consider customer concentration, invoice aging, and collection patterns."
      },
      {
        "icon": "local_shipping",
        "title": "Transportation and Logistics",
        "description": "Freight operators, third-party logistics providers, and transportation companies with commercial receivables. Extended payment terms from corporate clients can create additional working capital requirements."
      },
      {
        "icon": "directions_car",
        "title": "Automotive and Industrial Supply",
        "description": "Manufacturers and suppliers serving automotive production, equipment, and industrial supply chains. Customer payment cycles and contract-based transactions can influence receivables eligibility and borrowing capacity."
      },
      {
        "icon": "restaurant",
        "title": "Food and Beverage",
        "description": "Processors, manufacturers, and commercial distributors managing recurring B2B customer relationships. Seasonal demand, inventory requirements, and payment cycles can affect working capital availability."
      },
      {
        "icon": "medical_services",
        "title": "Healthcare and Life Sciences",
        "description": "Medical product manufacturers, equipment suppliers, and healthcare-related businesses with commercial billing arrangements. Receivables quality, customer payment reliability, and outstanding invoice balances remain important assessment factors."
      }
    ]
  },
  "locations": {
    "title": "Accounts Receivable Finance Coverage Across Tennessee",
    "intro": "Middle-market companies operating throughout Tennessee can access our advisory support across major commercial and industrial markets, including Nashville, Memphis, Knoxville, Chattanooga, Clarksville, Murfreesboro, Franklin, Jackson, Johnson City, Kingsport, Bristol, Cleveland, Hendersonville, Smyrna, and Cookeville. We evaluate receivables-backed financing opportunities based on collateral eligibility, working capital requirements, and existing capital structures.",
    "cities": [
      "Nashville",
      "Memphis",
      "Knoxville",
      "Chattanooga",
      "Clarksville",
      "Murfreesboro",
      "Franklin",
      "Jackson",
      "Johnson City",
      "Kingsport",
      "Bristol",
      "Cleveland",
      "Hendersonville",
      "Smyrna",
      "Cookeville"
    ]
  },
  "process": {
    "title": "Our Process for Evaluating Tennessee Financing Opportunities",
    "steps": [
      {
        "title": "Initial Financing Assessment",
        "description": "We review the company's financial position, receivables portfolio, existing obligations, and working capital requirements to understand the financing objective."
      },
      {
        "title": "Receivables and Collateral Review",
        "description": "The assessment examines aging schedules, customer concentration, dilution exposure, eligibility criteria, and borrowing base considerations."
      },
      {
        "title": "Financing Structure Development",
        "description": "We evaluate potential facility structures, borrowing capacity, advance parameters, and relevant transaction requirements."
      },
      {
        "title": "Lender-Ready Opportunity Preparation",
        "description": "We organize financial information, collateral details, and transaction requirements into a structured financing opportunity for market presentation."
      },
      {
        "title": "Competitive Lender Engagement",
        "description": "We coordinate discussions with appropriate financing sources, review proposed structures, and compare commercial terms and requirements."
      },
      {
        "title": "Transaction Coordination",
        "description": "We manage lender engagement and support the process through due diligence, documentation, and closing coordination."
      }
    ]
  },
  "cta": {
    "title": "Review Your Tennessee Accounts Receivable Financing Options",
    "body": "Discuss your Tennessee financing requirements with our team to assess receivables, evaluate borrowing capacity, and coordinate competitive financing opportunities.",
    "button": "Contact our team"
  },
  "faqs": {
    "items": [
      {
        "question": "What is the potential facility size for accounts receivable financing in Tennessee?",
        "answer": "Tennessee middle-market companies may evaluate accounts receivable financing facilities ranging from $3MM to $75MM+. Actual availability depends on eligible receivables, customer credit quality, concentration exposure, and other underwriting considerations."
      },
      {
        "question": "How much borrowing capacity can a company obtain against its receivables?",
        "answer": "Advance rates may reach up to 90% of eligible receivables. The actual borrowing base depends on portfolio quality, customer payment performance, applicable reserves, concentration limits, and other structural requirements."
      },
      {
        "question": "Which Tennessee industries can consider accounts receivable financing?",
        "answer": "Manufacturing, automotive supply, wholesale distribution, transportation, logistics, food and beverage, and healthcare-related businesses may evaluate receivables-backed facilities. Eligibility depends on the company's receivables composition and financing requirements."
      },
      {
        "question": "Can a Tennessee company refinance an existing credit facility through receivables financing?",
        "answer": "Yes. Receivables financing may be considered as part of an existing facility refinancing or lender replacement strategy. The assessment typically includes outstanding obligations, collateral assignments, lien positions, and available receivables."
      }
    ]
  }
};

export default function TennesseePage() {
  return <StateARFinancingPage data={data} />;
}
