const stats = [
  { value: '500+', label: 'Families Protected', sub: 'and growing' },
  { value: '8+', label: 'Years of Experience', sub: 'in financial planning' },
  { value: '95%', label: 'Client Retention Rate', sub: 'long-term relationships' },
  { value: '₱2B+', label: 'Assets Under Guidance', sub: 'across all portfolios' },
]

export default function Stats() {
  return (
    <section
      className="py-20 lg:py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)' }}
      aria-label="Company statistics"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 60% 80% at 50% 50%, rgba(59,130,246,0.08) 0%, transparent 65%)',
        }}
      />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {stats.map(({ value, label, sub }) => (
            <div
              key={label}
              className="flex flex-col items-center text-center gap-2 p-6 rounded-2xl border border-white/8 hover:border-[#60a5fa]/25 transition-colors duration-300"
              style={{ background: 'rgba(255,255,255,0.03)' }}
            >
              <span className="font-headline text-4xl lg:text-5xl text-white leading-none">{value}</span>
              <span className="font-link text-sm font-semibold text-[#60a5fa] tracking-wide">{label}</span>
              <span className="font-body text-xs text-slate-500 tracking-wide">{sub}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
