export interface User {
  id: string;
  email: string;
  full_name?: string;
  avatar_url?: string;
}

export interface Chatbot {
  id: string;
  user_id: string;
  name: string;
  company_name: string;
  website_url?: string;
  created_at: string;
  updated_at: string;
}

export interface KnowledgeSource {
  id: string;
  chatbot_id: string;
  name: string;
  type: 'pdf' | 'docx' | 'txt' | 'url' | 'text';
  size?: number;
  content?: string;
  url?: string;
  status: 'uploading' | 'processing' | 'ready' | 'failed';
  sections_count?: number;
  created_at: string;
}

export interface Conversation {
  id: string;
  chatbot_id: string;
  visitor_id?: string;
  messages: Message[];
  created_at: string;
  status: 'active' | 'closed' | 'escalated';
  satisfaction?: 'positive' | 'negative';
}

export interface Message {
  id: string;
  conversation_id: string;
  role: 'user' | 'assistant';
  content: string;
  sources?: string[];
  created_at: string;
}

export interface WidgetConfig {
  chatbot_id: string;
  title: string;
  welcome_message: string;
  primary_color: string;
  avatar_url?: string;
  launcher_icon: 'chat' | 'support' | 'help';
  position: 'bottom-left' | 'bottom-right';
  theme: 'light' | 'dark';
  show_branding: boolean;
}

export interface UsageStats {
  chatbot_id: string;
  period: string;
  total_conversations: number;
  total_messages: number;
  unique_visitors: number;
  answered_questions: number;
  unanswered_questions: number;
  positive_feedback_rate: number;
  top_topics: { topic: string; count: number }[];
  unanswered_questions_list: string[];
}

export interface Plan {
  id: 'free' | 'pro' | 'business';
  name: string;
  price: number;
  annualPrice: number;
  features: {
    chatbots: number;
    documents: number | 'unlimited';
    messages: number;
    branding: boolean;
    customization: 'basic' | 'advanced';
    analytics: 'basic' | 'advanced';
    team_members: number;
    support: 'community' | 'email' | 'priority';
  };
}

export interface Subscription {
  user_id: string;
  plan_id: 'free' | 'pro' | 'business';
  status: 'active' | 'cancelled' | 'past_due';
  current_period_start: string;
  current_period_end: string;
  cancel_at_period_end: boolean;
}
