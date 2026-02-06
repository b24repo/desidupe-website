'use client'

import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()
  
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-saffron-400 to-saffron-600 flex items-center justify-center">
                <span className="text-white font-bold text-lg">D</span>
              </div>
              <span className="text-white font-bold text-xl">DesiDupe</span>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              Your AI-powered shopping assistant for finding cheaper alternatives on Indian e-commerce platforms. Powered by ChatGPT.
            </p>
            <a
              href="https://chatgpt.com/g/g-desidupe"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-saffron-400 hover:text-saffron-300 font-medium transition-colors"
            >
              Try DesiDupe on ChatGPT
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#features" className="hover:text-saffron-400 transition-colors">Features</a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-saffron-400 transition-colors">How It Works</a>
              </li>
              <li>
                <a href="#platforms" className="hover:text-saffron-400 transition-colors">Supported Platforms</a>
              </li>
            </ul>
          </div>
          
          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/privacy" className="hover:text-saffron-400 transition-colors">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-saffron-400 transition-colors">Terms of Service</Link>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Bottom bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {currentYear} DesiDupe. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm">
            Made with 🧡 in India
          </p>
        </div>
      </div>
    </footer>
  )
}
