export default function Home() {
  const faqs = [
    {
      q: 'Which AI models are supported?',
      a: 'OpenAI (GPT-4, GPT-3.5), Anthropic Claude (Haiku, Sonnet, Opus), and more added regularly.'
    },
    {
      q: 'How does the heatmap work?',
      a: 'Run prompt batches across models and instantly see color-coded grids comparing success rates, latency, and cost per token.'
    },
    {
      q: 'Is my API key data secure?',
      a: 'Keys are encrypted at rest and never logged. You can revoke access at any time from your dashboard.'
    }
  ]

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
          For AI Engineers & Prompt Developers
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Visualize AI Prompt Performance
          <span className="block text-[#58a6ff]">Across Every Model</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Interactive heatmaps showing success rates, costs, and latency for your prompts across OpenAI, Claude, and more — all in one dashboard.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          Start for $29/mo
        </a>
        <div className="mt-10 bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left">
          <div className="grid grid-cols-3 gap-3 mb-3">
            {['GPT-4o','Claude Sonnet','GPT-3.5'].map(m => (
              <div key={m} className="text-xs text-[#8b949e] text-center font-mono">{m}</div>
            ))}
          </div>
          {[['Success','98%','94%','91%'],['Latency','1.2s','0.9s','0.6s'],['Cost/1k','$0.03','$0.02','$0.001']].map(row => (
            <div key={row[0]} className="grid grid-cols-4 gap-3 mb-2">
              <div className="text-xs text-[#8b949e] font-mono flex items-center">{row[0]}</div>
              {[row[1],row[2],row[3]].map((val,i) => (
                <div key={i} className={`text-xs font-mono text-center py-2 rounded ${
                  i===0 ? 'bg-[#1f6feb] text-white' : i===1 ? 'bg-[#388bfd33] text-[#58a6ff]' : 'bg-[#21262d] text-[#c9d1d9]'
                }`}>{val}</div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 max-w-sm mx-auto">
          <div className="text-[#58a6ff] font-semibold mb-1">Pro</div>
          <div className="text-4xl font-bold text-white mb-1">$29<span className="text-lg font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to optimize prompts at scale.</p>
          <ul className="space-y-3 mb-8">
            {[
              'Unlimited prompt batches',
              'All supported AI models',
              'Interactive heatmap dashboard',
              'Cost & latency analytics',
              'API key vault (encrypted)',
              'CSV export'
            ].map(f => (
              <li key={f} className="flex items-center gap-2 text-sm">
                <span className="text-[#58a6ff]">&#10003;</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block text-center bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-[#8b949e] text-sm">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="mt-20 text-center text-xs text-[#484f58]">
        &copy; {new Date().getFullYear()} AI Prompt Performance Heatmap. All rights reserved.
      </footer>
    </main>
  )
}
