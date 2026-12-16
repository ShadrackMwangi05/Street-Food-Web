import { useEffect, useLayoutEffect, useRef, useState } from 'react'

const hotel = 'SMG bites'
const pages = [
  { name: 'M and M', href: '#/', key: 'meals' },
  { name: 'Desserts', href: '#/desserts', key: 'desserts' },
  { name: 'Drinks', href: '#/drinks', key: 'drinks' },
  { name: 'About', href: '#/about', key: 'about' },
] as const

type IconName = 'burger' | 'pin' | 'down' | 'replay' | 'menu' | 'close' | 'check' | 'photo' | 'arrow' | 'spark'

function Icon({ name, className = 'size-5' }: { name: IconName; className?: string }) {
  const paths: Record<IconName, React.ReactNode> = {
    burger: <><path d="M3 10a9 7 0 0 1 18 0H3ZM3 18h18a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3Z"/><path d="M2.5 14h4l3 1.5 3-1.5h9M9 7h.01M14 5.8h.01"/></>,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    down: <path d="M12 4v15m-6-6 6 6 6-6"/>,
    replay: <path d="M3 11a9 9 0 1 1 2.7 7.4M3 4v7h7"/>,
    menu: <path d="M4 6h16M4 12h16M4 18h16"/>,
    close: <path d="m6 6 12 12M18 6 6 18"/>,
    check: <path d="m5 12 4 4L19 6"/>,
    photo: <><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="1.5"/><path d="m3 17 5-5 4 4 3-3 6 6"/></>,
    arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
    spark: <path d="M12 1.5c0 7-3.5 10.5-10.5 10.5 7 0 10.5 3.5 10.5 10.5 0-7 3.5-10.5 10.5-10.5-7 0-10.5-3.5-10.5-10.5Z" fill="currentColor" stroke="none"/>,
  }
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>{paths[name]}</svg>
}

const frame = 'mx-auto w-full max-w-[1328px] px-5 sm:px-9 lg:px-12'
const contactHref = '#/about/contact'
const button = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 text-sm font-bold transition-colors'
const checkered = 'h-3 bg-[conic-gradient(var(--color-tomato)_25%,transparent_0_50%,var(--color-tomato)_0_75%,transparent_0)] bg-size-[12px_12px]'

function Wordmark({ footer = false }: { footer?: boolean }) {
  return (
    <a href="#/" aria-label={`${hotel} – M and M`} className="inline-flex min-h-12 shrink-0 items-center gap-2.5 rounded-md">
      <span className={`grid size-10 place-items-center rounded-full ${footer ? 'bg-mustard text-cocoa' : 'bg-tomato text-cream'}`}><Icon name="burger" className="size-[22px]" /></span>
      <span className="font-display text-[30px] leading-none font-extrabold tracking-wide uppercase">{hotel}</span>
    </a>
  )
}

function Header({ current }: { current: string }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="relative z-10 bg-cream">
      <div className={`${frame} flex min-h-[76px] items-center justify-between gap-4`}>
        <Wordmark />
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex lg:gap-3">
          {pages.map((page) => <a key={page.key} href={page.href} aria-current={current === page.key ? 'page' : undefined} className={`flex min-h-11 items-center rounded-full px-4 text-sm font-bold transition-colors ${current === page.key ? 'bg-tomato text-cream' : 'hover:bg-crust'}`}>{page.name}</a>)}
        </nav>
        <a href={contactHref} className="hidden min-h-11 items-center gap-2 rounded-full border border-tomato px-4 text-sm font-bold text-tomato transition-colors hover:bg-tomato hover:text-cream md:inline-flex"><Icon name="pin" className="size-[17px]" /> Find us</a>
        <button type="button" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-tomato px-3.5 text-sm font-bold text-tomato md:hidden"><Icon name={open ? 'close' : 'menu'} /> Menu</button>
      </div>
      <nav id="mobile-nav" aria-label="Mobile navigation" hidden={!open} className={`${frame} pb-4 md:hidden`} onKeyDown={(event) => { if (event.key === 'Escape') { setOpen(false); document.querySelector<HTMLButtonElement>('[aria-controls="mobile-nav"]')?.focus() } }}>
        {pages.map((page) => <a key={page.key} href={page.href} onClick={() => setOpen(false)} aria-current={current === page.key ? 'page' : undefined} className={`flex min-h-11 items-center rounded-lg px-4 font-bold ${current === page.key ? 'bg-tomato text-cream' : 'hover:bg-crust'}`}>{page.name}</a>)}
      </nav>
      <div aria-hidden="true" className={checkered} />
    </header>
  )
}

