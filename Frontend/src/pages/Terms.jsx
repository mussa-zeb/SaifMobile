export default function Terms() {
  return (
    <div className="bg-base min-h-screen py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h1 className="text-4xl font-extrabold text-text-primary mb-8">Terms of Service</h1>
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-border shadow-sm space-y-8">
          
          <section>
            <h2 className="text-2xl font-bold text-text-primary mb-4">1. Products & Availability</h2>
            <p className="text-text-secondary leading-relaxed text-lg">
              All products listed on this website are subject to availability. Images are for reference; actual colors may slightly vary. We reserve the right to limit the quantities of any products or services that we offer.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-text-primary mb-4">2. Orders & Pricing</h2>
            <p className="text-text-secondary leading-relaxed text-lg">
              Orders are confirmed after direct communication on WhatsApp or in-store. Prices for our products are subject to change without notice.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-text-primary mb-4">3. Returns & Warranty</h2>
            <p className="text-text-secondary leading-relaxed text-lg">
              Mobile devices are checked and verified before sale. Warranty terms depend on the specific device and will be clearly communicated at the time of purchase. Returns are subject to our in-store policy.
            </p>
          </section>

        </div>
      </div>
    </div>
  )
}