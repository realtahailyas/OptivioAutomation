import type { Metadata } from 'next'
import Link from 'next/link'

const contact = 'hello@optivioautomation.com'

export const metadata: Metadata = {
  title: 'Safe & Sound Engineering App Privacy Policy',
  description: 'Privacy policy for the Safe & Sound Engineering staff app, developed by Optivio Automation.',
  alternates: { canonical: '/safe-and-sound/privacy' },
}

const h2 = 'mb-2 font-sora text-xl font-semibold text-white'
const link = 'text-cyan-300 underline'

export default function SafeAndSoundPrivacyPage() {
  return (
    <main className="min-h-screen bg-[#0A1628] px-5 py-12 text-slate-200 sm:py-16">
      <article className="mx-auto max-w-3xl space-y-8 leading-relaxed">
        <div className="border-b border-slate-700 pb-6">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-cyan-300">Optivio Automation · Apps</p>
          <h1 className="font-sora text-3xl font-bold text-white sm:text-4xl">Safe &amp; Sound Engineering Privacy Policy</h1>
          <p className="mt-3 text-sm text-slate-400">Effective 27 December 2026 · Android package: com.optivioautomation.safeandsound</p>
        </div>

        <section>
          <h2 className={h2}>Who this app is for</h2>
          <p>This app is a work tool for the staff of Safe and Sound Engineering. Optivio Automation develops and publishes it. Only people who get a staff ID from the Safe and Sound Engineering office can log in. For questions or privacy requests, email <a className={link} href={`mailto:${contact}`}>{contact}</a>.</p>
        </section>

        <section>
          <h2 className={h2}>What the app collects</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li><strong>Staff details:</strong> name, staff ID, job title, role, office, department and phone number, entered by the office admin. Passwords are stored only in encrypted (hashed) form.</li>
            <li><strong>Client details:</strong> company name, address, contact person and phone number.</li>
            <li><strong>Work records:</strong> jobs, reports, checklists, dates and the signatures drawn on the screen.</li>
            <li><strong>Notification token:</strong> a code from Google that lets us send work notifications to your phone.</li>
          </ul>
          <p className="mt-3">The app does not collect your location, contacts, call history, photos or advertising ID. It has no ads and no analytics tracking.</p>
        </section>

        <section>
          <h2 className={h2}>How the information is used</h2>
          <p>It is used only to run the app: logging in, giving and completing jobs, making and signing reports, reminding staff about maintenance dates and sending work notifications. We do not sell it or use it for advertising.</p>
        </section>

        <section>
          <h2 className={h2}>Who can see it</h2>
          <p>Safe and Sound Engineering staff see records according to their role. Optivio Automation can access the system only to keep it working and to give support. Two service providers process data for us: Supabase, which hosts the database, files and logins, and Google Firebase, which delivers notifications. When you share a report as a PDF, for example on WhatsApp, it goes to the person you choose.</p>
        </section>

        <section>
          <h2 className={h2}>Storage and security</h2>
          <p>Data travels over an encrypted connection and is stored on servers in Mumbai, India. The app also keeps a copy of your work on your phone so it can open quickly and save unsent work. Logging out removes that copy.</p>
        </section>

        <section id="deletion">
          <h2 className={h2}>Keeping and deleting data</h2>
          <p>Work records are kept for as long as Safe and Sound Engineering needs them for its business and legal duties. When someone leaves the company, the office switches off their login. To have your personal details corrected or deleted, ask your office admin or email us with your name and staff ID. We will answer within 30 days. Signed reports that the company must keep may still carry the name of the person who made them.</p>
        </section>

        <section>
          <h2 className={h2}>Children and changes</h2>
          <p>The app is for adult staff and is not meant for children. If this policy changes, the new version and its date will be shown on this page.</p>
        </section>

        <footer className="border-t border-slate-700 pt-6 text-sm text-slate-400">
          <Link className={link} href="/">Optivio Automation</Link>
        </footer>
      </article>
    </main>
  )
}
