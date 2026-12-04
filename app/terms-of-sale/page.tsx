import type { Metadata } from "next";
import Link from "next/link";
import TeamCTA from "@/components/layout/TeamCTA";
import SectionNav from "@/components/ui/SectionNav";

export const metadata: Metadata = {
  title: "Terms of sale | Ark Animal Care",
  description: "General Terms and Conditions of Sale for Ark Animal Care Limited (Ireland).",
};

// Clause text is copied as-is from the live Terms of Sale page.
const clauses = [
  "In these terms of sale ‘Company’ means Ark Animal Care Ltd, Company Number 117201 and ‘Customer’ means the person or company to whom the document is addressed.",
  "These terms shall form the basis of the contract between the company and the customer. Notwithstanding anything to the contrary in the customer’s standard conditions of purchase, these conditions shall apply save where otherwise expressly agreed in writing by the company. No representative or agent of the company has authority to vary these terms or to make representations or warranties about the condition of the Company’s products, their fitness for any purpose, or any other matter whether relating to the products or these terms or otherwise either orally or in writing.",
  "Unless otherwise expressly stated in writing, all prices quoted by the company incorporate these terms and are an invitation to treat. The customer’s order is an offer on these terms which will become binding upon the company posting its confirmation of the order, or by the company making delivery to the customer  The Company reserves the right to recover any cost, loss or expense arising from customer cancellation or variation of an order confirmed by the Company.",
  "Whilst every precaution is taken in the production, packaging and shipping of the products, the customer shall carry a thorough inspection of the products within five working days of their delivery and shall give written notification with vouching photographs to the company’s email info@arkanimalcare.ie of any defects which a reasonable examination would have revealed. No claims will be accepted thereafter. Any liability of the company under this clause shall be limited to the invoice value of the products or replacement and the company shall not be liable for any consequential loss arising.",
  "Unless otherwise stated, all prices assume delivery in full loads.  The company reserves the right to charge extra for delivery in partial loads where requested by the customer.  Route of delivery shall be at the discretion of the company.  Where the invoice value of the products does not exceed €300.00, cost of delivery shall be charged in addition of the price.",
  "The customer shall note any claim for short delivery on the delivery schedule at the time of delivery and shall confirm such claim in writing to the company’s head office email info@arkanimalcare.ie within five working days from the date of delivery.  Compliance with this requirement shall be a condition precedent to any claim for short delivery.  If short delivery does take place, the customer undertakes not to reject the goods but to accept the goods delivered as a part performance of the contract.",
  "The company will use all reasonable endeavours to despatch the products on a specified delivery date but does not guarantee to do so.  Time of delivery shall not be of the essence of the contract unless expressly so stipulated in writing.  If manufacture or delivery is delayed by force majeure, pandemic, strikes, lockouts, fire, consequences of war, accidents, defective materials, delays in receipt of raw materials or brought in products or components, or any other cause beyond the reasonable control of the company, the company may at its option rescind the contract without cost or compensation or seek a reasonable extension of time for delivery.",
  "If the customer fails to take delivery on the agreed date or, if no specific date has been agreed, when the products are ready for despatch and the company has given written notice of such readiness, the company shall be entitled to store and insure the products and to recoup the cost of same by way of additional charge to the customer.",
  "Products may only be returned to the company following its written consent to accept back same.  A credit note will not be issued for any products returned by the customer to the company which were delivered to the customer more than six months previously or have less than six months shelf life before expiry date on the date of such return.",
  "Prices quoted exclude VAT.  Any variations to prices quoted resulting from increase in government taxes or levies both on the products and on the raw materials will be for the customer’s account.",
  "The customer shall pay strictly net 30 days after the date of invoice and shall pay interest on overdue accounts at 4 per cent above the European Central Bank Fixed Tender Rate, with interest at the rate calculated and accruing daily.",
  "Ownership of products delivered by the company shall only be transferred to the customer when the customer has paid for the products in full and met all that is owing to the company on whatever grounds and until then the customer shall hold the products in trust for the company and to its order.  The risk of accidental deterioration or destruction of the products shall pass on delivery and the customer shall insure against such risk.",
  "The customer shall pay all accounts in full and not exercise any rights of set-off or counterclaim against invoices submitted.",
  "All new customer account set-up & subsequent orders are accepted subject to trade references being satisfactory.",
  "Any disputes which may arise out of this contract shall be determined in accordance with the laws of the Republic of Ireland.",
  "If the customer is in breach of any of its obligations under this contract or if the customer offer to make an arrangement with his creditors or commits an act of Bankruptcy or in the case of a limited company and examiner or receiver is appointed or a petition to wind up the customer is presented the company can forthwith terminate the contract.",
  "The Company shall be under no liability to respect of any damage or loss to third parties caused directly or indirectly by the customer’s breach of these conditions and the customer shall at all times indemnify the company against any such loss or damage or demands or claims and costs or expenses in connection therewith.",
  "Products are intended for sale only to the Customer and shall not be exported and it is a condition of sale that the customer guarantees that any products purchased will be dealt with in a conformity with appropriate current statutory requirements and in conformity with any recommendations made by the company for the relevant products.  The customer shall not adulterate the products in any way or give any representation on behalf of the company other than those contained in the company’s data sheet, relating to the products nor shall the customer interfere in any way with the labels and other markings used by the company for the packaging of the products.",
];

