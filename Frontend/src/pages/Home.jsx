import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, MessageCircle, Phone, MapPin, Clock, ShieldCheck, Smartphone, SprayCan, Headphones, Plus } from 'lucide-react'
import { api } from '../api'
import ProductCard from '../components/ProductCard'
import ProductCardSkeleton from '../components/ProductCardSkeleton'
import Seo from '../components/Seo'
import useReveal from '../lib/useReveal'
import { faqs } from '../content/faq'
import { STORE } from '../content/store'
import { WHATSAPP_NUMBER, SHOP_NAME } from '../config'
import { PAD, btnGlow, btnGhost, btnOutline, btnSolid, eyebrow, eyebrowGlow, linkArrow, pgrid, emptyState, faqItem, faqSummary } from '../components/ui/styles'
import StoreFront from '../assets/store-front.jpeg'
import StoreInterior from '../assets/store-interior.jpeg'

// Three.js is loaded after first paint so the hero copy appears immediately.
const PhoneScene = lazy(() => import('../three/PhoneScene'))

const CATEGORIES = [
  { key: 'mobile', label: 'Smartphones', Icon: Smartphone, blurb: 'Checked, IMEI-verified devices.' },
  { key: 'perfume', label: 'Perfumes', Icon: SprayCan, blurb: 'Hand-picked, tested fragrances.' },
  { key: 'headphone', label: 'Accessories', Icon: Headphones, blurb: 'Audio and everyday essentials.' },
]

const sceneBase = `relative z-[3] flex min-h-svh items-center pb-12 pt-24 ${PAD}`
const sceneTitle = 'font-display text-[clamp(2.2rem,4.6vw,4rem)] font-bold leading-[1.02] tracking-[-0.035em] text-inherit'
const sceneNum = 'mb-3 block font-display text-[4rem] font-bold leading-[.8] tracking-[-0.06em] text-transparent opacity-30 [-webkit-text-stroke:1.5px_currentColor] md:mb-5 md:text-[clamp(5rem,12vw,9rem)]'
const copyDark = 'mt-5 max-w-[30rem] text-[clamp(1rem,1.25vw,1.15rem)] leading-relaxed text-text-light/75'
const copyLight = 'mt-5 max-w-[30rem] text-[clamp(1rem,1.25vw,1.15rem)] leading-relaxed text-text-secondary'
const blockIvory = `bg-[#f4efe6] py-16 text-text-primary md:py-28 ${PAD}`
const blockTitle = 'font-display text-[clamp(2rem,4.2vw,3.4rem)] leading-[1.02] tracking-[-0.035em]'

const waHref = WHATSAPP_NUMBER ? `https://wa.me/${WHATSAPP_NUMBER}` : null

