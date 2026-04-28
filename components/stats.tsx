const stats = [
  { value: '500+', label: 'Families Protected', sub: 'and growing every year' },
  { value: '8+', label: 'Years of Experience', sub: 'in financial planning' },
  { value: '95%', label: 'Client Retention Rate', sub: 'long-term relationships' },
  { value: '₱2B+', label: 'Assets Under Guidance', sub: 'across all portfolios' },
]

export default function Stats() {
  return (
    <section className="bg-white border-b border-[#E9E9E9]" aria-label="Company statistics">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-[#E9E9E9]">
          {stats.map(({ value, label, sub }) => (
            <div
              key={label}
              className="group flex flex-col items-center text-center gap-1.5 px-6 py-14 hover:bg-[#E9E9E9]/40 transition-colors duration-300"
            >
              <span className="font-headline text-5xl lg:text-6xl text-[#111111] leading-none group-hover:text-[#D62B31] transition-colors duration-300 font-bold">
                {value}
              </span>
              <span className="font-link text-sm font-semibold text-[#D62B31] tracking-wide mt-3">
                {label}
              </span>
              <span className="font-body text-xs text-[#6b7280]">{sub}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
