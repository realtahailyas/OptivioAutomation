import type { Metadata } from 'next'
import Link from 'next/link'

const gamePath = '/games/captain-crate'
const contact = 'optivio.apps@gmail.com'

export const metadata: Metadata = {
  title: 'Captain Crate Data Deletion',
  description: 'How to delete Captain Crate: Color Sort game data and contact Optivio Automation.',
  alternates: { canonical: `${gamePath}/data-deletion` },
}

export default function CaptainCrateDataDeletionPage() {
  return (
    <main className="min-h-screen bg-[#0A1628] px-5 py-12 text-slate-200 sm:py-16">
      <article className="mx-auto max-w-3xl space-y-8 leading-relaxed">
        <div className="border-b border-slate-700 pb-6">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-cyan-300">Optivio Automation · Games</p>
          <h1 className="font-sora text-3xl font-bold text-white sm:text-4xl">Captain Crate Data Deletion</h1>
          <p className="mt-3 text-sm text-slate-400">Effective 30 December 2026 · Android package: com.optivioautomation.captaincrate</p>
        </div>

        <section>
          <h2 className="mb-2 font-sora text-xl font-semibold text-white">Delete saved game data</h2>
          <p>Captain Crate has no online account of its own. Progress, coins, hint credits, harbour, streaks and settings are stored on your device. To delete them, open Android Settings, find Captain Crate under Apps, then choose Storage and Clear storage or Clear data. You can also uninstall the game. This permanently resets your progress and any unused coins and hint credits; Android may restore a previous copy if backup is enabled.</p>
          <p className="mt-3">If you use Google Play Games, a copy of your progress is also in your own Google account. Delete it in the Google Play Games app: Settings, then Delete Play Games account and data, and choose Captain Crate. Otherwise it comes back the next time you play.</p>
        </section>

        <section>
          <h2 className="mb-2 font-sora text-xl font-semibold text-white">Ask for help or request deletion</h2>
          <p>Email <a className="text-cyan-300 underline" href={`mailto:${contact}?subject=Captain%20Crate%20data%20deletion`}>{contact}</a> with the subject “Captain Crate data deletion” and describe the data or issue. Do not send passwords, payment-card numbers or identity documents. We cannot remotely erase progress from your device; the Android steps above do that. We will review any other request we can identify and control, and respond as applicable law requires.</p>
        </section>

        <section>
          <h2 className="mb-2 font-sora text-xl font-semibold text-white">Purchase records</h2>
          <p>Purchases are recorded by Google Play and managed in your Google account. RevenueCat keeps a purchase record under a random identifier so that purchases can be restored. To ask us to delete that record, email us with the Google Play order number.</p>
        </section>

        <section>
          <h2 className="mb-2 font-sora text-xl font-semibold text-white">Analytics data</h2>
          <p>Events about how the game is played are stored by PostHog under a random identifier for up to two years. Clearing the game&apos;s storage ends the connection between those events and your device. To ask us to delete them, email us with the country and the day and time you last played, so that we can find them.</p>
        </section>

        <section>
          <h2 className="mb-2 font-sora text-xl font-semibold text-white">Advertising data</h2>
          <p>Google may process advertising identifiers, ad interactions and diagnostics through AdMob. Clearing game storage does not necessarily delete data already held by Google. See Google&apos;s <a className="text-cyan-300 underline" href="https://policies.google.com/privacy">Privacy Policy</a> and your Android advertising settings for their controls.</p>
        </section>

        <footer className="border-t border-slate-700 pt-6 text-sm text-slate-400">
          <Link className="text-cyan-300 underline" href={`${gamePath}/privacy`}>Game privacy policy</Link>
          <span className="mx-3">·</span>
          <Link className="text-cyan-300 underline" href="/">Optivio Automation</Link>
        </footer>
      </article>
    </main>
  )
}
