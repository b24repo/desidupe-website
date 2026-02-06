import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy - DesiDupe',
  description: 'Learn how DesiDupe handles your data and protects your privacy.',
}

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link href="/" className="inline-flex items-center gap-2 text-gray-600 hover:text-saffron-500 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Home
          </Link>
        </div>
      </header>
      
      {/* Content */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Privacy Policy
          </h1>
          <p className="text-gray-500 mb-8">
            Last updated: February 7, 2026
          </p>
          
          <div className="prose prose-gray max-w-none">
            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Overview</h2>
              <p className="text-gray-600 leading-relaxed">
                DesiDupe ("we", "our", or "us") is a ChatGPT-based application that helps users find cheaper alternatives for products on Indian e-commerce platforms. This Privacy Policy explains how we collect, use, and protect your information when you use our service.
              </p>
            </section>
            
            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Information We Collect</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                When you use DesiDupe, we may process the following types of information:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li><strong>Product URLs:</strong> Links you share to find alternatives</li>
                <li><strong>Product Images:</strong> Images you upload for product identification</li>
                <li><strong>Search Queries:</strong> Your product descriptions and search terms</li>
                <li><strong>Conversation Data:</strong> The messages exchanged during your session</li>
              </ul>
            </section>
            
            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">How We Use Your Information</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                We use the information you provide solely to:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Identify products you're interested in</li>
                <li>Search for cheaper alternatives across supported platforms</li>
                <li>Provide you with relevant product recommendations</li>
                <li>Improve our service quality</li>
              </ul>
            </section>
            
            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Data Storage and Retention</h2>
              <p className="text-gray-600 leading-relaxed">
                <strong>We do not store personal data.</strong> DesiDupe operates through OpenAI's ChatGPT platform, and we do not maintain our own database of user information. Conversation data is handled according to OpenAI's privacy policies and data retention practices.
              </p>
            </section>
            
            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Third-Party Services</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                DesiDupe relies on the following third-party services:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li><strong>OpenAI:</strong> Our service runs on OpenAI's ChatGPT platform. Your interactions are subject to <a href="https://openai.com/policies/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-saffron-500 hover:underline">OpenAI's Privacy Policy</a>.</li>
                <li><strong>E-commerce Platforms:</strong> When we search for products, we access publicly available information from platforms like Flipkart, Amazon India, Meesho, Myntra, Ajio, and Tata CLiQ.</li>
              </ul>
            </section>
            
            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Your Rights</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                You have the right to:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Not use our service if you disagree with this policy</li>
                <li>Delete your ChatGPT conversation history at any time</li>
                <li>Contact us with questions about your privacy</li>
              </ul>
            </section>
            
            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Security</h2>
              <p className="text-gray-600 leading-relaxed">
                We rely on OpenAI's security infrastructure to protect your data. We do not have access to your ChatGPT account credentials or any personal information beyond what you share in conversations with DesiDupe.
              </p>
            </section>
            
            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Changes to This Policy</h2>
              <p className="text-gray-600 leading-relaxed">
                We may update this Privacy Policy from time to time. We will notify users of significant changes by updating the "Last updated" date at the top of this page.
              </p>
            </section>
            
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Contact Us</h2>
              <p className="text-gray-600 leading-relaxed">
                If you have any questions about this Privacy Policy, please reach out through our website at <a href="https://desidupe.com" className="text-saffron-500 hover:underline">desidupe.com</a>.
              </p>
            </section>
          </div>
        </div>
      </article>
      
      {/* Simple Footer */}
      <footer className="border-t border-gray-100 py-8 mt-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} DesiDupe. All rights reserved.
        </div>
      </footer>
    </main>
  )
}
