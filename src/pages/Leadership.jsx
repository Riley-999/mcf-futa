import PageWrapper from '../components/layout/PageWrapper'
import PageBanner from '../components/ui/PageBanner'

// TODO: build this page. See DESIGN.md before starting.
import { exco } from '../data/exco'

export default function Leadership() {
  const [president, ...others] = exco

  return (
    <div className="bg-paper text-ink">
      <section className="bg-brand-navy-deep text-white">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-8 px-6 py-12 md:flex-row md:gap-12 md:py-16">
          <img
            src={president.photo}
            alt={president.name}
            width="480"
            height="640"
            className="aspect-[3/4] w-full max-w-xs rounded-sm object-cover md:max-w-sm"
          />
          <div className="text-center md:text-left">
            <h1 className="text-sm uppercase tracking-widest text-white/70">Leadership</h1>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl">{president.name}</h2>
            <p className="mt-2 text-lg text-white/80">{president.role}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-12">
        <ul className="grid gap-x-12 md:grid-cols-2">
          {others.map((member) => (
            <li
              key={member.name}
              className="flex items-center gap-4 border-b border-rule py-5"
            >
              <img
                src={member.photo}
                alt={member.name}
                width="96"
                height="128"
                className="h-32 w-24 shrink-0 rounded-sm object-cover"
              />
              <div>
                <h3 className="font-serif text-xl">{member.name}</h3>
                <p className="text-ink-soft">{member.role}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}