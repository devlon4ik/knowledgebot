'use client';

import { useAuth } from '@/lib/auth-context';
import { mockKnowledgeSources, mockConversations, mockUsageStats } from '@/lib/mock-data';
import { Upload, MessageSquare, Database, CheckCircle, ArrowRight, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import { formatFileSize, formatDate } from '@/lib/utils';

export default function DashboardPage() {
  const { chatbot } = useAuth();

  const stats = [
    { name: 'Total conversations', value: mockUsageStats.total_conversations, change: '+12%', icon: MessageSquare },
    { name: 'Messages this month', value: mockUsageStats.total_messages, change: '+8%', icon: Database },
    { name: 'Knowledge sources', value: mockKnowledgeSources.length, change: 'Ready', icon: Upload },
    { name: 'Resolution rate', value: '87%', change: '+3%', icon: CheckCircle },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Overview</h1>
        <p className="text-gray-600 mt-1">
          Welcome back! Here's what's happening with your chatbot.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
              <span className="text-sm text-green-600 font-medium">{stat.change}</span>
              <span className="text-sm text-gray-500 ml-2">from last month</span>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick Actions */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <Link
              href="/dashboard/knowledge"
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                  <Upload className="h-5 w-5 text-red-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Upload document</p>
                  <p className="text-sm text-gray-500">Add new knowledge sources</p>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 text-gray-400" />
            </Link>

            <Link
              href="/dashboard/playground"
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                  <MessageSquare className="h-5 w-5 text-red-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Test chatbot</p>
                  <p className="text-sm text-gray-500">Try asking questions</p>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 text-gray-400" />
            </Link>

            <Link
              href="/dashboard/widget"
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="h-5 w-5 text-red-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Customize widget</p>
                  <p className="text-sm text-gray-500">Match your brand</p>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 text-gray-400" />
            </Link>
          </div>
        </div>

        {/* Knowledge Processing Status */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Knowledge Sources</h2>
          <div className="space-y-3">
            {mockKnowledgeSources.map((source) => (
              <div
                key={source.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                    <span className="text-xs font-bold text-red-600 uppercase">
                      {source.type}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">{source.name}</p>
                    <p className="text-xs text-gray-500">
                      {formatFileSize(source.size || 0)} • {source.sections_count} sections
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="text-xs text-gray-600 capitalize">{source.status}</span>
                </div>
              </div>
            ))}
          </div>
          <Link
            href="/dashboard/knowledge"
            className="mt-4 block w-full text-center py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            Manage all sources
          </Link>
        </div>
      </div>

      {/* Recent Conversations */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Recent Conversations</h2>
          <Link
            href="/dashboard/conversations"
            className="text-sm font-medium text-red-600 hover:text-red-700"
          >
            View all
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">
                  Visitor
                </th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">
                  First Question
                </th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">
                  Date
                </th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">
                  Messages
                </th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">
                  Status
                </th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">
                  Satisfaction
                </th>
              </tr>
            </thead>
            <tbody>
              {mockConversations.slice(0, 3).map((conv) => (
                <tr key={conv.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm text-gray-900">
                    {conv.visitor_id}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-600 max-w-xs truncate">
                    {conv.messages[0]?.content}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-500">
                    {formatDate(conv.created_at)}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-600">
                    {conv.messages.length}
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${
                        conv.status === 'closed'
                          ? 'bg-green-100 text-green-800'
                          : conv.status === 'active'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {conv.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    {conv.satisfaction ? (
                      <span
                        className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          conv.satisfaction === 'positive'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {conv.satisfaction}
                      </span>
                    ) : (
                      <span className="text-gray-400">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
