export default function Footer() {
  return (
    <footer className="bg-[#0F1F3D] text-gray-400 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-10">
          <div>
            <div className="text-xl font-bold text-white mb-2">
              Aether<span className="text-emerald-400">vibe</span>
            </div>
            <p className="text-sm max-w-xs leading-relaxed">
              Independent research on transferable clean energy tax credits — focused on the small end of the market.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-16 gap-y-3 text-sm">
            <a href="/insights" className="hover:text-white transition-colors">Insights</a>
            <a href="/open-questions" className="hover:text-white transition-colors">Open Questions</a>
            <a href="/about" className="hover:text-white transition-colors">About</a>
            <a href="/faq" className="hover:text-white transition-colors">FAQ</a>
            <a href="mailto:ceo@aethervibe.com" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs">
          <div className="flex flex-col md:flex-row items-center gap-3">
            <span>© 2026 Aethervibe · Powered by Aethermind LLC</span>
            <span className="text-emerald-500/70 border border-emerald-500/20 px-2 py-0.5 rounded-full">
              NY-BEST Member
            </span>
          </div>
          <div className="flex gap-6">
            <a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="/terms" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
