import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service - DesiDupe',
  description: 'Terms and conditions for using DesiDupe.',
}

export default function TermsOfService() {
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
            Terms of Service
          </h1>
          <p className="text-gray-500 mb-8">
            Last updated: February 7, 2026
          </p>
          
          <div className="prose prose-gray max-w-none">
            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">1. Service Description</h2>
              <p className="text-gray-600 leading-relaxed">
                DesiDupe is a ChatGPT-based application that helps users discover cheaper alternatives for products available on Indian e-commerce platforms. Our service searches across platforms like Flipkart, Amazon India, Meesho, Myntra, Ajio, and Tata CLiQ to provide product recommendations and price comparisons.
              </p>
            </section>
            
            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">2. Acceptance of Terms</h2>
              <p className="text-gray-600 leading-relaxed">
                By using DesiDupe, you agree to these Terms of Service. If you do not agree with any part of these terms, please do not use our service.
              </p>
            </section>
            
            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">3. Use of Service</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                You agree to use DesiDupe only for:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Finding product alternatives and comparing prices</li>
                <li>Personal, non-commercial purposes</li>
                <li>Lawful activities that comply with applicable laws</li>
              </ul>
              <p className="text-gray-600 leading-relaxed mt-4">
                You agree NOT to:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Use the service for any illegal purpose</li>
                <li>Attempt to manipulate or abuse the system</li>
                <li>Use automated tools to access the service excessively</li>
                <li>Resell or redistribute information obtained from DesiDupe</li>
              </ul>
            </section>
            
            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">4. Product Information Disclaimer</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                <strong>Prices and Availability:</strong> Product prices, availability, and specifications shown by DesiDupe are retrieved from third-party e-commerce platforms and may change at any time. We do not guarantee that prices shown are current or accurate at the time of your purchase.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                <strong>Product Quality:</strong> DesiDupe does not sell products directly. We are not responsible for the quality, authenticity, or condition of products purchased from third-party platforms.
              </p>
              <p className="text-gray-600 leading-relaxed">
                <strong>Third-Party Sites:</strong> When you click on product links, you will be redirected to third-party e-commerce websites. Your purchases and interactions on those sites are governed by their respective terms and policies.
              </p>
            </section>
            
            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">5. No Warranty</h2>
              <p className="text-gray-600 leading-relaxed">
                DesiDupe is provided "as is" and "as available" without warranties of any kind, either express or implied. We do not warrant that the service will be uninterrupted, error-free, or that the information provided will be accurate or complete.
              </p>
            </section>
            
            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">6. Limitation of Liability</h2>
              <p className="text-gray-600 leading-relaxed">
                To the maximum extent permitted by law, DesiDupe and its creators shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, or other intangible losses, resulting from:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 mt-4">
                <li>Your use or inability to use the service</li>
                <li>Any purchases made based on our recommendations</li>
                <li>Inaccurate or outdated product information</li>
                <li>Any third-party conduct or content</li>
              </ul>
            </section>
            
            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">7. Intellectual Property</h2>
              <p className="text-gray-600 leading-relaxed">
                The DesiDupe name, logo, and service are owned by us. Product names, logos, and trademarks mentioned belong to their respective owners. We do not claim ownership of any third-party intellectual property.
              </p>
            </section>
            
            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">8. Third-Party Platform Terms</h2>
              <p className="text-gray-600 leading-relaxed">
                DesiDupe operates on OpenAI's ChatGPT platform. Your use of DesiDupe is also subject to <a href="https://openai.com/policies/terms-of-use" target="_blank" rel="noopener noreferrer" className="text-saffron-500 hover:underline">OpenAI's Terms of Use</a>.
              </p>
            </section>
            
            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">9. Changes to Terms</h2>
              <p className="text-gray-600 leading-relaxed">
                We reserve the right to modify these Terms of Service at any time. Changes will be effective immediately upon posting. Continued use of DesiDupe after changes constitutes acceptance of the new terms.
              </p>
            </section>
            
            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">10. Governing Law</h2>
              <p className="text-gray-600 leading-relaxed">
                These Terms shall be governed by and construed in accordance with the laws of India, without regard to its conflict of law provisions.
              </p>
            </section>
            
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">11. Contact</h2>
              <p className="text-gray-600 leading-relaxed">
                For questions about these Terms of Service, please contact us through our website at <a href="https://desidupe.com" className="text-saffron-500 hover:underline">desidupe.com</a>.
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
