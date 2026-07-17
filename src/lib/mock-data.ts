// Mock data store for MVP demonstration
// In production, this would be replaced with actual Supabase calls

import { User, Chatbot, KnowledgeSource, Conversation, WidgetConfig, UsageStats, Subscription } from '@/types';

// Mock current user
export const mockUser: User = {
  id: 'user_1',
  email: 'demo@northstarcrm.com',
  full_name: 'Alex Johnson',
  avatar_url: undefined,
};

// Mock chatbot
export const mockChatbot: Chatbot = {
  id: 'bot_1',
  user_id: 'user_1',
  name: 'Northstar Support Assistant',
  company_name: 'Northstar CRM',
  website_url: 'https://northstarcrm.com',
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
};

// Mock knowledge sources
export const mockKnowledgeSources: KnowledgeSource[] = [
  {
    id: 'ks_1',
    chatbot_id: 'bot_1',
    name: 'Product Overview.pdf',
    type: 'pdf',
    size: 245000,
    status: 'ready',
    sections_count: 12,
    created_at: new Date(Date.now() - 86400000 * 5).toISOString(),
  },
  {
    id: 'ks_2',
    chatbot_id: 'bot_1',
    name: 'Billing and Subscription Policy.pdf',
    type: 'pdf',
    size: 128000,
    status: 'ready',
    sections_count: 8,
    created_at: new Date(Date.now() - 86400000 * 4).toISOString(),
  },
  {
    id: 'ks_3',
    chatbot_id: 'bot_1',
    name: 'Account Security Guide.pdf',
    type: 'pdf',
    size: 189000,
    status: 'ready',
    sections_count: 15,
    created_at: new Date(Date.now() - 86400000 * 3).toISOString(),
  },
  {
    id: 'ks_4',
    chatbot_id: 'bot_1',
    name: 'Customer Support FAQ.docx',
    type: 'docx',
    size: 95000,
    status: 'ready',
    sections_count: 24,
    created_at: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
];

// Mock conversations
export const mockConversations: Conversation[] = [
  {
    id: 'conv_1',
    chatbot_id: 'bot_1',
    visitor_id: 'visitor_1',
    status: 'closed',
    satisfaction: 'positive',
    created_at: new Date(Date.now() - 3600000 * 2).toISOString(),
    messages: [
      {
        id: 'msg_1',
        conversation_id: 'conv_1',
        role: 'user',
        content: 'Can I change my subscription plan?',
        created_at: new Date(Date.now() - 3600000 * 2).toISOString(),
      },
      {
        id: 'msg_2',
        conversation_id: 'conv_1',
        role: 'assistant',
        content: 'Yes. You can change your plan from the Billing section in your account settings. The new plan will take effect immediately, and any price difference will be prorated.',
        sources: ['Billing and Subscription Policy.pdf'],
        created_at: new Date(Date.now() - 3600000 * 2 + 1000).toISOString(),
      },
    ],
  },
  {
    id: 'conv_2',
    chatbot_id: 'bot_1',
    visitor_id: 'visitor_2',
    status: 'active',
    created_at: new Date(Date.now() - 3600000).toISOString(),
    messages: [
      {
        id: 'msg_3',
        conversation_id: 'conv_2',
        role: 'user',
        content: 'How do I reset my password?',
        created_at: new Date(Date.now() - 3600000).toISOString(),
      },
      {
        id: 'msg_4',
        conversation_id: 'conv_2',
        role: 'assistant',
        content: 'To reset your password, click on "Forgot Password" on the login page. Enter your email address and we\'ll send you a link to create a new password. The link expires in 24 hours.',
        sources: ['Account Security Guide.pdf'],
        created_at: new Date(Date.now() - 3600000 + 1000).toISOString(),
      },
    ],
  },
  {
    id: 'conv_3',
    chatbot_id: 'bot_1',
    visitor_id: 'visitor_3',
    status: 'escalated',
    satisfaction: 'negative',
    created_at: new Date(Date.now() - 7200000).toISOString(),
    messages: [
      {
        id: 'msg_5',
        conversation_id: 'conv_3',
        role: 'user',
        content: 'What integrations do you support?',
        created_at: new Date(Date.now() - 7200000).toISOString(),
      },
      {
        id: 'msg_6',
        conversation_id: 'conv_3',
        role: 'assistant',
        content: 'I could not find specific information about integrations in the uploaded knowledge base. Let me connect you with a human agent who can help.',
        sources: [],
        created_at: new Date(Date.now() - 7200000 + 1000).toISOString(),
      },
    ],
  },
];

// Mock widget config
export const mockWidgetConfig: WidgetConfig = {
  chatbot_id: 'bot_1',
  title: 'Northstar Support',
  welcome_message: 'Hi! How can we help you today?',
  primary_color: '#CC0000',
  launcher_icon: 'chat',
  position: 'bottom-right',
  theme: 'light',
  show_branding: true,
};

// Mock usage stats
export const mockUsageStats: UsageStats = {
  chatbot_id: 'bot_1',
  period: '2024-01',
  total_conversations: 156,
  total_messages: 423,
  unique_visitors: 89,
  answered_questions: 398,
  unanswered_questions: 25,
  positive_feedback_rate: 0.87,
  top_topics: [
    { topic: 'Subscription changes', count: 45 },
    { topic: 'Password reset', count: 38 },
    { topic: 'Refund policy', count: 32 },
    { topic: 'CRM integrations', count: 28 },
    { topic: 'Account security', count: 24 },
  ],
  unanswered_questions_list: [
    'Do you have a mobile app?',
    'Can I export data to CSV?',
    'What API rate limits apply?',
  ],
};

// Mock subscription
export const mockSubscription: Subscription = {
  user_id: 'user_1',
  plan_id: 'free',
  status: 'active',
  current_period_start: new Date().toISOString(),
  current_period_end: new Date(Date.now() + 30 * 86400000).toISOString(),
  cancel_at_period_end: false,
};

// Mock plans
export const plans = [
  {
    id: 'free' as const,
    name: 'Free',
    price: 0,
    annualPrice: 0,
    features: {
      chatbots: 1,
      documents: 5,
      messages: 100,
      branding: true,
      customization: 'basic' as const,
      analytics: 'basic' as const,
      team_members: 1,
      support: 'community' as const,
    },
  },
  {
    id: 'pro' as const,
    name: 'Pro',
    price: 29,
    annualPrice: 278,
    features: {
      chatbots: 3,
      documents: 100,
      messages: 5000,
      branding: false,
      customization: 'advanced' as const,
      analytics: 'basic' as const,
      team_members: 3,
      support: 'email' as const,
    },
  },
  {
    id: 'business' as const,
    name: 'Business',
    price: 99,
    annualPrice: 950,
    features: {
      chatbots: 10,
      documents: 'unlimited' as const,
      messages: 25000,
      branding: false,
      customization: 'advanced' as const,
      analytics: 'advanced' as const,
      team_members: 10,
      support: 'priority' as const,
    },
  },
];

// Mock knowledge base responses
export const knowledgeBaseResponses: Record<string, { answer: string; sources: string[] }> = {
  'subscription': {
    answer: 'Yes. You can change your plan from the Billing section in your account settings. The new plan will take effect immediately, and any price difference will be prorated.',
    sources: ['Billing and Subscription Policy.pdf'],
  },
  'password': {
    answer: 'To reset your password, click on "Forgot Password" on the login page. Enter your email address and we\'ll send you a link to create a new password. The link expires in 24 hours.',
    sources: ['Account Security Guide.pdf'],
  },
  'refund': {
    answer: 'We offer a 30-day money-back guarantee for all paid plans. If you\'re not satisfied, contact our support team within 30 days of purchase for a full refund.',
    sources: ['Billing and Subscription Policy.pdf'],
  },
  'services': {
    answer: 'Northstar CRM provides a comprehensive customer relationship management platform with contact management, sales pipeline tracking, email integration, reporting dashboards, and team collaboration tools.',
    sources: ['Product Overview.pdf'],
  },
  'cancel': {
    answer: 'You can cancel your subscription at any time from the Billing settings. Your account will remain active until the end of your current billing period.',
    sources: ['Billing and Subscription Policy.pdf'],
  },
};
