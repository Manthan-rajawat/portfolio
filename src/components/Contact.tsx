import { useState, type FormEvent } from 'react'
import emailjsLib from '@emailjs/browser'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Phone, MapPin, Github, Linkedin, Send, Check, Loader2 } from 'lucide-react'
import { SectionHeading } from './Reveal'
import { site, emailjs } from '../data/site'

type Status = 'idle' | 'sending' | 'sent' | 'error'

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.name.trim()) e.name = 'Please enter your name'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email'
    if (form.message.trim().length < 10) e.message = 'A little more detail, please'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault()
    if (!validate()) return

    const configured = emailjs.serviceId && emailjs.templateId && emailjs.publicKey
    if (!configured) {
      // Fallback until EmailJS keys are added — opens the user's mail client.
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
        `Portfolio contact from ${form.name}`,
      )}&body=${encodeURIComponent(form.message + `\n\n— ${form.name} (${form.email})`)}`
      setStatus('sent')
      return
    }

    setStatus('sending')
    try {
      await emailjsLib.send(
        emailjs.serviceId,
        emailjs.templateId,
        { from_name: form.name, from_email: form.email, message: form.message },
        { publicKey: emailjs.publicKey },
      )
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  const field =
    'w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-white placeholder-white/30 outline-none transition focus:border-amber-glow/50 focus:bg-white/[0.05]'

  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-5 py-28 sm:px-8 sm:py-32">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <SectionHeading
            kicker="Contact"
            title={
              <>
                Let's build
                <br />
                something <span className="text-gradient">great</span>
              </>
            }
            sub="Open to full-time roles and interesting freelance work. Drop a message and I'll get back to you."
          />

          <div className="space-y-3">
            <ContactRow icon={<Mail size={18} />} label={site.email} href={`mailto:${site.email}`} />
            <ContactRow icon={<Phone size={18} />} label={site.phone} href={`tel:${site.phone.replace(/\s/g, '')}`} />
            <ContactRow icon={<MapPin size={18} />} label={site.location} />
          </div>

          <div className="mt-8 flex gap-3">
            <SocialBtn icon={<Github size={20} />} href={site.socials.github} label="GitHub" />
            <SocialBtn icon={<Linkedin size={20} />} href={site.socials.linkedin} label="LinkedIn" />
          </div>
        </div>

        {/* form */}
        <div className="glass rounded-3xl p-7 sm:p-9">
          <AnimatePresence mode="wait">
            {status === 'sent' ? (
              <motion.div
                key="sent"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex min-h-[380px] flex-col items-center justify-center text-center"
              >
                <div className="mb-5 grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-amber-glow to-rose-glow text-ink-950">
                  <Check size={30} />
                </div>
                <h3 className="text-2xl font-semibold text-white">Message on its way</h3>
                <p className="mt-2 max-w-xs text-white/55">
                  Thanks for reaching out — I'll reply as soon as I can.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-6 rounded-full border border-white/15 px-5 py-2.5 text-sm text-white/80 transition hover:bg-white/5"
                >
                  Send another
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onSubmit={onSubmit}
                className="space-y-5"
                noValidate
              >
                <Labeled label="Name" error={errors.name}>
                  <input
                    className={field}
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </Labeled>
                <Labeled label="Email" error={errors.email}>
                  <input
                    className={field}
                    type="email"
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </Labeled>
                <Labeled label="Message" error={errors.message}>
                  <textarea
                    className={`${field} min-h-[130px] resize-none`}
                    placeholder="Tell me about the role or project…"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </Labeled>

                {status === 'error' && (
                  <p className="text-sm text-red-400">
                    Something went wrong. Please email me directly at {site.email}.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="glow-amber group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-glow to-rose-glow px-6 py-3.5 font-semibold text-ink-950 transition hover:scale-[1.01] disabled:opacity-70"
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 size={18} className="animate-spin" /> Sending…
                    </>
                  ) : (
                    <>
                      Send message
                      <Send size={17} className="transition group-hover:translate-x-0.5" />
                    </>
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

function Labeled({
  label,
  error,
  children,
}: {
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <label className="block">
      <span className="mb-2 flex items-center justify-between text-sm text-white/70">
        {label}
        {error && <span className="text-xs text-red-400">{error}</span>}
      </span>
      {children}
    </label>
  )
}

function ContactRow({
  icon,
  label,
  href,
}: {
  icon: React.ReactNode
  label: string
  href?: string
}) {
  const inner = (
    <div className="flex items-center gap-4 rounded-2xl border border-white/8 bg-white/[0.02] px-5 py-4 transition hover:border-amber-glow/30 hover:bg-white/[0.04]">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/5 text-amber-glow">{icon}</span>
      <span className="text-white/80">{label}</span>
    </div>
  )
  return href ? (
    <a href={href} className="block">
      {inner}
    </a>
  ) : (
    inner
  )
}

function SocialBtn({ icon, href, label }: { icon: React.ReactNode; href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 text-white/70 transition hover:border-amber-glow/50 hover:text-white"
    >
      {icon}
    </a>
  )
}
