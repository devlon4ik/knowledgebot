'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Check, ChevronDown, ChevronUp, MessageSquare, Upload, Code, Brain, Shield, BarChart3, Zap } from 'lucide-react';

const plans = [
  {
    name: 'Free',
    price: 0,
    annualPrice: 0,
    description: 'Perfect for trying out KnowledgeBot',
    features: [
      '1 chatbot',
      '5 documents',
      '100 messages/month',
      'Basic widget customization',
      'KnowledgeBot branding',
    ],
    cta: 'Start for free',
    popular: false,
  },
  {
    name: 'Pro',
    price: 29,
    annualPrice: 278,
    description: 'For growing businesses',
    features: [
      '3 chatbots',
      '100 documents',
      '5,000 messages/month',
      'Remove branding',
      'Advanced customization',
      'Basic analytics',
    ],
    cta: 'Start Pro trial',
    popular: true,
  },
  {
    name: 'Business',
    price: 99,
    annualPrice: 950,
    description: 'For scaling teams',
    features: [
      '10 chatbots',
      'Unlimited documents',
      '25,000 messages/month',
      'Advanced analytics',
      'Multiple team members',
      'Priority support',
    ],
    cta: 'Contact sales',
    popular: false,
  },
];

const faqs = [
  {
    question: 'What file formats are supported?',
    answer: 'KnowledgeBot supports PDF, DOCX, and TXT files. You can also paste text directly or provide website URLs for automatic content extraction.',
  },
  {
    question: 'Can I embed the chatbot on any website?',
    answer: 'Yes! The widget works on any website where you can add a small JavaScript snippet. We provide easy integration guides for WordPress, Webflow, Shopify, and custom HTML sites.',
  },
  {
    question: 'Does the chatbot answer only from my documents?',
    answer: 'Yes, the chatbot is trained exclusively on your uploaded knowledge base. It will clearly indicate when it cannot find information in your documents rather than making things up.',
  },
  {
    question: 'Can I update the knowledge base later?',
    answer: 'Absolutely! You can add, remove, or update documents at any time. The chatbot will automatically incorporate new information within minutes.',
  },
  {
    question: 'Is there a free plan?',
    answer: 'Yes! Our Free plan includes 1 chatbot, 5 documents, and 100 messages per month. It\'s perfect for testing and small projects.',
  },
];

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [billingAnnual, setBillingAnnual] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-full bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/" className="flex items-center space-x-2">
                <Brain className="h-8 w-8 text-red-600" />
                <span className="text-xl font-bold text-gray-900">KnowledgeBot</span>
              </Link>
              <div className="hidden md:flex ml-10 space-x-8">
                <a href="#product" className="text-gray-600 hover:text-gray-900">Product</a>
                <a href="#how-it-works" className="text-gray-600 hover:text-gray-900">How it works</a>
                <a href="#pricing" className="text-gray-600 hover:text-gray-900">Pricing</a>
                <a href="#faq" className="text-gray-600 hover:text-gray-900">FAQ</a>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/auth/signin" className="text-gray-600 hover:text-gray-900">
                Sign in
              </Link>
              <Link
                href="/auth/signup"
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
              >
                Start for free
              </Link>
            </div>
            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </nav>
        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100">
            <div className="px-4 py-4 space-y-4">
              <a href="#product" className="block text-gray-600 hover:text-gray-900">Product</a>
              <a href="#how-it-works" className="block text-gray-600 hover:text-gray-900">How it works</a>
              <a href="#pricing" className="block text-gray-600 hover:text-gray-900">Pricing</a>
              <a href="#faq" className="block text-gray-600 hover:text-gray-900">FAQ</a>
              <Link href="/auth/signin" className="block text-gray-600 hover:text-gray-900">Sign in</Link>
              <Link
                href="/auth/signup"
                className="block bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 text-center"
              >
                Start for free
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Turn your company knowledge into an{' '}
              <span className="text-red-600">AI support assistant</span>
            </h1>
            <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto">
              Upload your documentation, create an AI chatbot in minutes, and embed it directly into your website.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/auth/signup"
                className="bg-red-600 text-white px-8 py-4 rounded-lg text-lg font-medium hover:bg-red-700 transition-colors"
              >
                Build your chatbot
              </Link>
              <a
                href="#demo"
                className="bg-white text-gray-700 border border-gray-300 px-8 py-4 rounded-lg text-lg font-medium hover:bg-gray-50 transition-colors"
              >
                View live demo
              </a>
            </div>

            {/* Product Preview */}
            <div className="mt-16 bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden max-w-5xl mx-auto">
              <div className="bg-gray-50 px-4 py-3 border-b border-gray-200 flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <div className="grid md:grid-cols-2 gap-0">
                <div className="p-8 border-r border-gray-200">
                  <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                    <Upload className="h-5 w-5 mr-2 text-red-600" />
                    Upload Knowledge
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                      <div className="w-10 h-10 bg-red-100 rounded flex items-center justify-center mr-3">
                        <span className="text-xs font-bold text-red-600">PDF</span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">Product Overview.pdf</p>
                        <p className="text-xs text-gray-500">245 KB • Ready</p>
                      </div>
                    </div>
                    <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                      <div className="w-10 h-10 bg-red-100 rounded flex items-center justify-center mr-3">
                        <span className="text-xs font-bold text-red-600">DOC</span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">Support FAQ.docx</p>
                        <p className="text-xs text-gray-500">95 KB • Ready</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                    <MessageSquare className="h-5 w-5 mr-2 text-red-600" />
                    Chat Preview
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-end">
                      <div className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm max-w-xs">
                        Can I change my subscription plan?
                      </div>
                    </div>
                    <div className="flex justify-start">
                      <div className="bg-gray-100 text-gray-900 px-4 py-2 rounded-lg text-sm max-w-xs">
                        <p>Yes. You can change your plan from the Billing section. The new plan will take effect immediately.</p>
                        <p className="text-xs text-gray-500 mt-2">Source: Billing Policy.pdf</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900">How it works</h2>
              <p className="mt-4 text-xl text-gray-600">Get your AI assistant running in three simple steps</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center p-8">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Upload className="h-8 w-8 text-red-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">1. Upload your knowledge</h3>
                <p className="text-gray-600">
                  Upload PDFs, DOCX files, or paste text. Our AI processes and indexes your content automatically.
                </p>
              </div>
              <div className="text-center p-8">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Brain className="h-8 w-8 text-red-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">2. Test and customize</h3>
                <p className="text-gray-600">
                  Chat with your assistant in our playground. Customize the widget appearance to match your brand.
                </p>
              </div>
              <div className="text-center p-8">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Code className="h-8 w-8 text-red-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">3. Embed on your website</h3>
                <p className="text-gray-600">
                  Copy a simple code snippet and paste it into your website. Your chatbot goes live instantly.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="product" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900">Everything you need</h2>
              <p className="mt-4 text-xl text-gray-600">Powerful features to deliver exceptional support</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-xl border border-gray-200">
                <Upload className="h-8 w-8 text-red-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Multiple File Formats</h3>
                <p className="text-gray-600">PDF, DOCX, TXT support plus URL import and manual text entry.</p>
              </div>
              <div className="bg-white p-6 rounded-xl border border-gray-200">
                <Brain className="h-8 w-8 text-red-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">AI-Powered Answers</h3>
                <p className="text-gray-600">Intelligent responses based solely on your company knowledge base.</p>
              </div>
              <div className="bg-white p-6 rounded-xl border border-gray-200">
                <MessageSquare className="h-8 w-8 text-red-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">ChatGPT-like Interface</h3>
                <p className="text-gray-600">Test and refine your chatbot in our intuitive playground.</p>
              </div>
              <div className="bg-white p-6 rounded-xl border border-gray-200">
                <Code className="h-8 w-8 text-red-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Embeddable Widget</h3>
                <p className="text-gray-600">Beautiful, customizable widget that integrates seamlessly.</p>
              </div>
              <div className="bg-white p-6 rounded-xl border border-gray-200">
                <Shield className="h-8 w-8 text-red-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Source Citations</h3>
                <p className="text-gray-600">Every answer includes references to source documents.</p>
              </div>
              <div className="bg-white p-6 rounded-xl border border-gray-200">
                <BarChart3 className="h-8 w-8 text-red-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Usage Analytics</h3>
                <p className="text-gray-600">Track conversations, satisfaction, and common questions.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Demo Section */}
        <section id="demo" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900">See it in action</h2>
              <p className="mt-4 text-xl text-gray-600">Real conversations from Northstar CRM's support assistant</p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
              <div className="space-y-6">
                <div className="flex justify-end">
                  <div className="bg-red-600 text-white px-5 py-3 rounded-2xl rounded-tr-sm max-w-md">
                    <p className="text-sm">Can I change my subscription plan?</p>
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="bg-white text-gray-900 px-5 py-3 rounded-2xl rounded-tl-sm max-w-md border border-gray-200 shadow-sm">
                    <p className="text-sm">Yes. You can change your plan from the Billing section in your account settings. The new plan will take effect immediately, and any price difference will be prorated.</p>
                    <div className="mt-3 pt-3 border-t border-gray-100">
                      <p className="text-xs text-gray-500 flex items-center">
                        <Upload className="h-3 w-3 mr-1" />
                        Source: Billing and Subscription Policy.pdf
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900">Simple, transparent pricing</h2>
              <p className="mt-4 text-xl text-gray-600">Start free, upgrade as you grow</p>
              <div className="mt-6 flex items-center justify-center space-x-4">
                <span className={`text-sm ${!billingAnnual ? 'text-gray-900 font-medium' : 'text-gray-500'}`}>Monthly</span>
                <button
                  onClick={() => setBillingAnnual(!billingAnnual)}
                  className={`relative w-14 h-7 rounded-full transition-colors ${billingAnnual ? 'bg-red-600' : 'bg-gray-300'}`}
                >
                  <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-transform ${billingAnnual ? 'left-8' : 'left-1'}`}></div>
                </button>
                <span className={`text-sm ${billingAnnual ? 'text-gray-900 font-medium' : 'text-gray-500'}`}>
                  Annual <span className="text-green-600 text-xs font-medium">(Save 20%)</span>
                </span>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {plans.map((plan, index) => (
                <div
                  key={plan.name}
                  className={`bg-white rounded-2xl p-8 border-2 ${
                    plan.popular ? 'border-red-600 relative' : 'border-gray-200'
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <span className="bg-red-600 text-white text-xs font-medium px-3 py-1 rounded-full">
                        Most popular
                      </span>
                    </div>
                  )}
                  <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
                  <p className="text-gray-600 text-sm mt-2">{plan.description}</p>
                  <div className="mt-6">
                    <span className="text-4xl font-bold text-gray-900">
                      ${billingAnnual ? plan.annualPrice : plan.price}
                    </span>
                    <span className="text-gray-600">/{billingAnnual ? 'year' : 'month'}</span>
                  </div>
                  <ul className="mt-6 space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start">
                        <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/auth/signup"
                    className={`mt-8 block w-full py-3 px-4 rounded-lg text-center font-medium transition-colors ${
                      plan.popular
                        ? 'bg-red-600 text-white hover:bg-red-700'
                        : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900">Frequently asked questions</h2>
            </div>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="border border-gray-200 rounded-lg">
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50"
                  >
                    <span className="font-medium text-gray-900">{faq.question}</span>
                    {openFaq === index ? (
                      <ChevronUp className="h-5 w-5 text-gray-500" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-gray-500" />
                    )}
                  </button>
                  {openFaq === index && (
                    <div className="px-6 pb-4 text-gray-600">{faq.answer}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Brain className="h-6 w-6 text-red-500" />
                <span className="text-lg font-bold">KnowledgeBot</span>
              </div>
              <p className="text-gray-400 text-sm">
                Turn your company knowledge into an AI support assistant.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#product" className="hover:text-white">Features</a></li>
                <li><a href="#pricing" className="hover:text-white">Pricing</a></li>
                <li><a href="#demo" className="hover:text-white">Demo</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white">Terms of Service</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="mailto:support@knowledgebot.app" className="hover:text-white">support@knowledgebot.app</a></li>
                <li><a href="#" className="hover:text-white">Help Center</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-gray-800 text-center text-sm text-gray-400">
            © {new Date().getFullYear()} KnowledgeBot. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
