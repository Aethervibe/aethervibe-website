export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-[#0F1F3D] to-[#1a3a6b] text-white">

      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-block bg-emerald-500/20 text-emerald-300 text-sm font-semibold px-4 py-1.5 rounded-full mb-6 border border-emerald-500/30">
          IRC §6418 · Transferable Clean Energy Tax Credits
        </div>

        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
          Research at the Small End<br />
          <span className="text-emerald-400">of the Tax Credit Market</span>
        </h1>

        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10">
          Aethervibe is an independent research shop in New York focused on one narrow question:
          how transferable clean energy tax credits actually clear <strong className="text-white">below $5 million</strong>
          {" — "}the segment the institutional market doesn&apos;t serve.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="/insights"
            className="bg-emerald-500 hover:bg-emerald-400 text-white font-semibold px-8 py-4 rounded-xl transition-colors text-lg"
          >
            Read the Research →
          </a>
          <a
            href="/open-questions"
            className="bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-xl transition-colors text-lg border border-white/20"
          >
            Open Questions
          </a>
        </div>
      </div>
    </section>
  );
}
