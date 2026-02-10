import { motion } from 'framer-motion';

export default function TermsOfService() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen bg-gradient-to-b from-gray-950 via-black to-gray-950 text-gray-200 pt-24 pb-32"
    >
      <div className="max-w-4xl mx-auto px-6 lg:px-8 prose prose-invert prose-headings:text-white prose-a:text-blue-400 hover:prose-a:text-blue-300">
        <header className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Terms of Service
          </h1>
          <p className="text-gray-400 text-lg">
            Last updated: February 10, 2026
          </p>
        </header>

        <section className="mb-12">
          <h2 className="text-3xl font-semibold mb-6">1. Acceptance of Terms</h2>
          <p>
            By accessing or using PeerVid AI (the "Service"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree, do not use the Service.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-semibold mb-6">2. Eligibility</h2>
          <p>You must be at least 13 years old (or the minimum age in your jurisdiction) to use the Service.</p>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-semibold mb-6">3. Accounts & Security</h2>
          <p>You are responsible for maintaining the confidentiality of your account and all activities under it.</p>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-semibold mb-6">4. Acceptable Use</h2>
          <p>Do not:</p>
          <ul className="list-disc pl-6 space-y-2 mt-4">
            <li>Upload illegal, harmful, infringing, or adult content</li>
            <li>Attempt to reverse-engineer, misuse, or overload the AI/generation system</li>
            <li>Use the Service for spam, scams, or prohibited commercial activities</li>
          </ul>
          <p className="mt-4">We may suspend or terminate accounts for violations.</p>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-semibold mb-6">5. User Content & Generated Output</h2>
          <p>
            You retain ownership of your uploaded images. You are granted a license to use generated images/videos for lawful commercial & personal purposes (ads, social media, etc.), subject to having sufficient credits and an active account.
          </p>
          <p className="mt-4">
            We own the underlying models, platform code, and non-user-specific improvements.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-semibold mb-6">6. Credits, Billing & Refunds</h2>
          <p>
            Credits are non-refundable except for automatic refunds on failed generations. Subscriptions auto-renew until canceled.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-semibold mb-6">7. Limitation of Liability</h2>
          <p>The Service is provided "as is". We are not liable for business losses, inaccurate outputs, or third-party claims related to generated content.</p>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-semibold mb-6">8. Termination</h2>
          <p>We may suspend or terminate access for violations or at our discretion with notice where required.</p>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-semibold mb-6">9. Governing Law</h2>
          <p>These Terms are governed by the laws of [insert your country / state, e.g. Delaware, USA].</p>
        </section>

        <footer className="text-center text-gray-500 text-sm mt-20">
          Contact: <a href="mailto:support@peervid.ai" className="text-blue-400">support@peervid.ai</a>
        </footer>
      </div>
    </motion.div>
  );
}