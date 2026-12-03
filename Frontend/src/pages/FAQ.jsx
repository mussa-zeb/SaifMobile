import { Plus } from 'lucide-react'
import PageHead from '../components/PageHead'
import Seo from '../components/Seo'
import { pageBodyNarrow, pageWrap, faqItem, faqSummary } from '../components/ui/styles'
import { faqs } from '../content/faq'

export default function FAQ() {
  return (
    <div className={pageWrap} data-theme="light">
      <Seo title="FAQ" description="Answers to the questions we hear most often about ordering, authenticity, warranty and payment." />
      <PageHead eyebrow="Help" title="Frequently asked questions">Answers to the questions we hear most often.</PageHead>
      <div className={pageBodyNarrow}>
        <div className="grid gap-3">
          {faqs.map((f) => (
            <details key={f.q} className={faqItem}>
              <summary className={faqSummary}>{f.q}<Plus className="h-5 w-5 flex-none text-brand transition-transform duration-300 group-open:rotate-45" aria-hidden="true" /></summary>
              <p className="px-5 pb-5 leading-relaxed text-text-secondary">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </div>
  )
}
