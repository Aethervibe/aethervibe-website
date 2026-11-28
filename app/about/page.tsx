import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About | Aethervibe",
  description:
    "Aethervibe is the research imprint of Aethermind LLC — independent analysis of how transferable clean energy tax credits clear at the small end of the market.",
  alternates: {
    canonical: "https://www.aethervibe.com/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main className="min-h-screen bg-white">
        <div className="bg-gradient-to-br from-[#0F1F3D] to-[#1a3a6b] text-white pt-32 pb-16 px-6">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">About Aethervibe</h1>
            <p className="text-gray-300 text-lg">
              The research imprint of Aethermind LLC — an independent shop in New York.
            </p>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-6 py-16 space-y-12 text-gray-700 leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-[#0F1F3D] mb-4">The question</h2>
            <p className="mb-4">
              Section 6418 of the Inflation Reduction Act lets clean energy developers sell their
              federal tax credits for cash. Large credits trade efficiently — institutional
              platforms, bank desks, and specialist counsel serve them well. Credits below
              $5 million mostly don&apos;t trade at all, or trade at discounts far deeper than
              their quality explains.
            </p>
            <p>
              The reason is structural: the fixed costs of legal review, due diligence, and tax
              credit insurance don&apos;t shrink with deal size, so there is a service floor below
              which no institution finds it worth standing. Why that floor sits where it sits,
              what it actually costs participants, and whether standardization could lower it —
              that is the question this site exists to answer.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0F1F3D] mb-4">How we work</h2>
            <p className="mb-4">
              Primary sources first: the statute, the Treasury regulations, IRS notices, and the
              market data that participants themselves publish. Where we quote an authority, we
              quote it to the point where it stops speaking — and say so when it does.
            </p>
            <p>
              Every factual claim we publish is graded by how it was verified. When we could not
              verify something, we write &ldquo;not found&rdquo; — never &ldquo;doesn&apos;t
              exist.&rdquo; The questions we cannot answer from public sources are listed openly
              on our <a href="/open-questions" className="text-emerald-600 hover:underline font-medium">Open Questions</a> page,
              where answered questions are credited by name.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0F1F3D] mb-4">Writing</h2>
            <p>
              Our analysis of section 469&apos;s limits on the buyer universe for transferred
              credits is forthcoming in <em>Tax Notes Federal</em>. Shorter work appears in
              the <a href="/insights" className="text-emerald-600 hover:underline font-medium">Insights</a> section
              of this site.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0F1F3D] mb-4">What we don&apos;t do</h2>
            <p>
              We are not a broker. We do not arrange, intermediate, or take fees on transactions,
              and nothing on this site is an offer, a solicitation, or legal, tax, or investment
              advice.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0F1F3D] mb-4">The author</h2>
            <p>
              Aethervibe is written by Zhenghong Zhu, founder of Aethermind LLC. Before turning to
              tax credits, he spent a decade in cross-border supply-chain verification — work in
              which the difference between a documented claim and a verified one was the entire
              job. That habit is the method here.
            </p>
          </section>

          <section className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
            <h2 className="text-xl font-bold text-[#0F1F3D] mb-3">Contact</h2>
            <p>
              Questions, corrections, and data that challenge what we&apos;ve published are all
              welcome:{" "}
              <a href="mailto:ceo@aethervibe.com" className="text-emerald-600 hover:underline font-medium">
                ceo@aethervibe.com
              </a>
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