export default function Home() {
  const rootRef = useRef(null)
  const [products, setProducts] = useState([])
  const [status, setStatus] = useState('loading') // loading | ready | error
  const [entered, setEntered] = useState(false)

  const load = () => {
    setStatus('loading')
    api.getProducts({ inStock: 'true' })
      .then((items) => { setProducts(items || []); setStatus('ready') })
      .catch(() => setStatus('error'))
  }
  useEffect(() => {
    let alive = true
    api.getProducts({ inStock: 'true' })
      .then((items) => { if (alive) { setProducts(items || []); setStatus('ready') } })
      .catch(() => { if (alive) setStatus('error') })
    const t = requestAnimationFrame(() => setEntered(true))
    return () => { alive = false; cancelAnimationFrame(t) }
  }, [])

  useReveal(rootRef, [status])

  const counts = useMemo(() => {
    const c = { mobile: 0, perfume: 0, headphone: 0 }
    products.forEach((p) => { if (c[p.category] !== undefined) c[p.category] += 1 })
    return c
  }, [products])
  const featured = products.slice(0, 8)

  return (
    <div ref={rootRef} className={`home ${entered ? 'is-entered' : ''}`}>
      <Seo
        title="Genuine smartphones, perfumes & accessories in Bannu"
        description="Hand-picked, IMEI-verified smartphones, perfumes and accessories from a family-run store in Bannu, KPK. Order on WhatsApp or visit the store."
      />
      <Suspense fallback={<div className="scene-bg" aria-hidden="true" />}><PhoneScene /></Suspense>

      {/* SCENE 0 — HERO */}
      <section className={`${sceneBase} text-text-light max-md:items-start max-md:pt-28`} data-scene="0" data-theme="dark" aria-labelledby="hero-title">
        <div className="w-full max-w-[46rem]">
          <p className={`${eyebrowGlow} hero-rise`} style={{ '--d': '0.05s' }}>Bannu · Genuine devices</p>
          <h1 id="hero-title" className="font-display text-[clamp(2.1rem,9vw,3rem)] font-bold leading-[.98] tracking-[-0.045em] text-text-light md:whitespace-nowrap md:text-[clamp(2.5rem,5.6vw,5.4rem)]">
            <span className="hero-line"><span style={{ '--d': '0.12s' }}>The phone you want.</span></span>
            <span className="hero-line"><span style={{ '--d': '0.24s' }}>Verified before</span></span>
            <span className="hero-line"><span style={{ '--d': '0.36s' }}>you buy it.</span></span>
          </h1>
          <p className={`${copyDark} hero-rise max-md:text-[.95rem]`} style={{ '--d': '0.55s' }}>
            A family-run store for genuine smartphones, fragrances and audio. Every device is checked and every IMEI is verified.
          </p>
          <div className="hero-rise mt-8 flex flex-wrap gap-3 max-md:absolute max-md:inset-x-5 max-md:bottom-24 max-md:mt-0 max-md:flex-nowrap [&>*]:max-md:flex-1 [&>*]:max-md:px-4 [&>*]:max-md:text-[.85rem]" style={{ '--d': '0.7s' }}>
            <Link to="/shop" className={btnGlow}>Shop the collection <ArrowRight className="h-4 w-4" /></Link>
            {waHref ? (
              <a href={waHref} target="_blank" rel="noreferrer" className={btnGhost}><MessageCircle className="h-4 w-4" /> Chat on WhatsApp</a>
            ) : (
              <Link to="/contact" className={btnGhost}><MapPin className="h-4 w-4" /> Visit the store</Link>
            )}
          </div>
        </div>
      </section>

      {/* SCENE 1 — DESIGN REVEAL */}
      <section id="scene-1" className={`${sceneBase} text-text-primary max-md:items-end`} data-scene="1" data-theme="light" aria-labelledby="s1-title">
        <div className="ml-auto w-full max-w-[34rem]" data-reveal>
          <span className={sceneNum}>01</span>
          <h2 id="s1-title" className={sceneTitle}>See exactly what you’re buying.</h2>
          <p className={copyLight}>
            Every listing shows the real colour, PTA status and battery health where they apply. No stock photos pretending to be your phone.
          </p>
        </div>
      </section>

      {/* SCENE 2 — CAMERA / DETAILS */}
      <section className={`${sceneBase} text-text-light max-md:items-start`} data-scene="2" data-theme="dark" aria-labelledby="s2-title">
        <div className="w-full max-w-[34rem]" data-reveal>
          <span className={sceneNum}>02</span>
          <h2 id="s2-title" className={sceneTitle}>Handpicked, then verified.</h2>
          <p className={copyDark}>
            We carefully select every smartphone and verify its IMEI before it ever reaches the shelf.
          </p>
        </div>
      </section>

      {/* SCENE 3 — PREMIUM TECHNOLOGY / PROFILE */}
      <section className={`${sceneBase} text-text-primary max-md:items-end`} data-scene="3" data-theme="light" aria-labelledby="s3-title">
        <div className="ml-auto w-full max-w-[34rem]" data-reveal>
          <span className={sceneNum}>03</span>
          <h2 id="s3-title" className={sceneTitle}>Buy it your way.</h2>
          <p className={copyLight}>
            Order on WhatsApp, call the store, or come and hold it first. We’ll confirm availability and walk you through the details.
          </p>
          <Link to="/faq" className={linkArrow}>How ordering works <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
      </section>

      {/* SCENE 4 — DISCOVERY, BRAND, FAQ (opaque; the phone is parked behind) */}
      <div className="relative z-[3]" data-scene="4">
        <section id="discover" className={blockIvory} data-theme="light" aria-labelledby="discover-title">
          <div className="mx-auto max-w-[82rem]">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-5" data-reveal>
              <div>
                <p className={eyebrow}>Product discovery</p>
                <h2 id="discover-title" className={blockTitle}>On the shelf right now</h2>
              </div>
              <Link to="/shop" className={btnOutline}>View everything <ArrowRight className="h-4 w-4" /></Link>
            </div>

            <div className="mb-12 grid gap-3.5 md:grid-cols-3" data-reveal>
              {CATEGORIES.map(({ key, label, Icon, blurb }) => (
                <Link key={key} to={`/shop?category=${key}`} className="group relative grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-1 rounded-[1.2rem] border border-border bg-surface p-5 transition duration-300 hover:-translate-y-0.5 hover:border-brand hover:shadow-[0_18px_36px_-22px_rgba(201,74,6,.5)]">
                  <span className="row-span-2 grid h-11 w-11 place-items-center rounded-[.9rem] bg-brand/10 text-brand"><Icon className="h-5 w-5" /></span>
                  <span className="[&_small]:text-[.82rem] [&_small]:text-text-muted [&_strong]:block [&_strong]:font-display [&_strong]:text-[1.1rem] [&_strong]:text-text-primary">
                    <strong>{label}</strong>
                    <small>{blurb}</small>
                  </span>
                  <span className="col-start-2 text-[.78rem] font-semibold text-brand">
                    {status === 'ready' ? `${counts[key]} in stock` : '\u00A0'}
                  </span>
                  <ArrowUpRight className="absolute right-4 top-4 h-5 w-5 text-text-muted transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" aria-hidden="true" />
                </Link>
              ))}
            </div>

            {status === 'loading' && (
              <div className={pgrid} aria-busy="true">{Array.from({ length: 4 }).map((_, i) => <ProductCardSkeleton key={i} />)}</div>
            )}
            {status === 'error' && (
              <div className={emptyState}>
                <h3>We couldn’t load the products</h3>
                <p>The server may be waking up. Please try again in a moment.</p>
                <button type="button" className={btnSolid} onClick={load}>Try again</button>
              </div>
            )}
            {status === 'ready' && featured.length === 0 && (
              <div className={emptyState}>
                <h3>New stock is on its way</h3>
                <p>Nothing is listed right now. Message us and we’ll tell you what’s arriving.</p>
                <Link to="/contact" className={btnSolid}>Contact the store</Link>
              </div>
            )}
            {status === 'ready' && featured.length > 0 && (
              <div className={pgrid} data-reveal>
                {featured.map((p, i) => <ProductCard key={p._id} product={p} priority={i < 4} />)}
              </div>
            )}
          </div>
        </section>

        <section className={`bg-dark py-16 text-text-light md:py-28 ${PAD}`} data-theme="dark" aria-labelledby="brand-title">
          <div className="mx-auto grid max-w-[82rem] items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
            <div className="grid grid-cols-[1.2fr_1fr] gap-3 [&_img]:aspect-[4/5] [&_img]:h-full [&_img]:w-full [&_img]:rounded-[1.2rem] [&_img]:object-cover [&_img:last-child]:mt-10" data-reveal>
              <img src={StoreFront} alt={`The ${SHOP_NAME} storefront in Bannu`} loading="lazy" decoding="async" />
              <img src={StoreInterior} alt={`Inside ${SHOP_NAME}`} loading="lazy" decoding="async" />
            </div>
            <div data-reveal>
              <p className={eyebrowGlow}>Brand &amp; trust</p>
              <h2 id="brand-title" className={`${blockTitle} text-text-light`}>A family-run store in the heart of Bannu.</h2>
              <p className="mt-5 max-w-lg text-[1.05rem] leading-relaxed text-text-light-muted">
                We carefully handpick every smartphone, verify every IMEI, and test every fragrance. We don’t just sell products; we build relationships.
              </p>
              <ul className="mt-6 grid gap-3.5 text-[.95rem] text-[#e7dfd1] [&_a]:underline [&_a]:underline-offset-4 [&_li]:flex [&_li]:items-start [&_li]:gap-3 [&_svg]:mt-0.5 [&_svg]:flex-none [&_svg]:text-glow-soft">
                <li><ShieldCheck className="h-5 w-5" /><span><strong>Original stock.</strong> Verified products only.</span></li>
                <li><MapPin className="h-5 w-5" /><span>{STORE.address}</span></li>
                <li><Clock className="h-5 w-5" /><span>{STORE.hours}</span></li>
                <li><Phone className="h-5 w-5" /><a href={STORE.phoneHref}>{STORE.phoneDisplay}</a></li>
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/about" className={btnGlow}>Our story <ArrowRight className="h-4 w-4" /></Link>
                <Link to="/contact" className={btnGhost}>Find the store</Link>
              </div>
            </div>
          </div>
        </section>

        <section className={blockIvory} data-theme="light" aria-labelledby="faq-title">
          <div className="mx-auto grid max-w-[82rem] gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
            <div data-reveal>
              <p className={eyebrow}>Good to know</p>
              <h2 id="faq-title" className={blockTitle}>Quick answers</h2>
              <Link to="/faq" className={linkArrow}>All questions <ArrowUpRight className="h-4 w-4" /></Link>
            </div>
            <div className="grid gap-3" data-reveal>
              {faqs.slice(0, 3).map((f) => (
                <details key={f.q} className={faqItem}>
                  <summary className={faqSummary}>{f.q}<Plus className="h-5 w-5 flex-none text-brand transition-transform duration-300 group-open:rotate-45" aria-hidden="true" /></summary>
                  <p className="px-5 pb-5 leading-relaxed text-text-secondary">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* SCENE 5 — FINAL CTA */}
      <section className={`${sceneBase} text-text-light max-md:items-end`} data-scene="5" data-theme="dark" aria-labelledby="cta-title">
        <div className="w-full max-w-[34rem]" data-reveal>
          <p className={eyebrowGlow}>Ready when you are</p>
          <h2 id="cta-title" className={`${sceneTitle} md:!text-[clamp(2.6rem,6vw,5.2rem)]`}>Find your next phone today.</h2>
          <p className={copyDark}>Browse what’s on the shelf, or message us and we’ll help you choose.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/shop" className={btnGlow}>Start shopping <ArrowRight className="h-4 w-4" /></Link>
            {waHref
              ? <a href={waHref} target="_blank" rel="noreferrer" className={btnGhost}><MessageCircle className="h-4 w-4" /> WhatsApp us</a>
              : <a href={STORE.phoneHref} className={btnGhost}><Phone className="h-4 w-4" /> Call the store</a>}
          </div>
        </div>
      </section>
    </div>
  )
}
