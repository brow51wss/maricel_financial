import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Andrea Santos',
    role: 'Marketing Manager, Manila',
    avatar: 'https://placehold.co/80x80/1e293b/60a5fa?text=AS',
    rating: 5,
    quote:
      "Before working with Maricel Financial, I had no idea where to start with insurance or savings. Marlon patiently walked me through every option and built a plan I actually understand. I finally feel financially secure.",
  },
  {
    name: 'Ryan & Carla Reyes',
    role: 'Young Family, Cebu',
    avatar: 'https://placehold.co/80x80/1e293b/60a5fa?text=RR',
    rating: 5,
    quote:
      "We came in overwhelmed with a new baby and no real savings plan. They created a roadmap for our education fund and life insurance that fits perfectly within our budget. We couldn't be more grateful.",
  },
  {
    name: 'Kenneth Villanueva',
    role: 'Entrepreneur, Quezon City',
    avatar: 'https://placehold.co/80x80/1e293b/60a5fa?text=KV',
    rating: 5,
    quote:
      "Running a business means unpredictable income. Marlon built a flexible investment strategy that accounts for seasonal fluctuations. My portfolio has grown steadily and I have peace of mind I never had before.",
  },
  {
    name: 'Maria Concepcion',
    role: 'Nurse, OFW',
    avatar: 'https://placehold.co/80x80/1e293b/60a5fa?text=MC',
    rating: 5,
    quote:
      "Being abroad makes it hard to manage finances back home. Maricel Financial Solutions handled everything remotely, with full transparency. My retirement plan and health coverage are now completely sorted.",
  },
  {
    name: 'Patrick Lim',
    role: 'IT Professional, Makati',
    avatar: 'https://placehold.co/80x80/1e293b/60a5fa?text=PL',
    rating: 5,
    quote:
      "I was skeptical at first, but the honest advice and zero-pressure approach changed my mind completely. They genuinely care about your outcome, not just the sale. Highly recommend to anyone serious about their future.",
  },
  {
    name: 'Josefina Cruz',
    role: 'Teacher & Mother of 3, Davao',
    avatar: 'https://placehold.co/80x80/1e293b/60a5fa?text=JC',
    rating: 5,
    quote:
      "On a teacher's salary, I never thought I could invest or secure proper insurance. Marlon showed me it was possible and made it affordable. Three kids now have education funds. That means everything to me.",
  },
]

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-24 lg:py-32 section-surface overflow-hidden"
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <p className="font-link text-xs font-semibold text-[#3b82f6] tracking-widest uppercase mb-3">
            Client Stories
          </p>
          <h2
            id="testimonials-heading"
            className="font-headline text-4xl lg:text-5xl text-[#1e293b] leading-tight text-balance"
          >
            Real People. Real Results.
          </h2>
          <p className="font-body text-slate-500 text-base leading-relaxed mt-4">
            The measure of our work is the peace of mind and progress our clients experience every single day.
          </p>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {testimonials.map(({ name, role, avatar, rating, quote }) => (
            <article
              key={name}
              className="break-inside-avoid bg-white rounded-2xl p-7 border border-slate-100 hover:border-[#3b82f6]/20 hover:shadow-lg hover:shadow-[#3b82f6]/6 transition-all duration-300"
            >
              <div className="flex items-center gap-1 mb-4" aria-label={`${rating} out of 5 stars`}>
                {Array.from({ length: rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#3b82f6] text-[#3b82f6]" aria-hidden="true" />
                ))}
              </div>
              <blockquote>
                <p className="font-body text-slate-600 text-sm leading-relaxed mb-6">&ldquo;{quote}&rdquo;</p>
              </blockquote>
              <div className="flex items-center gap-3">
                <img
                  src={avatar}
                  alt={`Portrait of ${name}`}
                  width={40}
                  height={40}
                  className="w-10 h-10 rounded-full object-cover border-2 border-[#dbeafe]"
                />
                <div>
                  <p className="font-link text-sm font-semibold text-[#1e293b]">{name}</p>
                  <p className="font-body text-xs text-slate-400">{role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
