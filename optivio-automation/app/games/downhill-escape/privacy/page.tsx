import type { Metadata } from 'next'
import Link from 'next/link'

const gamePath = '/games/downhill-escape'
const contact = 'optivio.apps@gmail.com'

export const metadata: Metadata = {
  title: 'Downhill Escape Privacy Policy',
  description: 'Privacy policy for the Downhill Escape Android game by Optivio Automation.',
  alternates: { canonical: `${gamePath}/privacy` },
}

export default function DownhillEscapePrivacyPage() {
  return (
    <main className="min-h-screen bg-[#0A1628] px-5 py-12 text-slate-200 sm:py-16">
      <article className="mx-auto max-w-3xl space-y-8 leading-relaxed">
        <div className="border-b border-slate-700 pb-6">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-cyan-300">Optivio Automation · Games</p>
          <h1 className="font-sora text-3xl font-bold text-white sm:text-4xl">Downhill Escape Privacy Policy</h1>
          <p className="mt-3 text-sm text-slate-400">Effective 1 January 2027 · Android package: com.optivioautomation.downhillescap</p>
        </div>

        <section>
          <h2 className="mb-2 font-sora text-xl font-semibold text-white">Who is responsible</h2>
          <p>Optivio Automation publishes Downhill Escape. For questions or privacy requests, email <a className="text-cyan-300 underline" href={`mailto:${contact}`}>{contact}</a>. This policy applies to this game, not to Optivio Automation&apos;s separate business website or its other apps and games.</p>
        </section>

        <section>
          <h2 className="mb-2 font-sora text-xl font-semibold text-white">What we collect</h2>
          <p>Nothing. The game has no account and does not ask for your name, email address, contacts, photos or location. This version contains no ads, no in-app purchases and no analytics, and it does not send us or anyone else information about you.</p>
        </section>

        <section>
          <h2 className="mb-2 font-sora text-xl font-semibold text-white">Game data on your device</h2>
          <p>Your progress, stars, coins, unlocked items and settings are saved on your phone so that the game can continue where you left off. We do not receive this data. Android may include it in your own device backup, depending on your settings.</p>
        </section>

        <section>
          <h2 className="mb-2 font-sora text-xl font-semibold text-white">Google Play</h2>
          <p>You download the game from Google Play. Google handles that under its own <a className="text-cyan-300 underline" href="https://policies.google.com/privacy">Privacy Policy</a>, and may show us combined statistics and crash reports if you allow this in your Android settings.</p>
        </section>

        <section>
          <h2 className="mb-2 font-sora text-xl font-semibold text-white">Deleting your data</h2>
          <p>Clear the app&apos;s storage in Android settings or uninstall the game, and its data on your phone is deleted.</p>
        </section>

        <section>
          <h2 className="mb-2 font-sora text-xl font-semibold text-white">Children and changes</h2>
          <p>Downhill Escape is intended for players aged 13 and older and is not directed at younger children. It has no chat. If a later version adds ads, purchases or analytics, we will update this policy first and publish a new effective date here.</p>
        </section>

        <footer className="border-t border-slate-700 pt-6 text-sm text-slate-400">
          <Link className="text-cyan-300 underline" href="/">Optivio Automation</Link>
        </footer>
      </article>
    </main>
  )
}
