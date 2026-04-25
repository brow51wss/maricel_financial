const stats = [
  { value: '500+', label: 'Families Protected', sub: 'and growing every year' },
  { value: '8+', label: 'Years of Experience', sub: 'in financial planning' },
  { value: '95%', label: 'Client Retention Rate', sub: 'long-term relationships' },
  { value: '₱2B+', label: 'Assets Under Guidance', sub: 'across all portfolios' },
]

export default function Stats() {
  return (
    <section className="bg-white border-b border-slate-100" aria-label="Company statistics">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-slate-100">
          {stats.map(({ value, label, sub }) => (
            <div
              key={label}
              className="group flex flex-col items-center text-center gap-1.5 px-6 py-14 hover:bg-slate-50/60 transition-colors duration-300"
            >
              <span className="font-headline text-5xl lg:text-6xl text-[#1e293b] leading-none group-hover:text-[#3b82f6] transition-colors duration-300">
                {value}
              </span>
              <span className="font-link text-sm font-semibold text-[#3b82f6] tracking-wide mt-3">
                {label}
              </span>
              <span className="font-body text-xs text-slate-400">{sub}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