const ingredients = [
  { image: 'heel', width: '83%', bottom: '0%', height: '24%', duration: 235, land: '-4px' },
  { image: 'patty', width: '88%', bottom: '14%', height: '29%', duration: 255, land: '-6px' },
  { image: 'cheese', width: '90%', bottom: '28%', height: '25%', duration: 230, land: '-3px' },
  { image: 'lettuce', width: '99%', bottom: '39%', height: '28%', duration: 285, land: '-2px' },
  { image: 'onion', width: '89%', bottom: '54%', height: '20%', duration: 230, land: '-3px' },
  { image: 'crown', width: '89%', bottom: '61%', height: '39%', duration: 265, land: '-4px' },
] as const
const imagePath = (name: string) => `${import.meta.env.BASE_URL}food/${name}.webp`

function BurgerStage({ playOnArrival }: { playOnArrival: boolean }) {
  const stageRef = useRef<HTMLDivElement>(null)
  const [run, setRun] = useState(0)
  const [loaded, setLoaded] = useState<string[]>([])
  const [failed, setFailed] = useState(false)
  const [stillFailed, setStillFailed] = useState(false)
  const ready = loaded.length === ingredients.length && !failed
  useEffect(() => {
    const stage = stageRef.current
    if (!ready || !stage) return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let pending = playOnArrival
    let awayFromTop = window.scrollY > 96
    let visible = false
    const playIfVisible = () => {
      if (!visible || !pending) return
      pending = false
      if (!reducedMotion.matches) setRun((previous) => previous + 1)
    }
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.25
      playIfVisible()
    }, { threshold: 0.25 })
    const onScroll = () => {
      if (window.scrollY > 96) awayFromTop = true
      else if (window.scrollY <= 24 && awayFromTop) {
        awayFromTop = false
        pending = true
        playIfVisible()
      }
    }
    visibility.observe(stage)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      visibility.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [playOnArrival, ready])

  return (
    <div ref={stageRef} className="relative isolate min-h-[295px] overflow-hidden rounded-[24px] bg-mustard sm:min-h-[390px] lg:min-h-[444px]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute top-[48%] left-1/2 aspect-square w-[66%] max-w-[376px] -translate-1/2 rounded-full border border-[#a95d1d]/35" />
        <div className="absolute top-[48%] left-1/2 aspect-square w-[71%] max-w-[404px] -translate-1/2 rounded-full border border-[#a95d1d]/25" />
        <Icon name="spark" className="absolute top-[37%] left-[12%] size-6 text-tomato sm:size-8" />
        <Icon name="spark" className="absolute right-[9%] bottom-[27%] size-4 text-tomato sm:size-6" />
        <Icon name="spark" className="absolute top-[26%] right-[20%] size-3 text-tomato sm:size-4" />
      </div>
      <span className="absolute top-4 left-4 z-10 flex items-center gap-2 rounded-full border border-cocoa/45 px-2.5 py-1 text-xs font-black tracking-[0.1em] uppercase sm:top-6 sm:left-6"><span aria-hidden="true" className="size-1.5 rounded-full bg-tomato" /> The Burger Build</span>
      <div aria-hidden="true" className="absolute top-4 right-4 z-10 grid size-[54px] rotate-[11deg] place-items-center rounded-full bg-tomato text-center font-display text-[15px] leading-[0.86] font-extrabold tracking-wide text-cream uppercase ring-1 ring-cream/80 ring-inset sm:top-6 sm:right-7 sm:size-[70px] sm:text-xl"><span>Built<br />to bite</span></div>
      <div role="img" aria-label={failed && stillFailed ? 'Burger photo unavailable' : 'A burger assembled from a toasted bottom bun, seared patty, cheese, lettuce, red onions and a sesame top bun.'} className="pointer-events-none absolute inset-0">
        <div key={run} style={{ '--shadow-time': `${ingredients[0].duration}ms` } as React.CSSProperties} className={`absolute bottom-[13.5%] left-1/2 h-[5%] w-[58%] max-w-[374px] -translate-x-1/2 rounded-[100%] bg-[#77401d]/40 blur-[9px] ${ready && run > 0 ? 'motion-safe:animate-[burger-shadow_var(--shadow-time)_ease-out_both]' : ''}`} />
        {!(failed && stillFailed) ? (
          <>
            {(!ready || failed) && !stillFailed && <img src={imagePath('burger')} alt="" onError={() => setStillFailed(true)} className="absolute bottom-[15%] left-1/2 h-[73%] w-[71%] max-w-[410px] -translate-x-1/2 object-contain object-bottom" />}
            {!failed && <div className="absolute bottom-[15%] left-1/2 h-[73%] w-[69%] max-w-[407px] -translate-x-1/2" key={`layers-${run}`}>
              {ingredients.map((part, index) => (
                <img key={part.image} src={imagePath(part.image)} alt="" draggable={false}
                  onLoad={() => setLoaded((old) => old.includes(part.image) ? old : [...old, part.image])}
                  onError={() => setFailed(true)}
                  className={`absolute left-1/2 -translate-x-1/2 select-none ${!ready ? 'invisible' : run > 0 ? 'motion-safe:animate-[burger-drop_var(--drop-time)_var(--drop-delay)_both]' : ''}`}
                  style={{ width: part.width, height: part.height, bottom: part.bottom, '--drop-time': `${part.duration}ms`, '--drop-delay': `${ingredients.slice(0, index).reduce((sum, prior) => sum + prior.duration, 0)}ms`, '--rebound': part.land } as React.CSSProperties} />
              ))}
            </div>}
          </>
        ) : <span className="absolute inset-0 grid place-items-center text-sm font-bold">Burger photo unavailable</span>}
      </div>
      <button type="button" onClick={() => setRun((old) => old + 1)} disabled={!ready} aria-label="Replay burger animation" className="absolute right-3 bottom-2 z-10 inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-bold hover:bg-cocoa/10 disabled:hidden motion-reduce:hidden sm:right-5"><Icon name="replay" className="size-4" /> Replay</button>
    </div>
  )
}

