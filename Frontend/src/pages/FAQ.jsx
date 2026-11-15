import { Plus } from 'lucide-react'

const faqs = [
  { q: 'How do I place an order?', a: 'Browse the shop, open a product and press the "Order on WhatsApp" button. Send us a message and we will confirm availability and delivery details.' },
  { q: 'Are the mobiles original?', a: 'Yes. Every device is thoroughly checked and its IMEI number is verified before it is listed on our website.' },
  { q: 'Do you offer warranty?', a: 'Warranty depends on the specific device. Details are shared with you on WhatsApp before purchase.' },
  { q: 'How can I pay?', a: 'We accept cash on delivery and bank transfer. Payment options are confirmed during the WhatsApp conversation.' },
]

export default function FAQ() {
  return (
    <div className="bg-base min-h-screen py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h1 className="text-4xl font-extrabold text-text-primary mb-4">Frequently Asked Questions</h1>
        <p className="text-lg text-text-secondary mb-10">Answers to the questions we hear most often.</p>

        <div className="space-y-4">
          {faqs.map((f) => (
            <details key={f.q} className="group bg-white rounded-2xl border border-border shadow-sm open:border-brand/40 transition-colors">
              <summary className="flex cursor-pointer list-none items-center justify-between p-6 text-lg font-bold text-text-primary">
                {f.q}
                <Plus className="h-5 w-5 text-brand transition-transform duration-300 group-open:rotate-45" />
              </summary>
              <div className="px-6 pb-6 text-text-secondary leading-relaxed">
                {f.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </div>
  )
}