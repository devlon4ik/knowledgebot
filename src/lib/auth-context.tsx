'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Chatbot, KnowledgeSource, Conversation, WidgetConfig, Subscription } from '@/types';
import {
  mockUser,
  mockChatbot,
  mockKnowledgeSources,
  mockConversations,
  mockWidgetConfig,
  mockSubscription,
} from './mock-data';

interface AuthContextType {
  user: User | null;
  chatbot: Chatbot | null;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, fullName: string) => Promise<void>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  createChatbot: (data: { name: string; companyName: string; websiteUrl?: string }) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [chatbot, setChatbot] = useState<Chatbot | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const stored = localStorage.getItem('knowledgebot_user');
    const storedChatbot = localStorage.getItem('knowledgebot_chatbot');
    if (stored) {
      setUser(JSON.parse(stored));
    }
    if (storedChatbot) {
      setChatbot(JSON.parse(storedChatbot));
    }
    setIsLoading(false);
  }, []);

  const signIn = async (email: string, password: string) => {
    // Mock sign in
    await new Promise((resolve) => setTimeout(resolve, 500));
    setUser(mockUser);
    localStorage.setItem('knowledgebot_user', JSON.stringify(mockUser));
  };

  const signUp = async (email: string, password: string, fullName: string) => {
    // Mock sign up
    await new Promise((resolve) => setTimeout(resolve, 500));
    const newUser: User = {
      ...mockUser,
      email,
      full_name: fullName,
    };
    setUser(newUser);
    localStorage.setItem('knowledgebot_user', JSON.stringify(newUser));
  };

  const signOut = async () => {
    setUser(null);
    setChatbot(null);
    localStorage.removeItem('knowledgebot_user');
    localStorage.removeItem('knowledgebot_chatbot');
  };

  const resetPassword = async (email: string) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    // Mock password reset
  };

  const createChatbot = async (data: { name: string; companyName: string; websiteUrl?: string }) => {
    const newChatbot: Chatbot = {
      id: 'bot_' + Date.now(),
      user_id: user!.id,
      name: data.name,
      company_name: data.companyName,
      website_url: data.websiteUrl,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setChatbot(newChatbot);
    localStorage.setItem('knowledgebot_chatbot', JSON.stringify(newChatbot));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        chatbot,
        isLoading,
        signIn,
        signUp,
        signOut,
        resetPassword,
        createChatbot,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
