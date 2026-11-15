export default function Privacy() {
  return (
    <div className="bg-base min-h-screen py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h1 className="text-4xl font-extrabold text-text-primary mb-8">Privacy Policy</h1>
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-border shadow-sm space-y-8">
          
          <section>
            <h2 className="text-2xl font-bold text-text-primary mb-4">1. What we collect</h2>
            <p className="text-text-secondary leading-relaxed text-lg">
              When you purchase from us, we record your name, phone number, CNIC (for device sales), and address. This information is used strictly for order fulfillment and warranty records.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-text-primary mb-4">2. How we use it</h2>
            <p className="text-text-secondary leading-relaxed text-lg">
              Your information is never sold or shared with third parties. It is stored securely and only accessible to store staff for the purpose of managing your orders.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-text-primary mb-4">3. Security</h2>
            <p className="text-text-secondary leading-relaxed text-lg">
              We implement a variety of security measures to maintain the safety of your personal information when you place an order or enter, submit, or access your personal information.
            </p>
          </section>

        </div>
      </div>
    </div>
  )
}