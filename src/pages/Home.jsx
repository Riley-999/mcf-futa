import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import PageWrapper from '../components/layout/PageWrapper'
import Reveal from '../components/ui/Reveal'
import { verses } from '../data/verses'
import { schedule } from '../data/schedule'
import speaker from '../assets/images/moments/moment-1.jpg'
import prayer from '../assets/images/moments/moment-3.jpg'
import crusade from '../assets/images/moments/moment-4.jpg'
import gathering from '../assets/images/moments/moment-5.jpg'

const todaysVerse = verses[Math.floor(Date.now() / 86_400_000) % verses.length]

function VerseOfTheDay() {
  const verse = todaysVerse

  return (
    <section className="border-y border-rule" aria-labelledby="verse-label">
      <div className="max-w-6xl mx-auto px-5 py-10 md:py-12 grid md:grid-cols-[180px_1fr] gap-4 md:gap-10">
        <p id="verse-label" className="text-xs uppercase tracking-[0.18em] text-brand-red font-semibold">
          Verse of the day
        </p>
        <figure>
          <blockquote className="font-serif text-2xl md:text-3xl leading-snug text-ink">
            {verse.text}
          </blockquote>
          <figcaption className="mt-3 text-sm text-ink-soft">{verse.ref}</figcaption>
        </figure>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <PageWrapper>
      <section className="bg-brand-navy-deep pt-16">
        <div className="max-w-6xl mx-auto px-5 py-14 md:py-20 grid lg:grid-cols-12 gap-12 items-center">
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <p className="text-xs uppercase tracking-[0.18em] text-white/50 mb-6">
              Methodist Campus Fellowship · FUTA · Since 1996
            </p>
            <h1 className="font-serif text-white font-semibold text-5xl sm:text-6xl lg:text-7xl leading-[1.04]">
              God's Battle Axe on campus.
            </h1>
            <p className="text-white/65 text-lg mt-6 max-w-lg leading-relaxed">
              Reviving the Wesleyan heritage and possessing our generation for Christ.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link
                to="/about"
                className="bg-brand-red hover:bg-brand-red-dark transition-colors text-white text-sm font-semibold px-6 py-3 rounded-sm"
              >
                Our story
              </Link>
              <Link to="/leadership" className="text-white/80 hover:text-white text-sm underline underline-offset-4 decoration-white/30">
                Meet the executives
              </Link>
            </div>
          </motion.div>

          <motion.div
            className="lg:col-span-5 relative pb-10 pl-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <img
              src={speaker}
              alt="A member ministering at an MCF FUTA service"
              className="w-full aspect-[4/5] object-cover object-[35%_center] rounded-sm"
              width="800"
              height="600"
            />
            <img
              src={prayer}
              alt="Members praying together at the Secret Place prayer summit"
              className="absolute bottom-0 left-0 w-1/2 aspect-[4/3] object-cover rounded-sm border-4 border-brand-navy-deep"
              width="800"
              height="600"
              loading="lazy"
            />
          </motion.div>
        </div>
      </section>

      <VerseOfTheDay />

      <section className="max-w-6xl mx-auto px-5 py-20 md:py-28" aria-labelledby="story-heading">
        <div className="grid md:grid-cols-12 gap-10 md:gap-14">
          <Reveal className="md:col-span-4">
            <p className="font-serif text-brand-red text-8xl md:text-9xl font-medium leading-none" aria-hidden="true">
              1996
            </p>
            <p className="text-xs uppercase tracking-[0.18em] text-ink-soft mt-4">22 February</p>
          </Reveal>
          <Reveal className="md:col-span-7 md:col-start-6" delay={0.1}>
            <h2 id="story-heading" className="font-serif text-3xl md:text-4xl font-semibold leading-tight">
              From a burden came a vision. From a vision came a fellowship.
            </h2>
            <p className="text-ink-soft leading-relaxed mt-5">
              At the Methodist Campus Fellowship national conference in 1996, a burden was laid on Methodist
              youths for students who had drifted from the church or never met Christ on campus. Bro. Akinwale
              Oluwafemi Oke left that conference with an assignment: establish the fellowship at the Federal
              University of Technology, Akure.
            </p>
            <p className="text-ink-soft leading-relaxed mt-4">
              On 22 February 1996, three brothers gathered for the first time. Generations of students have
              passed through MCF FUTA since.
            </p>
            <Link to="/about" className="inline-block mt-6 text-brand-navy font-semibold text-sm underline underline-offset-4 decoration-brand-navy/30 hover:decoration-brand-navy">
              Read the full story
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 pb-20 md:pb-28" aria-label="Fellowship photos">
        <div className="grid md:grid-cols-12 gap-4 md:gap-5 items-end">
          <Reveal className="md:col-span-8">
            <img
              src={gathering}
              alt="A large group of MCF FUTA members gathered outside"
              className="w-full aspect-[16/10] object-cover rounded-sm"
              width="800"
              height="600"
              loading="lazy"
            />
          </Reveal>
          <Reveal className="md:col-span-4" delay={0.1}>
            <img
              src={crusade}
              alt="Open-air crusade held by the fellowship at dusk"
              className="w-full aspect-[4/5] object-cover rounded-sm"
              width="800"
              height="600"
              loading="lazy"
            />
            <Link to="/gallery" className="inline-block mt-4 text-brand-navy font-semibold text-sm underline underline-offset-4 decoration-brand-navy/30 hover:decoration-brand-navy">
              See more in the gallery
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="bg-brand-navy-deep text-white" aria-labelledby="meet-heading">
        <div className="max-w-6xl mx-auto px-5 py-16 md:py-20 grid md:grid-cols-12 gap-8 md:gap-14">
          <div className="md:col-span-4">
            <p className="text-xs uppercase tracking-[0.18em] text-white/50 mb-4">Join us</p>
            <h2 id="meet-heading" className="font-serif text-3xl md:text-4xl font-semibold leading-tight">
              When we meet
            </h2>
          </div>
          <ul className="md:col-span-8 md:col-start-6">
            {schedule.map(item => (
              <li key={item.day} className="grid sm:grid-cols-[140px_1fr_auto] gap-x-6 gap-y-1 py-5 border-t border-white/15 last:border-b">
                <span className="text-brand-red-light font-semibold text-sm uppercase tracking-wider">{item.day}</span>
                <span className="font-serif text-xl">{item.name}</span>
                <span className="text-white/60 text-sm sm:text-right">{item.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-brand-navy py-16 md:py-20" aria-label="Vision">
        <div className="max-w-6xl mx-auto px-5">
          <p className="text-xs uppercase tracking-[0.18em] text-white/50 mb-5">Our vision</p>
          <p className="font-serif text-white text-3xl md:text-5xl leading-tight max-w-3xl">
            Reviving the Wesleyan heritage and possessing our generation for Christ.
          </p>
        </div>
      </section>
    </PageWrapper>
  )
}
