import { Link } from 'react-router-dom'
import PageMeta from '../components/PageMeta'
import PageHeader from '../components/PageHeader'
import PolicySection from '../components/PolicySection'

export default function Privacy() {
  return (
    <>
      <PageMeta
        title="Privacy Policy – SooKac"
        description="SooKac Privacy Policy — what information we collect, how we use it, local vs cloud storage, third parties, and your rights."
      />

      <PageHeader
        title="Privacy Policy"
        intro='SooKac ("we", "our") operates the SooKac mobile application. This Privacy Policy explains what information we collect, how we use it, and your choices. By using the app, you agree to this policy.'
      />

      <PolicySection title="Information we collect">
        <p>We collect and use information to provide and improve SooKac:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>Account information:</strong> Email address and password (stored in hashed form by our authentication provider, Supabase).
          </li>
          <li>
            <strong>Profile information:</strong> Display name, language preference, timezone, wake-up goals, and settings you provide during setup.
          </li>
          <li>
            <strong>Alarm & mission data:</strong> Alarm schedules, mission types, difficulty settings, snooze history, dismissal records, streaks, XP, achievements, and cheat-attempt logs (used for anti-cheat and analytics).
          </li>
          <li>
            <strong>Prayer data:</strong> Prayer calculation method, city/location for prayer times, prayer completion marks, and Fajr streak history.
          </li>
          <li>
            <strong>Device permissions data</strong> (processed on-device where possible):
            <ul className="mt-2 list-disc space-y-1 pl-6">
              <li>Camera — photo/selfie missions; images processed on-device, not uploaded</li>
              <li>Microphone — voice missions; audio processed on-device, not stored</li>
              <li>Location — prayer times and walk/location missions</li>
              <li>Motion sensors — shake and walk missions</li>
              <li>Notifications & alarms — to deliver alarms reliably</li>
            </ul>
          </li>
          <li>
            <strong>Subscription data</strong> (if applicable): Plan status and purchase metadata via RevenueCat. We do not store full payment card details.
          </li>
          <li>
            <strong>Usage & diagnostics:</strong> Anonymous or pseudonymous crash/usage data to improve reliability.
          </li>
        </ul>
      </PolicySection>

      <PolicySection title="How we use it">
        <p>We use this data to:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Schedule and deliver alarms (offline-first; local device is primary)</li>
          <li>Run wake-up missions and track streaks/XP</li>
          <li>Calculate prayer times and show prayer analytics</li>
          <li>Sync your data across devices (when signed in)</li>
          <li>Process subscriptions (if enabled)</li>
          <li>Improve app reliability and fix bugs</li>
        </ul>
        <p>We do not sell your personal data to third parties for advertising.</p>
      </PolicySection>

      <PolicySection title="Local vs cloud storage">
        <p>
          SooKac is offline-first. Alarms and mission execution work without internet. Data is stored locally on your device (SQLite). When you sign in, selected data syncs to our cloud backend (Supabase).
        </p>
      </PolicySection>

      <PolicySection title="Storage and security">
        <p>
          Data is stored using Supabase (auth + database) with industry-standard security. Sensitive mission media (photos, voice) stays on your device unless you explicitly enable cloud features in the future.
        </p>
      </PolicySection>

      <PolicySection title="Third parties">
        <p>We may share data only with service providers needed to operate the app:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Supabase — authentication and database</li>
          <li>RevenueCat — subscription management (if subscriptions are active)</li>
          <li>Apple / Google — app distribution and in-app purchases</li>
        </ul>
        <p>We share only what is required to run the service.</p>
      </PolicySection>

      <PolicySection title="Retention">
        <p>
          We retain your account and app data while your account is active. After a deletion request, we remove your data within a reasonable time (see Data & Deletion). We may retain minimal anonymized records where required by law.
        </p>
      </PolicySection>

      <PolicySection title="Your rights">
        <p>
          You may request access, correction, or deletion of your data. See our{' '}
          <Link to="/data-deletion" className="text-brand underline hover:text-brand-dark">
            Data & Deletion
          </Link>{' '}
          page.
        </p>
      </PolicySection>

      <PolicySection title="Children">
        <p>
          SooKac is not directed at children under 13. If we learn we collected data from a child under 13, we will delete it.
        </p>
      </PolicySection>

      <PolicySection title="Updates">
        <p>
          We may update this Privacy Policy. The new version will be posted here with an updated date. Continued use after changes means you accept the updated policy.
        </p>
      </PolicySection>

      <p className="text-sm text-text-muted">Last updated: June 2026</p>
    </>
  )
}
