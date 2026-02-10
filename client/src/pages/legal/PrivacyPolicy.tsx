import { motion } from 'framer-motion';

export default function PrivacyPolicy() {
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
            Privacy Policy
          </h1>
          <p className="text-gray-400 text-lg">
            Last updated: February 10, 2026
          </p>
        </header>

        <section className="mb-12">
          <h2 className="text-3xl font-semibold mb-6">1. Introduction</h2>
          <p>
            PeerVid AI ("we", "us", "our") operates the PeerVid AI platform, a service that allows users to generate lifestyle images and short-form videos from product photos and model images using AI (the "Service").
          </p>
          <p className="mt-4">
            This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website, use the Service, or interact with us. We are committed to protecting your privacy.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-semibold mb-6">2. Information We Collect</h2>
          <h3 className="text-2xl font-medium mt-8 mb-4">Information You Provide</h3>
          <ul className="list-disc pl-6 space-y-2">
            <li>Account data (email, name via Clerk authentication)</li>
            <li>Uploaded product images, model photos, prompts, project names</li>
            <li>Payment-related info (handled securely by third-party processor — we do not store full card details)</li>
            <li>Support messages or feedback</li>
          </ul>

          <h3 className="text-2xl font-medium mt-8 mb-4">Automatically Collected</h3>
          <ul className="list-disc pl-6 space-y-2">
            <li>Device & browser info, IP address, usage patterns</li>
            <li>Generation metadata (credits used, timestamps, success/failure)</li>
            <li>Cookies & similar technologies (analytics, session management)</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-semibold mb-6">3. How We Use Your Information</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>To provide, maintain, and improve the Service (including AI generation via Google GenAI & VEO)</li>
            <li>To process uploads and store media via Cloudinary</li>
            <li>For authentication & project ownership (Clerk + Prisma)</li>
            <li>To send transactional emails (generation complete, low credits, etc.)</li>
            <li>For internal analytics (anonymized usage to improve models — your personal images are NOT used for training without explicit opt-in)</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-semibold mb-6">4. Data Sharing & Third Parties</h2>
          <p>We share data only as necessary:</p>
          <ul className="list-disc pl-6 space-y-2 mt-4">
            <li>Clerk → authentication</li>
            <li>Cloudinary → media storage & delivery</li>
            <li>Google Cloud → AI image/video generation</li>
            <li>Payment processor (Stripe) → billing</li>
            <li>We do NOT sell personal data or use your uploaded content to train third-party models without consent.</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-semibold mb-6">5. Data Security & Retention</h2>
          <p>
            We implement reasonable security measures. Generated content is stored as long as your project exists or until you delete it. We may retain anonymized metadata for analytics.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-semibold mb-6">6. Your Rights</h2>
          <p>
            Depending on your location (GDPR, CCPA/CPRA, etc.), you may have rights to access, correct, delete data, or opt out of certain processing. Contact <a href="mailto:support@peervid.ai">support@peervid.ai</a>.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-semibold mb-6">7. Changes to This Policy</h2>
          <p>We may update this policy. Significant changes will be notified via email or in-app notice.</p>
        </section>

        <footer className="text-center text-gray-500 text-sm mt-20">
          Questions? Reach us at <a href="mailto:support@peervid.ai" className="text-blue-400">support@peervid.ai</a>
        </footer>
      </div>
    </motion.div>
  );
}