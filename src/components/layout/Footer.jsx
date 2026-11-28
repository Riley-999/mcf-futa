import { Link } from 'react-router-dom'
import logo from '../../assets/images/logo.png'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="bg-brand-navy-deep text-white">
      <div className="max-w-6xl mx-auto px-5 py-12 grid gap-10 md:grid-cols-[1.5fr_1fr]">
        <div className="flex gap-4">
          <img src={logo} alt="" className="w-12 h-12 shrink-0" />
          <div>
            <p className="font-serif text-xl font-semibold">Methodist Campus Fellowship</p>
            <p className="text-white/60 text-sm mt-1">FUTA, Akure. God's Battle Axe.</p>
          </div>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/70 md:justify-end content-start">
          <Link to="/about" className="hover:text-white">About</Link>
          <Link to="/leadership" className="hover:text-white">Leadership</Link>
          <Link to="/events" className="hover:text-white">Events</Link>
          <Link to="/gallery" className="hover:text-white">Gallery</Link>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-5 py-5 flex flex-col sm:flex-row justify-between gap-1 text-xs text-white/40">
          <p>© {year} Methodist Campus Fellowship FUTA</p>
          <p>Built by the Publicity Unit</p>
        </div>
      </div>
    </footer>
  )
}