// short labels for the "On this page" list only — the clause text itself is unchanged
const labels = [
  "Definitions",
  "Scope of terms",
  "Prices and orders",
  "Inspection and defects",
  "Delivery charges",
  "Short delivery",
  "Delivery dates",
  "Failure to take delivery",
  "Returns",
  "VAT and taxes",
  "Payment",
  "Ownership and risk",
  "Set-off",
  "Trade accounts",
  "Governing law",
  "Termination",
  "Third-party loss",
  "Product use",
];
const navItems = labels.map((title, i) => ({ id: `clause-${i + 1}`, title }));

// turn the email address inside a clause into a mailto link
function withLinks(text: string) {
  return text.split(/(info@arkanimalcare\.ie)/).map((part, i) =>
    part === "info@arkanimalcare.ie" ? (
      <a key={i} href={`mailto:${part}`}>{part}</a>
    ) : (
      part
    ),
  );
}

export default function TermsOfSalePage() {
  return (
    <main>
      {/* Hero */}
      <section className="bg-warm">
        <div className="mx-auto max-w-[1460px] px-4 py-10 sm:px-6 md:py-12 lg:px-8">
          <nav aria-label="Breadcrumb" className="animate-fade-up mb-4 text-sm text-muted">
            <Link href="/" className="hover:underline">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-ink-dark">Useful information</span>
          </nav>
          <span className="animate-fade-up badge-eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Useful information
          </span>
          <h1 className="animate-fade-up mt-4 text-3xl leading-[1.1] font-extrabold tracking-tight text-ink-dark sm:text-4xl md:text-5xl" style={{ animationDelay: "0.1s" }}>
            Terms of{" "}
            <span className="relative inline-block text-primary">
              sale.
              <svg aria-hidden viewBox="0 0 300 16" className="absolute -bottom-2 left-0 h-3 w-full text-primary/30" preserveAspectRatio="none">
                <path d="M2 10C60 2 240 2 298 10" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
        </div>
      </section>

      {/* Terms */}
      <section className="mx-auto max-w-[1460px] px-4 py-10 sm:px-6 md:py-12 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[280px_1fr] lg:gap-12">
          {/* contents */}
          <aside className="lg:sticky lg:top-40 lg:self-start">
            <div className="rounded-2xl border border-border bg-white p-5 lg:max-h-[calc(100vh-11rem)] lg:overflow-y-auto">
              <p className="text-xs font-semibold tracking-wider text-muted uppercase">On this page</p>
              <SectionNav items={navItems} />
            </div>
          </aside>

          <div className="min-w-0">
            <div className="rounded-2xl bg-warm p-6 sm:p-8">
              <p className="text-xs font-semibold tracking-wider text-muted uppercase">Ark Animal Care Limited (Ireland)</p>
              <p className="mt-2 text-xl font-bold text-ink-dark md:text-2xl">General Terms and Conditions of Sale (&ldquo;Terms&rdquo;)</p>
            </div>

            <ol className="mt-6 grid gap-4">
              {clauses.map((c, i) => (
                <li key={i} id={`clause-${i + 1}`} className="flex scroll-mt-40 gap-4 rounded-2xl border border-border bg-white p-5 sm:p-6">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                    {i + 1}
                  </span>
                  <p className="min-w-0 leading-7 text-muted [&_a]:font-semibold [&_a]:text-primary hover:[&_a]:underline">
                    {withLinks(c)}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <TeamCTA />
    </main>
  );
}
