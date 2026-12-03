import { Link } from 'react-router-dom'
import { ShieldCheck, HeartHandshake, ScanLine, ArrowRight } from 'lucide-react'
import PageHead from '../components/PageHead'
import Seo from '../components/Seo'
import { pageBody, pageWrap, btnSolid, btnLight } from '../components/ui/styles'
import { SHOP_NAME } from '../config'
import StoreInterior from '../assets/store-interior.jpeg'
import StoreDisplay from '../assets/store-display.jpeg'

const values = [
  { Icon: ShieldCheck, title: '100% authentic', text: 'Verified products only.' },
  { Icon: ScanLine, title: 'IMEI verified', text: 'Every smartphone is checked before it is listed.' },
  { Icon: HeartHandshake, title: 'Customer first', text: 'Honest advice, always.' },
]

export default function About() {
  return (
    <div className={pageWrap} data-theme="light">
      <Seo title="About us" description={`${SHOP_NAME} is a family-run business in the heart of Bannu bringing you genuine mobile technology and premium fragrances.`} />
      <PageHead eyebrow="About us" title="More than just a shop.">
        We are a family-run business in the heart of Bannu, dedicated to bringing you the best in mobile technology and premium fragrances since day one.
      </PageHead>

      <div className={pageBody}>
        <div className="grid items-center gap-10 min-[980px]:grid-cols-2 min-[980px]:gap-20">
          <div className="grid grid-cols-2 gap-3 [&_img]:aspect-[3/4] [&_img]:w-full [&_img]:rounded-[1.3rem] [&_img]:object-cover [&_img:last-child]:mt-12">
            <img src={StoreInterior} alt={`Inside ${SHOP_NAME}`} loading="lazy" decoding="async" />
            <img src={StoreDisplay} alt={`Product display at ${SHOP_NAME}`} loading="lazy" decoding="async" />
          </div>
          <div className="[&>p]:mb-4 [&>p]:text-[1.05rem] [&>p]:leading-[1.75] [&>p]:text-text-secondary">
            <h2 className="mb-4 text-[clamp(1.9rem,3.4vw,2.8rem)]">Our story</h2>
            <p>
              {SHOP_NAME} started with a simple idea: provide our community with genuine, high-quality products at fair prices, backed by honest service. What began as a small counter has grown into a trusted local store.
            </p>
            <p>
              We carefully handpick every smartphone, verify every IMEI, and test every fragrance. We don’t just sell products; we build relationships.
            </p>
            <ul className="my-7 grid gap-4 [&_li]:flex [&_li]:items-start [&_li]:gap-3.5 [&_li]:text-brand [&_span]:text-[.95rem] [&_span]:text-text-secondary [&_strong]:block [&_strong]:text-base [&_strong]:text-text-primary">
              {values.map(({ Icon, title, text }) => (
                <li key={title}><Icon className="h-6 w-6" /><span><strong>{title}</strong>{text}</span></li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <Link to="/shop" className={btnSolid}>Browse the shop <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/contact" className={btnLight}>Visit us</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