type MenuItem = { name: string; image?: string; alt?: string; description: string; sample?: boolean }

const meals: MenuItem[] = [
  { name: 'Burgers', image: 'burgers', alt: 'Sample sesame-bun burger on a red tray', description: 'Burger options and descriptions to be confirmed.' },
  { name: 'Fries', image: 'fries', alt: 'Sample golden fries in a red paper-lined basket', description: 'Fries options and descriptions to be confirmed.' },
  { name: 'Hot Dogs', image: 'hot-dogs', alt: 'Sample hot dog with mustard on parchment', description: 'Hot dog options and descriptions to be confirmed.' },
  { name: 'Sausages', image: 'sausages', alt: 'Sample grilled sausages on red butcher paper', description: 'Sausage options and descriptions to be confirmed.' },
  { name: 'Shawarmas', image: 'shawarmas', alt: 'Sample shawarma wraps cut in half on parchment', description: 'Shawarma options and descriptions to be confirmed.' },
  { name: 'Smocha', description: 'Awaiting the hotel’s photo and description.' },
  { name: 'Roleggs', description: 'Awaiting the hotel’s photo and description.' },
]
const desserts: MenuItem[] = [
  { name: 'Chocolate Brownie', image: 'brownie', alt: 'Chocolate brownie on a caramel-colored plate', description: 'An example of how a dessert will appear on the menu.', sample: true },
  { name: 'Berry Cheesecake', image: 'cheesecake', alt: 'Slice of cheesecake topped with berry sauce', description: 'An example of how a dessert will appear on the menu.', sample: true },
]
const drinks: MenuItem[] = [
  { name: 'Iced Citrus Cooler', image: 'citrus', alt: 'Iced citrus drink with lime in a tall glass', description: 'An example of how a drink will appear on the menu.', sample: true },
  { name: 'Iced Cola', image: 'cola', alt: 'Glass of cola with ice and condensation', description: 'An example of how a drink will appear on the menu.', sample: true },
]

