import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Small End: Two Prices for the Same Asset | Aethervibe",
  description:
    "At the institutional end, quotes cluster around 90 cents. At the very small end, bids land in the 50s and 60s. The gap is not predation — it is the price of indemnity and diligence that don't scale down. And there are two doors out.",
  alternates: {
    canonical: "https://www.aethervibe.com/insights/the-small-end",
  },
  openGraph: {
    title: "The Small End: Two Prices for the Same Asset",
    description:
      "Why sub-$5M tax credits trade in the 50s and 60s while institutional paper clears around 90 — and the two doors out.",
    url: "https://www.aethervibe.com/insights/the-small-end",
    type: "article",
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "The Small End: Two Prices for the Same Asset",
  description:
    "Why sub-$5M clean energy tax credits trade at a deep discount to institutional paper — the insurance floor, the legal floor, and the aggregation vehicle that clears both.",
  author: { "@type": "Organization", name: "Aethervibe" },
  publisher: { "@type": "Organization", name: "Aethervibe" },
  datePublished: "2026-12-08",
  mainEntityOfPage: "https://www.aethervibe.com/insights/the-small-end",
};

export default function TheSmallEnd() {
  return (
    <main className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      {/* Header */}
      <div className="bg-gradient-to-br from-[#0F1F3D] to-[#1a3a6b] text-white py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <a
            href="/insights"
            className="text-emerald-400 hover:text-emerald-300 text-sm mb-6 inline-block"
          >
            &larr; Insights
          </a>
          <div className="inline-block bg-emerald-500/20 text-emerald-300 text-xs font-semibold px-3 py-1 rounded-full mb-4 border border-emerald-500/30">
            Market Analysis
          </div>
          <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-4">
            The Small End: Two Prices for the Same Asset
          </h1>
          <p className="text-gray-300 text-lg">
            So the cheap price is their indemnity.
          </p>
          <div className="mt-6 flex items-center gap-4 text-sm text-gray-400">
            <span>By Aethervibe</span>
            <span>&middot;</span>
            <span>December 2026</span>
            <span>&middot;</span>
            <span>2 min read</span>
          </div>
        </div>
      </div>

      {/* Article Body */}
      <div className="max-w-3xl mx-auto px-6 py-16 prose prose-lg prose-slate max-w-none">
        <p>
          Two prices for the same asset. It is not predation; it is simple
          arithmetic. At the institutional end, conference materials put the
          typical quote around 90 cents. Sellers at the very small end report
          bids in the 50s and 60s. They could not afford the indemnity and all
          the diligence; the bigger sponsors could. So the cheap price is their
          indemnity. A $5 million deal is roughly 70% of the work of a $40&ndash;50
          million deal. Below the $5 million line, the risk doesn&rsquo;t vanish
          &mdash; it reprices. Complexity scales with the paperwork, not the
          dollar amount. Since the IRA, transferability has been simpler, but
          not simple.
        </p>
        <p>
          Start with the insurance floor. The insurers quote fixed minimums
          &mdash; a minimum premium, an underwriting fee, a broker fee &mdash;
          minimums that don&rsquo;t scale down with the ticket. The buyers most
          in need of insurance were exactly the ones it wasn&rsquo;t available
          to &mdash; a catch-22. For a tax credit transfer below $5 million, a
          wrap policy stops making economic sense.
        </p>
        <p>
          Speaking of the legal floor. Market quotes put a single-facility
          transfer at $75K to $125K at a boutique, and $200K and up at a big
          firm. Diligence and documentation are largely size-invariant. The
          transfer agreement runs on a known skeleton &mdash; reps, warranties,
          indemnities, closing conditions. As a matter of fact, the legal fee
          alone takes about 7.5%, if not more, of a roughly $1 million credit.
        </p>
        <p>
          Two doors out. The insurance floor is crossed by stacking size; the
          legal floor, by stacking sameness. When you aggregate ten of those
          credits under one vehicle, each with the same lease, the same
          offtake, it becomes digestible for the insurer and lawyer. The
          vehicle must clear both: big enough and same enough. The &ldquo;small
          sponsor&rdquo; risk is mitigated by finding sponsors with the same
          structural headache and grouping them together. Together they solve
          the size and the paperwork problem &mdash; and the credit transfers
          in a safe and efficient way.
        </p>
        <p>
          Before aggregation, the small sponsor has to guarantee safety by
          radically reducing the value of the tax credit. With the help of
          aggregation, the sponsor not only enjoys the increased value but has
          more paper to back up the whole transfer deal. And the buyer
          won&rsquo;t worry about the &ldquo;recapture&rdquo; because all the
          files are documented and underwritten.
        </p>

        <hr />

        <p>
          <em>
            Aethervibe researches Section 6418 credit transfers at the smaller
            end of the market.
          </em>
        </p>
        <p>
          <strong>
            This is general information, not tax or legal advice. Confirm your
            own position with your advisors before acting.
          </strong>
        </p>
      </div>
    </main>
  );
}
