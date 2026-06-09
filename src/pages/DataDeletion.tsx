import PageMeta from '../components/PageMeta'
import PageHeader from '../components/PageHeader'
import PolicySection from '../components/PolicySection'
import { SUPPORT_EMAIL } from '../constants/config'

export default function DataDeletion() {
  return (
    <>
      <PageMeta
        title="Data & Deletion – SooKac"
        description="How SooKac stores your data and how to request account or data deletion within 30 days."
      />

      <PageHeader
        title="Data & Deletion"
        subtitle="How we store your data and how to request deletion"
      />

      <PolicySection title="What we store">
        <ul className="list-disc space-y-2 pl-6">
          <li>Account (email, hashed password)</li>
          <li>Profile (name, language, timezone, preferences)</li>
          <li>Alarms, missions, streaks, XP, achievements, prayer history</li>
          <li>Analytics events and cheat-attempt logs</li>
          <li>Subscription status (if applicable)</li>
          <li>Cloud copy in Supabase when signed in</li>
          <li>Local copy on your device in SQLite (offline)</li>
        </ul>
      </PolicySection>

      <PolicySection title="How to request deletion">
        <p>You can request full deletion of your account and associated data at any time:</p>
        <ol className="list-decimal space-y-2 pl-6">
          <li>Open SooKac on your device</li>
          <li>Go to Profile or Settings</li>
          <li>Tap Delete Account (Danger Zone)</li>
        </ol>
        <p>
          Or email us at{' '}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="text-brand underline hover:text-brand-dark">
            {SUPPORT_EMAIL}
          </a>{' '}
          with the email linked to your SooKac account.
        </p>
        <p>We process requests within 30 days and send confirmation when complete.</p>
      </PolicySection>

      <PolicySection title="What gets deleted">
        <p>After processing, we delete:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Your account and profile</li>
          <li>Cloud-synced alarms, events, streaks, achievements, prayer history</li>
          <li>Subscription metadata tied to your account</li>
        </ul>
        <p>We may retain minimal anonymized or legally required records (e.g. payment/tax).</p>
        <p>
          <strong>Note:</strong> Deleting your cloud account does not automatically erase local SQLite data on your device. Uninstall the app or clear app storage to remove local data.
        </p>
      </PolicySection>

      <PolicySection title="After deletion">
        <p>
          Deleted data cannot be recovered. To use SooKac again, create a new account.
        </p>
      </PolicySection>
    </>
  )
}
