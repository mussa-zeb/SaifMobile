import { MessageCircle, MapPin, Phone, Clock, ArrowUpRight } from 'lucide-react'
import PageHead from '../components/PageHead'
import Seo from '../components/Seo'
import { pageBody, pageWrap } from '../components/ui/styles'
import { WHATSAPP_NUMBER, SHOP_NAME } from '../config'
import { STORE } from '../content/store'

export default function Contact() {
  return (
    <div className={pageWrap} data-theme="light">
      <Seo title="Contact" description={`Visit ${SHOP_NAME} in ${STORE.address}, call us, or message us on WhatsApp.`} />
      <PageHead eyebrow="Contact" title="Get in touch">
        Have a question about a product or need help? We’re just a message or a visit away.
      </PageHead>

      <div className={pageBody}>
        <div className="grid gap-6 min-[980px]:grid-cols-[2fr_3fr]">
          <div className="grid content-start gap-3.5 [&_small]:text-[.92rem] [&_small]:text-text-secondary [&_strong]:block [&_strong]:font-display [&_strong]:text-[1.1rem] [&_strong]:text-text-primary">
            {WHATSAPP_NUMBER && (
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" className="relative flex items-center gap-4 rounded-[1.2rem] border border-border bg-surface p-5 transition duration-300 hover:-translate-y-0.5 hover:border-brand">
                <span className="grid h-[3.2rem] w-[3.2rem] flex-none place-items-center rounded-full bg-[#25d366]/15 text-[#15994a]"><MessageCircle className="h-6 w-6" /></span>
                <span><strong>WhatsApp</strong><small>Fastest way to reach us.</small></span>
                <ArrowUpRight className="ml-auto h-5 w-5 text-text-muted" aria-hidden="true" />
              </a>
            )}
            <a href={STORE.phoneHref} className="relative flex items-center gap-4 rounded-[1.2rem] border border-border bg-surface p-5 transition duration-300 hover:-translate-y-0.5 hover:border-brand">
              <span className="grid h-[3.2rem] w-[3.2rem] flex-none place-items-center rounded-full bg-brand/10 text-brand"><Phone className="h-6 w-6" /></span>
              <span><strong>Call us</strong><small>{STORE.phoneDisplay}</small></span>
              <ArrowUpRight className="ml-auto h-5 w-5 text-text-muted" aria-hidden="true" />
            </a>
            <div className="relative flex items-center gap-4 rounded-[1.2rem] border border-border bg-surface p-5 transition duration-300">
              <span className="grid h-[3.2rem] w-[3.2rem] flex-none place-items-center rounded-full bg-brand/10 text-brand"><Clock className="h-6 w-6" /></span>
              <span><strong>Store hours</strong><small>{STORE.hours}</small></span>
            </div>
            <div className="relative flex items-center gap-4 rounded-[1.2rem] border border-border bg-surface p-5 transition duration-300">
              <span className="grid h-[3.2rem] w-[3.2rem] flex-none place-items-center rounded-full bg-brand/10 text-brand"><MapPin className="h-6 w-6" /></span>
              <span><strong>Location</strong><small>{STORE.address}</small></span>
            </div>
          </div>

          <div className="min-h-[24rem] overflow-hidden rounded-[1.4rem] border border-border bg-[#e6dfd2]">
            <iframe className="block h-full min-h-[24rem] w-full border-0" src={STORE.mapEmbed} title={`${SHOP_NAME} location map`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          </div>
        </div>
      </div>
    </div>
  )
}
