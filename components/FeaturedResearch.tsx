const featured = [
  {
    slug: "sub-5m-48e-tax-credit-gap",
    title: "The Sub-$5M Gap: Where Small Clean-Energy Tax Credits Go in 2026",
    blurb:
      "The segment below $5M is where the service floor bites hardest — and where most of the unanswered questions live.",
  },
  {
    slug: "why-mid-market-itc-is-overlooked",
    title: "Why the Sub-$20M ITC Transfer Market Is the Most Overlooked Segment in Clean Energy",
    blurb:
      "Evergrow tried to serve it and closed. What that exit actually says about the economics of small credits.",
  },
  {
    slug: "sub-5m-feoc-guide-2026",
    title: "Sub-$5M FEOC Guide 2026: What Notice 2026-15 Means for Small §48E Deals",
    blurb:
      "The FEOC rules land hardest on the deals least equipped to document compliance.",
  },
];

export default function FeaturedResearch() {
  return (
    <section className="py-24 px-6 bg-gray-50 border-t border-gray-100">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-3xl mb-12">
          <div className="inline-block bg-emerald-500/10 text-emerald-600 text-sm font-semibold px-4 py-1.5 rounded-full mb-6 border border-emerald-500/20">
            Selected Research
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0F1F3D] mb-4 leading-tight">
            Start Here
          </h2>
          <p className="text-gray-500 text-lg">
            Three pieces that frame the small-end question. An analysis of section 469&apos;s
            limits on the transferee buyer universe is forthcoming in <em>Tax Notes Federal</em>.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {featured.map((a) => (
            <a
              key={a.slug}
              href={`/insights/${a.slug}`}
              className="bg-white rounded-2xl p-7 border border-gray-200 hover:border-emerald-300 hover:shadow-md transition-all flex flex-col"
            >
              <h3 className="font-bold text-[#0F1F3D] leading-snug mb-3">{a.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-4 flex-1">{a.blurb}</p>
              <span className="text-emerald-600 text-sm font-semibold">Read →</span>
            </a>
          ))}
        </div>

        <div className="bg-gradient-to-r from-[#0F1F3D] to-[#1a3a6b] rounded-2xl p-8 md:p-10 text-white flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="max-w-2xl">
            <h3 className="text-xl md:text-2xl font-bold mb-2">
              The questions we can&apos;t answer yet
            </h3>
            <p className="text-gray-300 leading-relaxed">
              The honest boundary of this research — what we have not been able to establish from
              public sources, kept as a living document. Answers are credited by name.
            </p>
          </div>
          <a
            href="/open-questions"
            className="shrink-0 bg-emerald-500 hover:bg-emerald-400 text-white font-semibold px-6 py-3.5 rounded-xl transition-colors text-center"
          >
            Open Questions →
          </a>
        </div>

        <div className="mt-8 text-center">
          <a href="/insights" className="text-emerald-600 font-semibold hover:underline">
            All research →
          </a>
        </div>
      </div>
    </section>
  );
}
