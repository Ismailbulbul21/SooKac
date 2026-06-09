import PageMeta from '../components/PageMeta'
import PageHeader from '../components/PageHeader'
import NavCard from '../components/NavCard'

export default function Home() {
  return (
    <>
      <PageMeta
        title="Legal & Policies – SooKac"
        description="Privacy Policy, Terms of Service, data deletion instructions, and contact information for the SooKac wake-up accountability app."
      />

      <PageHeader
        title="Legal & policies for SooKac"
        intro="SooKac helps you wake up on time through reliable alarms, wake-up missions, streak tracking, and prayer-time support. On this site you can read our Privacy Policy, Terms of Service, and how to request deletion of your data. For questions or account requests, contact us below."
      />

      <section className="mb-12">
        <h2 className="mb-4 text-xl font-semibold text-text">About SooKac</h2>
        <p className="mb-4 leading-relaxed text-text/90">
          SooKac is a mobile app (iOS and Android) for wake-up accountability and morning discipline. Here you can:
        </p>
        <ul className="list-disc space-y-2 pl-6 leading-relaxed text-text/90">
          <li>Read our Privacy Policy — what we collect and how we use it</li>
          <li>Read our Terms of Service — rules for using the app</li>
          <li>Learn how to request account or data deletion</li>
          <li>Contact us for support or questions</li>
        </ul>
      </section>

      <section>
        <div className="grid gap-4 sm:grid-cols-2">
          <NavCard
            title="Privacy Policy"
            description="What information we collect, how we use it, and your choices."
            to="/privacy"
          />
          <NavCard
            title="Terms of Service"
            description="Rules and conditions for using the SooKac app."
            to="/terms"
          />
          <NavCard
            title="Data & Deletion"
            description="How we store your data and how to request deletion."
            to="/data-deletion"
          />
          <NavCard
            title="Contact"
            description="Support, privacy requests, billing questions, and bug reports."
            to="/contact"
          />
        </div>
      </section>
    </>
  )
}
