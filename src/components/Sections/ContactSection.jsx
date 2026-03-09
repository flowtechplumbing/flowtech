import { useState } from 'react'

const STEPS = [
  { title: 'Your details', num: 1 },
  { title: 'Service needed', num: 2 },
  { title: 'Tell us more', num: 3 },
]

const SERVICE_OPTIONS = [
  'Drain Cleaning',
  'Leak Repair',
  'Water Heaters',
  'Emergency Call-Out',
  'Other',
]

function ContactSection() {
  const [step, setStep] = useState(1)
  const [success, setSuccess] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' })

  const update = (field, value) => setForm((f) => ({ ...f, [field]: value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (step < 3) {
      setStep(step + 1)
      return
    }
    setSuccess(true)
  }

  const inputClass =
    'w-full px-4 py-3 bg-gray-200 border-0 rounded text-gray-800 placeholder-gray-500 focus:ring-2 focus:ring-[#f97316] focus:bg-white'
  const btnPrimary =
    'w-full py-3 bg-[#f97316] hover:bg-[#ea580c] text-white font-semibold uppercase tracking-wide transition-colors rounded'
  const btnSecondary =
    'px-4 py-2 border-2 border-[#1e3a5f] text-[#1e3a5f] font-semibold rounded hover:bg-[#1e3a5f] hover:text-white transition-colors'

  return (
    <section id="get-a-quote" className="bg-[#faf9f7]">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-0">
        <div className="relative bg-gray-50 py-12 lg:py-16 px-6 lg:px-12">
          <div className="absolute left-0 top-0 bottom-0 w-3 bg-[#f97316]" aria-hidden />
          <div className="max-w-md">
            <div className="flex items-center gap-2 mb-2">
              <p className="text-[#f97316] text-sm font-semibold tracking-widest uppercase">
                Get a Quote
              </p>
              <span className="w-8 h-0.5 bg-[#f97316]" aria-hidden />
            </div>
            <h2 className="text-[#1e3a5f] font-bold text-2xl sm:text-3xl mb-2">
              Get in touch with us
            </h2>

            {!success ? (
              <>
                {/* Step indicator */}
                <div className="flex gap-2 mb-6">
                  {STEPS.map((s) => (
                    <div
                      key={s.num}
                      className={`h-1 flex-1 rounded-full transition-colors ${
                        step >= s.num ? 'bg-[#f97316]' : 'bg-gray-200'
                      }`}
                      aria-hidden
                    />
                  ))}
                </div>
                <p className="text-gray-500 text-sm mb-6">Step {step} of 3 — {STEPS[step - 1].title}</p>

                <form className="space-y-4" onSubmit={handleSubmit}>
                  {step === 1 && (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <input
                          type="text"
                          placeholder="Your Name"
                          value={form.name}
                          onChange={(e) => update('name', e.target.value)}
                          className={inputClass}
                          aria-label="Your name"
                          required
                        />
                        <input
                          type="email"
                          placeholder="Your Email"
                          value={form.email}
                          onChange={(e) => update('email', e.target.value)}
                          className={inputClass}
                          aria-label="Your email"
                          required
                        />
                      </div>
                      <input
                        type="tel"
                        placeholder="Phone"
                        value={form.phone}
                        onChange={(e) => update('phone', e.target.value)}
                        className={inputClass}
                        aria-label="Phone"
                        required
                      />
                    </>
                  )}

                  {step === 2 && (
                    <div>
                      <label htmlFor="service" className="block text-gray-700 text-sm font-medium mb-2">
                        What do you need?
                      </label>
                      <select
                        id="service"
                        value={form.service}
                        onChange={(e) => update('service', e.target.value)}
                        className={inputClass}
                        required
                      >
                        <option value="">Select a service…</option>
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {step === 3 && (
                    <textarea
                      placeholder="Your message (optional)"
                      rows={4}
                      value={form.message}
                      onChange={(e) => update('message', e.target.value)}
                      className={inputClass + ' resize-none'}
                      aria-label="Message"
                    />
                  )}

                  <div className="flex gap-3 pt-2">
                    {step > 1 && (
                      <button
                        type="button"
                        onClick={() => setStep(step - 1)}
                        className={btnSecondary}
                      >
                        Back
                      </button>
                    )}
                    <button type="submit" className={step > 1 ? 'flex-1 ' + btnPrimary : btnPrimary}>
                      {step < 3 ? 'Next' : 'Send request'}
                    </button>
                  </div>
                </form>
              </>
            ) : (
              /* Gamified success */
              <div className="text-center py-6 animate-in">
                <div
                  className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#22c55e] flex items-center justify-center text-white success-check"
                  aria-hidden
                >
                  <svg
                    className="w-10 h-10"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-[#1e3a5f] font-bold text-2xl mb-2">You're all set!</h3>
                <p className="text-gray-600 mb-4">
                  Quote request received. We'll be in touch within 24 hours.
                </p>
                <p className="text-[#f97316] font-semibold text-lg">Thanks for choosing Flowtech.</p>
                <button
                  type="button"
                  onClick={() => {
                    setSuccess(false)
                    setStep(1)
                    setForm({ name: '', email: '', phone: '', service: '', message: '' })
                  }}
                  className={btnSecondary + ' mt-6'}
                >
                  Send another request
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[400px]">
          <img
            src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80"
            alt="Plumber at work"
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-[#1e3a5f]/40 pointer-events-none" aria-hidden />
          <div className="absolute bottom-6 right-6 left-6 lg:left-auto lg:max-w-xs bg-[#f97316] text-white p-5 rounded">
            <div className="w-10 h-10 mb-2 flex items-center justify-center">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <p className="font-semibold">Our dedicated team is ready</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
