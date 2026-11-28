export default function PageBanner({ title, subtitle }) {
  return (
    <header className="bg-brand-navy-deep pt-32 pb-14">
      <div className="max-w-6xl mx-auto px-5">
        <h1 className="font-serif text-white text-4xl md:text-5xl font-semibold">{title}</h1>
        {subtitle && <p className="text-white/60 mt-3 max-w-xl">{subtitle}</p>}
      </div>
    </header>
  )
}