function FoodCard({ item, accent = 'meals' }: { item: MenuItem; accent?: 'meals' | 'desserts' | 'drinks' }) {
  const [imageError, setImageError] = useState(false)
  const badge = accent === 'drinks' ? 'bg-pickle text-cream' : accent === 'desserts' ? 'bg-caramel text-cream' : 'bg-cream text-cocoa'
  return (
    <article className="overflow-hidden rounded-[20px] border border-edge bg-paper">
      <div className="relative aspect-[1.72] overflow-hidden bg-crust">
        {item.image && !imageError
          ? <img src={imagePath(item.image)} alt={item.alt ?? ''} onError={() => setImageError(true)} className="size-full object-cover" />
          : <div className="grid size-full place-content-center justify-items-center gap-2 px-4 text-center text-sm font-bold text-muted"><Icon name="photo" className="size-6" /> {item.image ? 'Photo unavailable' : 'Owner photo pending'}</div>}
        {(item.sample || (item.image && !imageError)) && <span className={`absolute top-3 left-3 rounded-full px-2.5 py-1 text-xs font-extrabold tracking-wide uppercase ${badge}`}>{item.sample ? 'Sample item' : 'Illustrative photo'}</span>}
      </div>
      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h3 className="font-display text-[31px] leading-none font-bold">{item.name}</h3>
          <span className="text-sm font-bold text-muted">Price pending</span>
        </div>
        <p className="mt-2.5 text-sm leading-relaxed text-muted">{item.description}</p>
      </div>
    </article>
  )
}

