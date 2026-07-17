'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { Brain, Upload, MessageSquare, Code, ArrowRight, ArrowLeft, FileText, Link as LinkIcon } from 'lucide-react';

export default function OnboardingPage() {
  const router = useRouter();
  const { createChatbot, user } = useAuth();
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  
  // Step 1: Chatbot info
  const [chatbotName, setChatbotName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');

  // Step 2: Knowledge sources
  const [knowledgeType, setKnowledgeType] = useState<'upload' | 'url' | 'text'>('upload');
  const [pastedText, setPastedText] = useState('');
  const [sourceUrl, setSourceUrl] = useState('');

  const handleStep1Complete = async () => {
    if (!chatbotName || !companyName) return;
    setIsLoading(true);
    await createChatbot({
      name: chatbotName,
      companyName,
      websiteUrl: websiteUrl || undefined,
    });
    setIsLoading(false);
    setStep(2);
  };

  const handleStep2Complete = () => {
    setStep(3);
  };

  const handleComplete = () => {
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 py-12">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                    s <= step
                      ? 'bg-red-600 text-white'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {s < step ? '✓' : s}
                </div>
                {s < 4 && (
                  <div
                    className={`w-24 h-1 mx-2 ${
                      s < step ? 'bg-red-600' : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-xs text-gray-600">
            <span>Details</span>
            <span>Knowledge</span>
            <span>Test</span>
            <span>Publish</span>
          </div>
        </div>

        {/* Step 1: Chatbot Details */}
        {step === 1 && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <div className="flex items-center mb-6">
              <Brain className="h-8 w-8 text-red-600 mr-3" />
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Name your chatbot</h2>
                <p className="text-gray-600">Let's set up your AI assistant</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Chatbot name *
                </label>
                <input
                  type="text"
                  value={chatbotName}
                  onChange={(e) => setChatbotName(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  placeholder="e.g., Northstar Support Assistant"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Company name *
                </label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  placeholder="e.g., Northstar CRM"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Website URL (optional)
                </label>
                <input
                  type="url"
                  value={websiteUrl}
                  onChange={(e) => setWebsiteUrl(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  placeholder="https://yourcompany.com"
                />
              </div>
            </div>

            <button
              onClick={handleStep1Complete}
              disabled={!chatbotName || !companyName || isLoading}
              className="mt-8 w-full flex items-center justify-center py-3 px-4 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? 'Creating...' : 'Continue'}
              <ArrowRight className="h-5 w-5 ml-2" />
            </button>
          </div>
        )}

        {/* Step 2: Add Knowledge */}
        {step === 2 && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <div className="flex items-center mb-6">
              <Upload className="h-8 w-8 text-red-600 mr-3" />
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Add your knowledge</h2>
                <p className="text-gray-600">Upload documents or add content</p>
              </div>
            </div>

            <div className="flex space-x-4 mb-6">
              <button
                onClick={() => setKnowledgeType('upload')}
                className={`flex-1 py-3 px-4 rounded-lg border-2 flex items-center justify-center ${
                  knowledgeType === 'upload'
                    ? 'border-red-600 bg-red-50 text-red-600'
                    : 'border-gray-200 text-gray-600 hover:border-gray-300'
                }`}
              >
                <FileText className="h-5 w-5 mr-2" />
                Upload Files
              </button>
              <button
                onClick={() => setKnowledgeType('url')}
                className={`flex-1 py-3 px-4 rounded-lg border-2 flex items-center justify-center ${
                  knowledgeType === 'url'
                    ? 'border-red-600 bg-red-50 text-red-600'
                    : 'border-gray-200 text-gray-600 hover:border-gray-300'
                }`}
              >
                <LinkIcon className="h-5 w-5 mr-2" />
                Add URL
              </button>
              <button
                onClick={() => setKnowledgeType('text')}
                className={`flex-1 py-3 px-4 rounded-lg border-2 flex items-center justify-center ${
                  knowledgeType === 'text'
                    ? 'border-red-600 bg-red-50 text-red-600'
                    : 'border-gray-200 text-gray-600 hover:border-gray-300'
                }`}
              >
                <FileText className="h-5 w-5 mr-2" />
                Paste Text
              </button>
            </div>

            {knowledgeType === 'upload' && (
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-red-400 transition-colors cursor-pointer">
                <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-900 font-medium mb-2">
                  Drop files here or click to upload
                </p>
                <p className="text-gray-500 text-sm mb-4">
                  PDF, DOCX, or TXT (max 10MB each)
                </p>
                <button className="text-red-600 font-medium hover:text-red-700">
                  Browse files
                </button>
              </div>
            )}

            {knowledgeType === 'url' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Website URL
                </label>
                <input
                  type="url"
                  value={sourceUrl}
                  onChange={(e) => setSourceUrl(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  placeholder="https://yourcompany.com/docs"
                />
                <p className="mt-2 text-sm text-gray-500">
                  We'll extract content from the page automatically.
                </p>
              </div>
            )}

            {knowledgeType === 'text' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Paste your content
                </label>
                <textarea
                  value={pastedText}
                  onChange={(e) => setPastedText(e.target.value)}
                  rows={8}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  placeholder="Paste your FAQ, documentation, or any text content here..."
                />
              </div>
            )}

            <div className="flex space-x-4 mt-8">
              <button
                onClick={() => setStep(1)}
                className="flex-1 flex items-center justify-center py-3 px-4 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
              >
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back
              </button>
              <button
                onClick={handleStep2Complete}
                className="flex-1 flex items-center justify-center py-3 px-4 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors"
              >
                Continue
                <ArrowRight className="h-5 w-5 ml-2" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Test */}
        {step === 3 && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <div className="flex items-center mb-6">
              <MessageSquare className="h-8 w-8 text-red-600 mr-3" />
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Test your assistant</h2>
                <p className="text-gray-600">Try asking questions based on your knowledge</p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <div className="flex justify-start mb-4">
                <div className="bg-white border border-gray-200 rounded-lg px-4 py-3 max-w-md shadow-sm">
                  <p className="text-sm text-gray-900">
                    Hi! I'm your {chatbotName}. I've been trained on your knowledge base. 
                    Try asking me a question!
                  </p>
                </div>
              </div>
              
              <div className="space-y-3">
                <p className="text-sm font-medium text-gray-700">Suggested questions:</p>
                <div className="flex flex-wrap gap-2">
                  <button className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:border-red-300 hover:text-red-600 transition-colors">
                    What services does the company provide?
                  </button>
                  <button className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:border-red-300 hover:text-red-600 transition-colors">
                    How can I cancel my subscription?
                  </button>
                  <button className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:border-red-300 hover:text-red-600 transition-colors">
                    What is your refund policy?
                  </button>
                </div>
              </div>
            </div>

            <div className="flex space-x-4">
              <button
                onClick={() => setStep(2)}
                className="flex-1 flex items-center justify-center py-3 px-4 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
              >
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back
              </button>
              <button
                onClick={() => setStep(4)}
                className="flex-1 flex items-center justify-center py-3 px-4 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors"
              >
                Continue
                <ArrowRight className="h-5 w-5 ml-2" />
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Publish */}
        {step === 4 && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <div className="flex items-center mb-6">
              <Code className="h-8 w-8 text-red-600 mr-3" />
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Publish your chatbot</h2>
                <p className="text-gray-600">Embed it on your website</p>
              </div>
            </div>

            <div className="bg-gray-900 rounded-lg p-4 mb-6 overflow-x-auto">
              <code className="text-sm text-green-400 font-mono">
                {`<script src="https://cdn.knowledgebot.app/widget.js" data-bot-id="demo_bot_123"></script>`}
              </code>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex items-start">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                  <span className="text-green-600 text-sm">✓</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Copy the embed code</p>
                  <p className="text-sm text-gray-600">Paste it before the closing {'</body>'} tag</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                  <span className="text-green-600 text-sm">✓</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Customize your widget</p>
                  <p className="text-sm text-gray-600">Match your brand colors and style</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                  <span className="text-green-600 text-sm">✓</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Go live!</p>
                  <p className="text-sm text-gray-600">Your chatbot is ready to help customers</p>
                </div>
              </div>
            </div>

            <button
              onClick={handleComplete}
              className="w-full py-3 px-4 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors"
            >
              Complete setup
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
