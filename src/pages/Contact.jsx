import { useState } from 'react'
import PageHero from '../components/PageHero'

const FIELDS = [
  { id: 'name', label: 'Full Name', type: 'text', placeholder: 'Enter your full name' },
  { id: 'email', label: 'Email Address', type: 'email', placeholder: 'Enter your email' },
  { id: 'subject', label: 'Subject', type: 'text', placeholder: 'Subject of your message' },
]

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | sending | ok | error

  const onSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    const data = new FormData(e.target)
    try {
      const res = await fetch('https://formspree.io/f/mdkwnrln', {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (res.ok) {
        setStatus('ok')
        e.target.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <PageHero
        eyebrow="Get in touch"
        title="Let's put AI to work"
        subtitle="Book a 30-minute call about where your people use AI today and where it could go. You'll leave with a clear next step."
      />

      <section className="bg-cream pb-24">
        <div className="container-x max-w-2xl">
          <div className="-mt-12 rounded-2xl border border-line bg-white p-8 shadow-soft sm:p-10">
            <form onSubmit={onSubmit} className="space-y-5">
              {FIELDS.map((f) => (
                <div key={f.id}>
                  <label htmlFor={f.id} className="mb-1.5 block font-semibold text-navy">
                    {f.label}
                  </label>
                  <input
                    id={f.id}
                    name={f.id}
                    type={f.type}
                    required
                    placeholder={f.placeholder}
                    className="w-full rounded-xl border border-line px-4 py-3 outline-none transition focus:border-indigo-soft focus:ring-2 focus:ring-indigo-soft/25"
                  />
                </div>
              ))}
              <div>
                <label htmlFor="message" className="mb-1.5 block font-semibold text-navy">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="6"
                  required
                  placeholder="Type your message here..."
                  className="w-full rounded-xl border border-line px-4 py-3 outline-none transition focus:border-indigo-soft focus:ring-2 focus:ring-indigo-soft/25"
                />
              </div>

              <button type="submit" disabled={status === 'sending'} className="btn-gold w-full">
                {status === 'sending' ? 'Sending…' : 'Send Message'}
              </button>

              {status === 'ok' && (
                <p className="rounded-lg bg-green-50 px-4 py-3 text-center text-green-700">
                  Thank you! Your message has been sent.
                </p>
              )}
              {status === 'error' && (
                <p className="rounded-lg bg-red-50 px-4 py-3 text-center text-red-700">
                  Oops! There was a problem submitting your form.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
