import PageMeta from '../components/PageMeta'
import PageHeader from '../components/PageHeader'
import PolicySection from '../components/PolicySection'

export default function Terms() {
  return (
    <>
      <PageMeta
        title="Terms of Service – SooKac"
        description="SooKac Terms of Service — rules for using the wake-up accountability app, alarms, missions, subscriptions, and disclaimers."
      />

      <PageHeader
        title="Terms of Service"
        intro="By downloading or using the SooKac mobile application, you agree to these Terms of Service. If you do not agree, please do not use the app."
      />

      <PolicySection title="Use of the app">
        <p>
          SooKac is for personal, non-commercial use to build wake-up discipline, complete morning missions, and support prayer consistency. You may not:
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Use the app for illegal purposes</li>
          <li>Reverse-engineer, copy, or extract source code without permission</li>
          <li>Abuse anti-cheat, alarm, or mission systems to harm others</li>
          <li>Circumvent subscription or access controls</li>
        </ul>
      </PolicySection>

      <PolicySection title="Account">
        <p>
          You are responsible for your account credentials and all activity under your account. Provide accurate sign-up information. Contact us promptly if you believe your account was compromised.
        </p>
      </PolicySection>

      <PolicySection title="Alarms & missions">
        <p>
          SooKac uses platform alarm APIs (AlarmKit on iOS, exact alarms on Android) to deliver wake-up alarms. We cannot guarantee 100% alarm delivery in all device states (battery optimization, Do Not Disturb misconfiguration, revoked permissions, force-close by OS). You are responsible for granting required permissions and keeping the app updated.
        </p>
        <p>
          Mission features (camera, microphone, location, motion) require explicit permissions. Some protection features (e.g. volume lock, power-off block on Android) vary by platform and manufacturer.
        </p>
      </PolicySection>

      <PolicySection title="Subscription and payments">
        <p>
          Some features may require a paid subscription (via RevenueCat / App Store / Google Play). Subscriptions auto-renew per store rules. Refunds follow Apple/Google refund policies. Contact support for billing questions.
        </p>
      </PolicySection>

      <PolicySection title="Content and conduct">
        <p>
          Do not use SooKac to harass others or upload illegal content. We may suspend or terminate accounts that violate these terms.
        </p>
      </PolicySection>

      <PolicySection title="Disclaimer">
        <p>
          SooKac is provided &quot;as is&quot;. We disclaim warranties to the extent permitted by law. We are not liable for indirect or consequential damages from missed alarms, lost streaks, or device/OS limitations, except where law prohibits such limits.
        </p>
        <p>
          SooKac is not a substitute for medical advice, religious rulings, or emergency services.
        </p>
      </PolicySection>

      <PolicySection title="Changes">
        <p>
          We may update these Terms. Updated terms will be posted here with a new &quot;Last updated&quot; date. Continued use means acceptance.
        </p>
      </PolicySection>

      <p className="text-sm text-text-muted">Last updated: June 2026</p>
    </>
  )
}
