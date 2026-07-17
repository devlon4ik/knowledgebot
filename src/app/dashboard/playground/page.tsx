'use client';

import { useState, useRef, useEffect } from 'react';
import { useAuth } from '@/lib/auth-context';
import { mockKnowledgeSources, knowledgeBaseResponses } from '@/lib/mock-data';
import { Send, Copy, ThumbsUp, ThumbsDown, RefreshCw, MessageSquare, Sparkles } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  sources?: string[];
  timestamp: Date;
}

const suggestedQuestions = [
  'What services does the company provide?',
  'How can I cancel my subscription?',
  'What is your refund policy?',
];

export default function PlaygroundPage() {
  const { chatbot } = useAuth();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: `Hi! I'm ${chatbot?.name || 'your assistant'}. I've been trained on your knowledge base. Ask me anything!`,
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [feedback, setFeedback] = useState<Record<string, 'positive' | 'negative' | null>>({});

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const findRelevantResponse = (question: string): { answer: string; sources: string[] } | null => {
    const lowerQuestion = question.toLowerCase();
    
    for (const [key, response] of Object.entries(knowledgeBaseResponses)) {
      if (lowerQuestion.includes(key)) {
        return response;
      }
    }
    return null;
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    // Simulate AI response delay
    await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 1000));

    const relevantResponse = findRelevantResponse(userMessage.content);

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: relevantResponse
        ? relevantResponse.answer
        : "I could not find this information in the uploaded knowledge base. Please try rephrasing your question or contact support for assistance.",
      sources: relevantResponse?.sources,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, assistantMessage]);
    setIsLoading(false);
  };

  const handleSuggestedQuestion = (question: string) => {
    setInputValue(question);
  };

  const handleCopy = (content: string) => {
    navigator.clipboard.writeText(content);
  };

  const handleFeedback = (messageId: string, isPositive: boolean) => {
    setFeedback((prev) => ({
      ...prev,
      [messageId]: isPositive ? 'positive' : 'negative',
    }));
  };

  const handleRegenerate = async (messageIndex: number) => {
    const userMessage = messages[messageIndex - 1];
    if (!userMessage || userMessage.role !== 'user') return;

    // Remove the assistant message
    setMessages((prev) => prev.slice(0, messageIndex));
    setIsLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 1000));

    const relevantResponse = findRelevantResponse(userMessage.content);

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: relevantResponse
        ? relevantResponse.answer
        : "I could not find this information in the uploaded knowledge base.",
      sources: relevantResponse?.sources,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, assistantMessage]);
    setIsLoading(false);
  };

  if (!chatbot) {
    return (
      <div className="max-w-2xl mx-auto text-center py-12">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">No chatbot yet</h1>
        <p className="text-gray-600">
          Create your first chatbot to start testing conversations.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto h-[calc(100vh-8rem)] flex flex-col">
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-2xl font-bold text-gray-900">Playground</h1>
        <p className="text-gray-600 mt-1">
          Test your chatbot with questions based on your uploaded knowledge.
        </p>
      </div>

      {/* Chat Container */}
      <div className="flex-1 bg-white rounded-xl border border-gray-200 flex flex-col overflow-hidden">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((message, index) => (
            <div
              key={message.id}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-2xl ${
                  message.role === 'user'
                    ? 'bg-red-600 text-white rounded-2xl rounded-tr-sm'
                    : 'bg-gray-50 text-gray-900 rounded-2xl rounded-tl-sm border border-gray-200'
                } px-5 py-4`}
              >
                <p className="text-sm leading-relaxed">{message.content}</p>

                {/* Sources for assistant messages */}
                {message.role === 'assistant' && message.sources && message.sources.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <p className="text-xs text-gray-500 flex items-center flex-wrap gap-2">
                      <MessageSquare className="h-3 w-3" />
                      Sources:
                      {message.sources.map((source, i) => (
                        <span key={i} className="bg-white px-2 py-0.5 rounded border border-gray-200">
                          {source}
                        </span>
                      ))}
                    </p>
                  </div>
                )}

                {/* Actions for assistant messages */}
                {message.role === 'assistant' && (
                  <div className="mt-3 flex items-center space-x-2">
                    <button
                      onClick={() => handleCopy(message.content)}
                      className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-200 rounded transition-colors"
                      title="Copy"
                    >
                      <Copy className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleFeedback(message.id, true)}
                      className={`p-1.5 rounded transition-colors ${
                        feedback[message.id] === 'positive'
                          ? 'text-green-600 bg-green-100'
                          : 'text-gray-400 hover:text-gray-600 hover:bg-gray-200'
                      }`}
                      title="Helpful"
                    >
                      <ThumbsUp className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleFeedback(message.id, false)}
                      className={`p-1.5 rounded transition-colors ${
                        feedback[message.id] === 'negative'
                          ? 'text-red-600 bg-red-100'
                          : 'text-gray-400 hover:text-gray-600 hover:bg-gray-200'
                      }`}
                      title="Not helpful"
                    >
                      <ThumbsDown className="h-4 w-4" />
                    </button>
                    {index > 0 && (
                      <button
                        onClick={() => handleRegenerate(index)}
                        className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-200 rounded transition-colors"
                        title="Regenerate"
                      >
                        <RefreshCw className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Loading indicator */}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-gray-50 border border-gray-200 rounded-2xl rounded-tl-sm px-5 py-4">
                <div className="flex space-x-2">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Questions */}
        {messages.length < 3 && (
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
            <p className="text-sm text-gray-600 mb-3 flex items-center">
              <Sparkles className="h-4 w-4 mr-2" />
              Suggested questions:
            </p>
            <div className="flex flex-wrap gap-2">
              {suggestedQuestions.map((question, i) => (
                <button
                  key={i}
                  onClick={() => handleSuggestedQuestion(question)}
                  className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:border-red-300 hover:text-red-600 transition-colors"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-gray-200">
          <div className="flex space-x-3">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask a question..."
              disabled={isLoading}
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 disabled:bg-gray-100"
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputValue.trim() || isLoading}
              className="px-6 py-3 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center"
            >
              <Send className="h-5 w-5" />
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            The chatbot answers based only on your uploaded knowledge base.
          </p>
        </div>
      </div>

      {/* Knowledge Base Status */}
      <div className="mt-4 bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
            <MessageSquare className="h-4 w-4 text-blue-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-blue-900">
              {mockKnowledgeSources.length} knowledge sources active
            </p>
            <p className="text-xs text-blue-700">
              Your chatbot is trained on {mockKnowledgeSources.reduce((acc, s) => acc + (s.sections_count || 0), 0)} sections
            </p>
          </div>
        </div>
        <a
          href="/dashboard/knowledge"
          className="text-sm font-medium text-blue-600 hover:text-blue-800"
        >
          Manage sources →
        </a>
      </div>
    </div>
  );
}
