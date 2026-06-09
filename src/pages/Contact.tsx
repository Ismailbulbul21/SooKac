import type { FormEvent } from 'react'
import { useState } from 'react'
import PageMeta from '../components/PageMeta'
import PageHeader from '../components/PageHeader'
import { SUPPORT_EMAIL } from '../constants/config'

const SUBJECTS = ['Support', 'Privacy', 'Deletion', 'Billing', 'Bug'] as const

export default function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState<string>(SUBJECTS[0])
  const [message, setMessage] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const body = [
      name && `Name: ${name}`,
      email && `Email: ${email}`,
      '',
      message,
    ]
      .filter(Boolean)
      .join('\n')

    const mailto = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(`[SooKac] ${subject}`)}&body=${encodeURIComponent(body)}`
    window.location.href = mailto
  }

  return (
    <>
      <PageMeta
        title="Contact – SooKac"
        description="Contact SooKac for support, privacy requests, account deletion, billing questions, or bug reports."
      />

      <PageHeader
        title="Contact us"
        intro="For support, privacy requests, account deletion, billing questions, or bug reports, reach us below."
      />

      <section className="mb-10 rounded-xl border border-gray-200 bg-surface-muted p-6">
        <dl className="space-y-4 text-base">
          <div>
            <dt className="font-semibold text-text">Email</dt>
            <dd>
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="text-brand underline hover:text-brand-dark"
              >
                {SUPPORT_EMAIL}
              </a>
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-text">App</dt>
            <dd className="text-text/90">SooKac (iOS & Android)</dd>
          </div>
          <div>
            <dt className="font-semibold text-text">Response time</dt>
            <dd className="text-text/90">We aim to respond within 3–5 business days</dd>
          </div>
        </dl>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-text">Send a message</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="mb-1 block text-sm font-medium text-text">
              Name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-text focus:border-brand"
              autoComplete="name"
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium text-text">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-text focus:border-brand"
              autoComplete="email"
            />
          </div>

          <div>
            <label htmlFor="subject" className="mb-1 block text-sm font-medium text-text">
              Subject
            </label>
            <select
              id="subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-text focus:border-brand"
            >
              {SUBJECTS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="message" className="mb-1 block text-sm font-medium text-text">
              Message
            </label>
            <textarea
              id="message"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-text focus:border-brand"
            />
          </div>

          <button
            type="submit"
            className="rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
          >
            Send message
          </button>
        </form>
      </section>
    </>
  )
}
