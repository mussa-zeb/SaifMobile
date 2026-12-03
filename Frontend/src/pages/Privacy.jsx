import PageHead from '../components/PageHead'
import Seo from '../components/Seo'
import { pageBodyNarrow, pageWrap } from '../components/ui/styles'

const sections = [
  ['1. What we collect', 'When you purchase from us, we record your name, phone number, CNIC (for device sales), and address. This information is used strictly for order fulfillment and warranty records.'],
  ['2. How we use it', 'Your information is never sold or shared with third parties. It is stored securely and only accessible to store staff for the purpose of managing your orders.'],
  ['3. Security', 'We implement a variety of security measures to maintain the safety of your personal information when you place an order or enter, submit, or access your personal information.'],
]

export default function Privacy() {
  return (
    <div className={pageWrap} data-theme="light">
      <Seo title="Privacy Policy" description="How we collect and protect your personal information." />
      <PageHead eyebrow="Legal" title="Privacy policy" />
      <div className={pageBodyNarrow}>
        <div className="grid gap-8 rounded-[1.6rem] border border-border bg-surface p-6 md:p-12">
          {sections.map(([h, p]) => (<section key={h}><h2 className="mb-2 text-[1.35rem]">{h}</h2><p className="text-[1.02rem] leading-[1.75] text-text-secondary">{p}</p></section>))}
        </div>
      </div>
    </div>
  )
}
