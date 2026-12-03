import PageHead from '../components/PageHead'
import Seo from '../components/Seo'
import { pageBodyNarrow, pageWrap } from '../components/ui/styles'

const sections = [
  ['1. Products & Availability', 'All products listed on this website are subject to availability. Images are for reference; actual colors may slightly vary. We reserve the right to limit the quantities of any products or services that we offer.'],
  ['2. Orders & Pricing', 'Orders are confirmed after direct communication on WhatsApp or in-store. Prices for our products are subject to change without notice.'],
  ['3. Returns & Warranty', 'Mobile devices are checked and verified before sale. Warranty terms depend on the specific device and will be clearly communicated at the time of purchase. Returns are subject to our in-store policy.'],
]

export default function Terms() {
  return (
    <div className={pageWrap} data-theme="light">
      <Seo title="Terms of Service" description="Terms of service for purchases from our store." />
      <PageHead eyebrow="Legal" title="Terms of service" />
      <div className={pageBodyNarrow}>
        <div className="grid gap-8 rounded-[1.6rem] border border-border bg-surface p-6 md:p-12">
          {sections.map(([h, p]) => (<section key={h}><h2 className="mb-2 text-[1.35rem]">{h}</h2><p className="text-[1.02rem] leading-[1.75] text-text-secondary">{p}</p></section>))}
        </div>
      </div>
    </div>
  )
}
