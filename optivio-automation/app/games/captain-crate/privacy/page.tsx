import type { Metadata } from 'next'
import Link from 'next/link'

const gamePath = '/games/captain-crate'
const contact = 'optivio.apps@gmail.com'

export const metadata: Metadata = {
  title: 'Captain Crate Privacy Policy',
  description: 'Privacy policy for the Captain Crate: Color Sort Android game by Optivio Automation.',
  alternates: { canonical: `${gamePath}/privacy` },
}

export default function CaptainCratePrivacyPage() {
  return (
    <main className="min-h-screen bg-[#0A1628] px-5 py-12 text-slate-200 sm:py-16">
      <article className="mx-auto max-w-3xl space-y-8 leading-relaxed">
        <div className="border-b border-slate-700 pb-6">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-cyan-300">Optivio Automation · Games</p>
          <h1 className="font-sora text-3xl font-bold text-white sm:text-4xl">Captain Crate Privacy Policy</h1>
          <p className="mt-3 text-sm text-slate-400">Effective 28 December 2026 · Android package: com.optivioautomation.captaincrate</p>
        </div>

        <section>
          <h2 className="mb-2 font-sora text-xl font-semibold text-white">Who is responsible</h2>
          <p>Optivio Automation publishes Captain Crate: Color Sort. For questions or privacy requests, email <a className="text-cyan-300 underline" href={`mailto:${contact}`}>{contact}</a>. This policy applies to this game, not to Optivio Automation&apos;s separate business website or its other apps and games.</p>
        </section>

        <section>
          <h2 className="mb-2 font-sora text-xl font-semibold text-white">Game data on your device</h2>
          <p>The game works offline and has no account and no sign-in. It never asks for your name, email address, phone number, contacts, photos or precise location. Your level progress, stars, coins, hint credits, harbour buildings, daily orders and gifts, streaks, settings and a random identifier made by the game are saved on your device.</p>
        </section>

        <section>
          <h2 className="mb-2 font-sora text-xl font-semibold text-white">Advertising and consent</h2>
          <p>The game uses Google AdMob. It may show an ad between completed levels, and optional rewarded ads that you choose to watch. Google&apos;s SDK may collect and share your IP address, which can indicate an approximate location, along with advertising and device identifiers, app and ad interactions, and diagnostics such as crash logs, for ad delivery, measurement and fraud prevention. Google explains its practices in its <a className="text-cyan-300 underline" href="https://policies.google.com/privacy">Privacy Policy</a>. The game does not add your levels, scores or progress to an ad request.</p>
          <p className="mt-3">Where the law requires it, the game shows Google&apos;s consent form before it requests any ad, and offers an &quot;Ad choices&quot; button in Settings to change your answer. You can also reset or delete your advertising ID in Android settings, or remove the ads between levels with the optional purchase described below.</p>
        </section>

        <section>
          <h2 className="mb-2 font-sora text-xl font-semibold text-white">In-app purchases</h2>
          <p>Optional purchases (removing ads, hint packs, coins, a starter pack and a bundle) are processed by Google Play. We never see or store your payment-card details. To confirm and restore purchases, the game uses RevenueCat, which receives the purchase record from Google Play (product, price, time and transaction identifiers) together with the random identifier made by the game. Coins, hints and chests only have a use inside the game and cannot be exchanged for money. Chests are earned by playing and are not sold.</p>
        </section>

        <section>
          <h2 className="mb-2 font-sora text-xl font-semibold text-white">Analytics and sharing</h2>
          <p>This version of the game does not send gameplay analytics to us. When you tap Share, Android&apos;s share sheet opens with a short text about your result, and it goes only to the app or person you choose. We do not sell your data.</p>
        </section>

        <section>
          <h2 className="mb-2 font-sora text-xl font-semibold text-white">Retention, deletion and your choices</h2>
          <p>Local game data stays on your device until you clear the app&apos;s storage or uninstall it, subject to your Android backup settings. Google and RevenueCat keep the data they receive under their own policies. For the steps and a contact route, see our <Link className="text-cyan-300 underline" href={`${gamePath}/data-deletion`}>game data deletion page</Link>. You can email us about access, correction or deletion requests; we will review requests under applicable law.</p>
        </section>

        <section>
          <h2 className="mb-2 font-sora text-xl font-semibold text-white">Children and changes</h2>
          <p>Captain Crate is intended for players aged 13 and older and is not directed at younger children. It has no chat and does not ask for personal contact information. Parents or guardians with a privacy concern can contact us at the email above. We may update this policy when features or providers change, and will publish a new effective date here.</p>
        </section>

        <footer className="border-t border-slate-700 pt-6 text-sm text-slate-400">
          <Link className="text-cyan-300 underline" href={`${gamePath}/data-deletion`}>Data deletion</Link>
          <span className="mx-3">·</span>
          <Link className="text-cyan-300 underline" href="/">Optivio Automation</Link>
        </footer>
      </article>
    </main>
  )
}