function MealsPage({ playOnArrival }: { playOnArrival: boolean }) {
  const [filter, setFilter] = useState('All')
  const shown = filter === 'All' ? meals : meals.filter((item) => item.name === filter)
  return (
    <>
      <section className={`${frame} grid items-center gap-8 pt-8 pb-10 sm:pt-11 sm:pb-13 min-[56.25rem]:grid-cols-[minmax(0,1.03fr)_minmax(0,1fr)] lg:gap-9`}>
        <div className="@container">
          <span className="inline-flex items-center gap-2 rounded-full bg-crust px-3.5 py-1.5 text-sm font-black tracking-[0.12em] text-tomato uppercase"><Icon name="spark" className="size-3.5" /> Main Meals</span>
          <h1 id="page-title" tabIndex={-1} className="mt-3 font-display text-[clamp(2rem,18cqw,7.2rem)] leading-[0.82] font-extrabold tracking-[-0.025em] uppercase">Big bites.<br /><span className="text-tomato">Bold flavors.</span></h1>
          <p className="mt-6 max-w-[410px] text-base leading-relaxed text-muted sm:text-lg">From juicy burgers and crispy fries to shawarmas, smocha, and roleggs, find your next favorite bite.</p>
          <div className="mt-6 flex flex-wrap items-center gap-3.5 sm:mt-8">
            <a href="#/menu" className={`${button} bg-tomato text-cream hover:bg-[#991c25]`}>Explore the menu <Icon name="down" className="size-4" /></a>
            <a href={contactHref} className={`${button} border border-edge hover:bg-crust`}><Icon name="pin" className="size-[17px] text-tomato" /> Find us</a>
          </div>
        </div>
        <BurgerStage playOnArrival={playOnArrival} />
      </section>
      <section aria-labelledby="menu" className={`${frame} pb-16 sm:pb-20`}>
        <div className="border-t border-edge pt-8 sm:pt-9">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
            <div>
              <p className="flex items-center gap-2 text-sm font-black tracking-[0.14em] text-tomato uppercase"><span className="h-px w-6 bg-tomato" /> The Menu</p>
              <h2 id="menu" tabIndex={-1} className="mt-1 scroll-mt-6 font-display text-6xl leading-none font-extrabold uppercase sm:text-7xl">Main Meals</h2>
            </div>
            <p className="text-sm leading-relaxed text-muted sm:mb-1 sm:text-base">Pick a category to find your next bite.</p>
          </div>
          <div role="group" aria-label="Meal categories" className="mt-5 flex flex-wrap gap-2 sm:mt-6">
            {['All', ...meals.map((item) => item.name)].map((label) => (
              <button type="button" key={label} aria-pressed={filter === label} onClick={() => setFilter(label)} className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border px-4 text-sm font-bold transition-colors ${filter === label ? 'border-tomato bg-tomato text-cream' : 'border-edge bg-paper hover:bg-crust'}`}>
                {filter === label && <Icon name="check" className="size-3.5" />}{label}
              </button>
            ))}
          </div>
          <p className="sr-only" role="status">{shown.length} {shown.length === 1 ? 'category' : 'categories'} shown</p>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 min-[60rem]:grid-cols-3">{shown.map((item) => <FoodCard key={item.name} item={item} />)}</div>
        </div>
      </section>
    </>
  )
}

function OtherMenu({ kind }: { kind: 'desserts' | 'drinks' }) {
  const sweet = kind === 'desserts'
  return (
    <div className={`${frame} pt-8 pb-16 sm:pt-11 sm:pb-20`}>
      <section className={`relative isolate overflow-hidden rounded-[24px] p-7 sm:px-11 sm:py-12 ${sweet ? 'bg-[#f4d5ad] text-caramel' : 'bg-[#dce9d5] text-pickle'}`}>
        <Icon name="spark" className="absolute top-9 right-9 -z-10 hidden size-21 sm:block" />
        <Icon name="spark" className="absolute right-23 bottom-8 -z-10 hidden size-8 sm:block" />
        <p className="text-sm font-black tracking-[0.14em] uppercase">The Menu</p>
        <h1 id="page-title" tabIndex={-1} className="mt-2 font-display text-[clamp(4rem,12vw,7.5rem)] leading-[0.85] font-extrabold tracking-tight uppercase">{sweet ? 'Desserts' : 'Drinks'}</h1>
        <p className="mt-5 text-lg font-semibold text-cocoa">{sweet ? 'Save room for something sweet.' : 'Something cold to go with your meal.'}</p>
      </section>
      <section className="mt-8 sm:mt-10" aria-labelledby="sample-heading">
        <h2 id="sample-heading" className="font-display text-4xl leading-none font-extrabold text-cocoa uppercase">Menu preview</h2>
        <p className="mt-2 text-base text-muted">These sample items show the layout only. The {kind} menu hasn’t been confirmed.</p>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{(sweet ? desserts : drinks).map((item) => <FoodCard key={item.name} item={item} accent={kind} />)}</div>
      </section>
    </div>
  )
}

const contacts: { label: string; value: string; href?: string }[] = [
  { label: 'Address', value: '1930-2445' },
  { label: 'Phone', value: '0705481666', href: 'tel:+254705481666' },
  { label: 'WhatsApp', value: '0705481666', href: 'https://wa.me/254705481666' },
  { label: 'Email', value: 'shadrackmwangi281@gmail.com', href: 'mailto:shadrackmwangi281@gmail.com' },
  { label: 'Opening hours', value: '7:00 AM–1:00 AM (next day)' },
  { label: 'Directions', value: 'First floor of Apex Complex, opposite Ruiru Carrefour.' },
  { label: 'Social media', value: 'Instagram: @Shadrack_m.exe', href: 'https://www.instagram.com/Shadrack_m.exe/' },
]

function About() {
  return (
    <div className={`${frame} grid gap-7 pt-8 pb-16 sm:pt-11 sm:pb-20 lg:grid-cols-[0.85fr_1.15fr]`}>
      <section className="self-start rounded-[24px] bg-mustard p-7 sm:p-10">
        <p className="flex items-center gap-2 text-sm font-black tracking-[0.14em] uppercase"><Icon name="spark" className="size-4 text-tomato" /> Our story</p>
        <h1 id="page-title" tabIndex={-1} className="mt-3 font-display text-[clamp(4rem,10vw,7rem)] leading-[0.84] font-extrabold tracking-tight uppercase">About</h1>
        <p className="mt-5 max-w-sm text-lg font-semibold">{hotel} is a casual spot for burgers, fries, and street-food favorites.</p>
        <p className="mt-3 max-w-sm text-base">The hotel’s own story will be added when it’s available.</p>
        <a href="#/menu" className={`${button} mt-6 bg-tomato text-cream hover:bg-[#991c25]`}>Explore the menu <Icon name="arrow" className="size-4" /></a>
      </section>
      <section aria-labelledby="contact" className="rounded-[24px] border border-edge bg-paper p-6 sm:p-9">
        <h2 id="contact" tabIndex={-1} className="flex scroll-mt-6 items-center gap-3 font-display text-5xl leading-none font-extrabold uppercase"><Icon name="pin" className="size-8 text-tomato" /> Find us</h2>
        <p className="mt-3 text-base text-muted">Get in touch with {hotel}.</p>
        <dl className="mt-4 divide-y divide-edge">
          {contacts.map(({ label, value, href }) => (
            <div key={label} className="grid items-center gap-x-4 py-2 text-sm sm:grid-cols-[130px_minmax(0,1fr)] sm:text-base">
              <dt className="font-bold">{label}</dt>
              <dd className="[overflow-wrap:anywhere] text-muted">
                {href
                  ? <a href={href} className="inline-grid min-h-11 content-center rounded-sm font-bold text-tomato underline underline-offset-4 hover:text-cocoa">{value}</a>
                  : <span className="inline-grid min-h-11 content-center">{value}</span>}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  )
}

function Footer({ current }: { current: string }) {
  return (
    <footer className="bg-cocoa text-cream">
      <div aria-hidden="true" className={checkered} />
      <div className={`${frame} flex flex-col items-start justify-between gap-4 py-6 md:flex-row md:items-center md:py-8`}>
        <Wordmark footer />
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-4 md:shrink-0 md:flex-nowrap lg:gap-x-6">
          {pages.map((page) => <a key={page.key} href={page.href} aria-current={current === page.key ? 'page' : undefined} className={`inline-flex min-h-11 items-center text-sm font-bold underline-offset-4 hover:underline ${current === page.key ? 'underline' : ''}`}>{page.name}</a>)}
        </nav>
        <a href={contactHref} className="inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-bold text-mustard underline-offset-4 hover:underline"><Icon name="pin" className="size-4" /> Contact details</a>
      </div>
    </footer>
  )
}

function getRoute() {
  return window.location.hash.replace(/^#\/?/, '') || '/'
}

function goToAnchor(anchor: string) {
  const target = document.getElementById(anchor)
  target?.focus({ preventScroll: true })
  target?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
}

export default function App() {
  const [route, setRoute] = useState(getRoute)
  const previousRoute = useRef(route)
  const current = route.startsWith('about') ? 'about' : route === 'desserts' || route === 'drinks' ? route : 'meals'
  useEffect(() => {
    const update = () => setRoute(getRoute())
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  useLayoutEffect(() => {
    document.title = `${pages.find((page) => page.key === current)?.name} | ${hotel}`
    const anchor = route === 'menu' ? 'menu' : route === 'about/contact' ? 'contact' : undefined
    if (anchor) {
      goToAnchor(anchor)
    } else {
      if (previousRoute.current !== route) {
        window.scrollTo(0, 0)
        document.getElementById('page-title')?.focus({ preventScroll: true })
      }
    }
    previousRoute.current = route
  }, [route, current])

  return (
    <div className="flex min-h-screen flex-col" onClick={(event) => {
      const href = (event.target as Element).closest('a')?.getAttribute('href')
      if (href !== window.location.hash || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
      if (route === 'menu' || route === 'about/contact') {
        event.preventDefault()
        goToAnchor(route === 'menu' ? 'menu' : 'contact')
      } else {
        window.scrollTo(0, 0)
      }
    }}>
      <Header key={route} current={current} />
      <main className="flex-1">
        {current === 'meals' ? <MealsPage playOnArrival={route !== 'menu'} /> : current === 'about' ? <About /> : <OtherMenu key={current} kind={current} />}
      </main>
      <Footer current={current} />
    </div>
  )
}
