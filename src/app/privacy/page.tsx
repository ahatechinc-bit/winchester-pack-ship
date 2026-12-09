import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for Winchester Pack & Ship — how we handle your information.",
  robots: { index: false, follow: false },
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-navy-950 px-6 py-24">
      <div className="mx-auto max-w-2xl space-y-8 text-gray-700 dark:text-zinc-300">

        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">Legal</p>
          <h1 className="text-4xl font-bold text-navy-900 dark:text-white">Privacy Policy</h1>
          <p className="text-sm text-gray-500 dark:text-zinc-500">Last updated: December 2024</p>
        </div>

        <Section title="Who we are">
          <p>Winchester Pack &amp; Ship is a local, family-owned shipping store located at 2261 Valley Ave, Winchester, VA 22601. This policy explains how we handle information collected through our website (<strong>winchesterpackandship.com</strong>).</p>
        </Section>

        <Section title="Information we collect">
          <p>We only collect information you actively provide to us:</p>
          <ul className="list-disc pl-5 space-y-1 mt-2">
            <li><strong>Contact form submissions</strong> — your name, email address, phone number (optional), and message. We use this solely to respond to your inquiry.</li>
            <li><strong>Mailbox rental inquiries</strong> — same as above, used to follow up on your rental request.</li>
          </ul>
          <p className="mt-3">We do <strong>not</strong> collect payment information through this website. All transactions are handled in-store.</p>
        </Section>

        <Section title="Cookies &amp; local storage">
          <p>Our website uses <strong>browser local storage</strong> (not tracking cookies) for two purposes:</p>
          <ul className="list-disc pl-5 space-y-1 mt-2">
            <li><strong>Theme preference</strong> — to remember whether you prefer light or dark mode.</li>
            <li><strong>Notice dismissals</strong> — to remember that you&apos;ve closed our announcements so we don&apos;t show them again.</li>
          </ul>
          <p className="mt-3">These are stored only on your device and are never sent to us. We do not currently use advertising or analytics cookies. If we add analytics in the future, we will update this policy and ask for your consent.</p>
        </Section>

        <Section title="How we use your information">
          <ul className="list-disc pl-5 space-y-1">
            <li>To respond to your questions and inquiries</li>
            <li>To follow up on service requests you initiate</li>
          </ul>
          <p className="mt-3">We do <strong>not</strong> sell, rent, or share your personal information with third parties for marketing purposes.</p>
        </Section>

        <Section title="Email delivery">
          <p>Contact form submissions are delivered to us via <strong>Resend</strong> (resend.com), a transactional email service. Your information is processed by Resend only to deliver your message to us and is not retained by them for other purposes. See <a href="https://resend.com/privacy" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-navy-900 dark:hover:text-white">Resend&apos;s Privacy Policy</a>.</p>
        </Section>

        <Section title="Data retention">
          <p>We keep contact form messages only as long as needed to respond to your inquiry. We do not maintain a marketing database.</p>
        </Section>

        <Section title="Your rights">
          <p>You may request to view, correct, or delete any personal information you have submitted to us by contacting us at <a href="mailto:hello@winchesterpackandship.com" className="underline underline-offset-2 hover:text-navy-900 dark:hover:text-white">hello@winchesterpackandship.com</a>. We will respond within a reasonable time.</p>
        </Section>

        <Section title="Children's privacy">
          <p>Our website is not directed at children under 13 and we do not knowingly collect information from them.</p>
        </Section>

        <Section title="Changes to this policy">
          <p>We may update this policy from time to time. The &ldquo;Last updated&rdquo; date at the top reflects the most recent revision. Continued use of the site after changes constitutes acceptance.</p>
        </Section>

        <Section title="Contact us">
          <p>Questions about this policy? Reach us at:</p>
          <address className="not-italic mt-2 space-y-0.5 text-sm">
            <p>Winchester Pack &amp; Ship</p>
            <p>2261 Valley Ave, Winchester, VA 22601</p>
            <p><a href="mailto:hello@winchesterpackandship.com" className="underline underline-offset-2 hover:text-navy-900 dark:hover:text-white">hello@winchesterpackandship.com</a></p>
            <p><a href="tel:+15406947447" className="underline underline-offset-2 hover:text-navy-900 dark:hover:text-white">(540) 694-7447</a></p>
          </address>
        </Section>

        <div className="pt-4 border-t border-navy-200 dark:border-navy-700">
          <a href="/" className="text-sm text-amber-600 dark:text-amber-400 hover:underline">← Back to home</a>
        </div>
      </div>
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-2">
      <h2 className="text-lg font-semibold text-navy-900 dark:text-white">{title}</h2>
      <div className="text-sm leading-relaxed space-y-2">{children}</div>
    </section>
  );
}
