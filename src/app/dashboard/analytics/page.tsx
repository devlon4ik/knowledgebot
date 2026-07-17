'use client';

import { mockUsageStats } from '@/lib/mock-data';
import { TrendingUp, Users, MessageSquare, CheckCircle, XCircle, ThumbsUp, BarChart3 } from 'lucide-react';

export default function AnalyticsPage() {
  const stats = [
    { name: 'Total conversations', value: mockUsageStats.total_conversations, icon: MessageSquare, change: '+12%' },
    { name: 'Total messages', value: mockUsageStats.total_messages, icon: BarChart3, change: '+8%' },
    { name: 'Unique visitors', value: mockUsageStats.unique_visitors, icon: Users, change: '+15%' },
    { name: 'Answered questions', value: mockUsageStats.answered_questions, icon: CheckCircle, change: '+5%' },
    { name: 'Unanswered questions', value: mockUsageStats.unanswered_questions, icon: XCircle, change: '-3%' },
    { name: 'Positive feedback', value: `${Math.round(mockUsageStats.positive_feedback_rate * 100)}%`, icon: ThumbsUp, change: '+2%' },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
        <p className="text-gray-600 mt-1">
          Track your chatbot performance and customer satisfaction.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{stat.name}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
              </div>
              <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center">
                <stat.icon className="h-6 w-6 text-red-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center">
              <span className={`text-sm font-medium ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                {stat.change}
              </span>
              <span className="text-sm text-gray-500 ml-2">from last month</span>
            </div>
          </div>
        ))}
      </div>

      {/* Usage Chart Placeholder */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Messages over time</h2>
          <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500">
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>Last 90 days</option>
          </select>
        </div>
        <div className="h-64 flex items-end justify-between space-x-2 px-4">
          {Array.from({ length: 30 }).map((_, i) => {
            const height = 20 + Math.random() * 60;
            return (
              <div
                key={i}
                className="flex-1 bg-red-100 hover:bg-red-200 transition-colors rounded-t"
                style={{ height: `${height}%` }}
              />
            );
          })}
        </div>
        <div className="flex justify-between mt-4 text-xs text-gray-500 px-4">
          <span>30 days ago</span>
          <span>Today</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Top Topics */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <TrendingUp className="h-6 w-6 text-red-600" />
            <h2 className="text-lg font-semibold text-gray-900">Most asked topics</h2>
          </div>
          <div className="space-y-4">
            {mockUsageStats.top_topics.map((topic, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-900">{topic.topic}</span>
                  <span className="text-sm text-gray-600">{topic.count}</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div
                    className="bg-red-600 h-2 rounded-full"
                    style={{ width: `${(topic.count / mockUsageStats.top_topics[0].count) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Unanswered Questions */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <XCircle className="h-6 w-6 text-red-600" />
            <h2 className="text-lg font-semibold text-gray-900">Unanswered questions</h2>
          </div>
          {mockUsageStats.unanswered_questions_list.length > 0 ? (
            <div className="space-y-3">
              {mockUsageStats.unanswered_questions_list.map((question, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-3 p-3 bg-red-50 rounded-lg border border-red-100"
                >
                  <XCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-900">{question}</p>
                    <button className="text-xs text-red-600 font-medium mt-1 hover:text-red-700">
                      Add to knowledge base →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
              <p className="text-gray-600">All questions answered!</p>
            </div>
          )}
        </div>
      </div>

      {/* Export */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 flex items-center justify-between">
        <div>
          <h3 className="font-medium text-gray-900">Export analytics</h3>
          <p className="text-sm text-gray-600 mt-1">
            Download your analytics data as a CSV file.
          </p>
        </div>
        <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors">
          Export CSV
        </button>
      </div>
    </div>
  );
}
