import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Andrea Santos',
    role: 'Marketing Manager, Manila',
    avatar: 'https://images.unsplash.com/photo-1601000711427-dd0d0a4af74c?w=80&h=80&q=80&auto=format&fit=crop&crop=face',
    rating: 5,
    quote:
      "Before working with Maricel Financial, I had no idea where to start with insurance or savings. Marlon patiently walked me through every option and built a plan I actually understand. I finally feel financially secure.",
  },
  {
    name: 'Ryan & Carla Reyes',
    role: 'Young Family, Cebu',
    avatar: 'https://images.unsplash.com/photo-1612192279155-f7fab0a4f377?w=80&h=80&q=80&auto=format&fit=crop&crop=face',
    rating: 5,
    quote:
      "We came in overwhelmed with a new baby and no real savings plan. They created a roadmap for our education fund and life insurance that fits perfectly within our budget. We couldn't be more grateful.",
  },
  {
    name: 'Kenneth Villanueva',
    role: 'Entrepreneur, Quezon City',
    avatar: 'https://images.unsplash.com/photo-1543879739-ab87be3df369?w=80&h=80&q=80&auto=format&fit=crop&crop=face',
    rating: 5,
    quote:
      "Running a business means unpredictable income. Marlon built a flexible investment strategy that accounts for seasonal fluctuations. My portfolio has grown steadily and I have peace of mind I never had before.",
  },
  {
    name: 'Maria Concepcion',
    role: 'Nurse, OFW',
    avatar: 'https://images.unsplash.com/photo-1633111671231-b96e976ab6f1?w=80&h=80&q=80&auto=format&fit=crop&crop=face',
    rating: 5,
    quote:
      "Being abroad makes it hard to manage finances back home. Maricel Financial Solutions handled everything remotely, with full transparency. My retirement plan and health coverage are now completely sorted.",
  },
  {
    name: 'Patrick Lim',
    role: 'IT Professional, Makati',
    avatar: 'https://images.unsplash.com/photo-1603252109612-24fa03d145c8?w=80&h=80&q=80&auto=format&fit=crop&crop=face',
    rating: 5,
    quote:
      "I was skeptical at first, but the honest advice and zero-pressure approach changed my mind completely. They genuinely care about your outcome, not just the sale. Highly recommend to anyone serious about their future.",
  },
  {
    name: 'Josefina Cruz',
    role: 'Teacher & Mother of 3, Davao',
    avatar: 'https://images.unsplash.com/photo-1627146733272-dfecc12a4c29?w=80&h=80&q=80&auto=format&fit=crop&crop=face',
    rating: 5,
    quote:
      "On a teacher's salary, I never thought I could invest or secure proper insurance. Marlon showed me it was possible and made it affordable. Three kids now have education funds. That means everything to me.",
  },
]

const [featured, ...rest] = testimonials

function StarRow({ rating, dark = false }: { rating: number; dark?: boolean }) {
  return (
    <div className="flex items-center gap-1" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: rating }).map((_, i) => (
        <Star
          key={i}
          className="w-4 h-4 fill-[#f97316] text-[#f97316]"
          aria-hidden="true"
        />
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-24 lg:py-32 section-surface overflow-hidden"
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section header */}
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

        {/* Featured testimonial — Babun-style full-width dark card */}
        <article
          className="relative rounded-2xl p-10 lg:p-14 mb-8 overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 100%)' }}
        >
          {/* Dot-grid texture */}
          <div
            className="absolute inset-0 pointer-events-none"
            aria-hidden="true"
            style={{
              backgroundImage: 'radial-gradient(rgba(96,165,250,0.09) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />
          {/* Large decorative quote mark */}
          <span
            className="absolute top-6 right-10 font-headline text-[10rem] leading-none text-white/[0.05] select-none pointer-events-none"
            aria-hidden="true"
          >
            &ldquo;
          </span>

          <div className="relative grid lg:grid-cols-[1fr_auto] gap-10 items-end">
            <div className="flex flex-col gap-6">
              <StarRow rating={featured.rating} dark />
              <blockquote>
                <p className="font-headline text-2xl lg:text-3xl text-white leading-snug text-pretty">
                  &ldquo;{featured.quote}&rdquo;
                </p>
              </blockquote>
              <div className="flex items-center gap-4">
                <img
                  src={featured.avatar}
                  alt={`Portrait of ${featured.name}`}
                  width={48}
                  height={48}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#3b82f6]/50"
                />
                <div>
                  <p className="font-link text-sm font-semibold text-white">{featured.name}</p>
                  <p className="font-body text-xs text-slate-400 mt-0.5">{featured.role}</p>
                </div>
              </div>
            </div>

            {/* Review count badge */}
            <div
              className="flex-shrink-0 flex flex-col items-center justify-center text-center rounded-2xl px-8 py-6 border border-white/10"
              style={{ background: 'rgba(255,255,255,0.05)' }}
            >
              <span className="font-headline text-5xl text-white">5.00</span>
              <StarRow rating={5} dark />
              <span className="font-body text-xs text-slate-400 mt-2">27k+ Reviews</span>
            </div>
          </div>
        </article>

        {/* Remaining testimonials grid */}
        <div className="columns-1 sm:columns-2 lg:columns-2 gap-6 space-y-6">
          {rest.map(({ name, role, avatar, rating, quote }) => (
            <article
              key={name}
              className="break-inside-avoid bg-white rounded-2xl p-7 border border-slate-100 hover:border-[#3b82f6]/20 hover:shadow-xl hover:shadow-[#3b82f6]/6 transition-all duration-300"
            >
              <StarRow rating={rating} />
              <blockquote className="mt-4 mb-6">
                <p className="font-body text-slate-600 text-sm leading-relaxed">&ldquo;{quote}&rdquo;</p>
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
