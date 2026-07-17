'use client';

import { useState } from 'react';
import { mockConversations } from '@/lib/mock-data';
import { Search, Filter, MessageSquare, ChevronRight, X, ThumbsUp, ThumbsDown, AlertCircle } from 'lucide-react';
import { formatDateTime } from '@/lib/utils';

export default function ConversationsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'closed' | 'escalated'>('all');
  const [selectedConversation, setSelectedConversation] = useState<typeof mockConversations[0] | null>(null);

  const filteredConversations = mockConversations.filter((conv) => {
    const matchesSearch = conv.messages.some((msg) =>
      msg.content.toLowerCase().includes(searchQuery.toLowerCase())
    );
    const matchesStatus = statusFilter === 'all' || conv.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'closed':
        return 'bg-green-100 text-green-800';
      case 'active':
        return 'bg-blue-100 text-blue-800';
      case 'escalated':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Conversations</h1>
          <p className="text-gray-600 mt-1">
            View and manage customer conversations with your chatbot.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search conversations..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
          />
        </div>
        <div className="flex items-center space-x-2">
          <Filter className="h-5 w-5 text-gray-400" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
          >
            <option value="all">All statuses</option>
            <option value="active">Active</option>
            <option value="closed">Closed</option>
            <option value="escalated">Escalated</option>
          </select>
        </div>
      </div>

      {/* Conversations List */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-4 px-6 text-xs font-medium text-gray-500 uppercase">
                  Visitor
                </th>
                <th className="text-left py-4 px-6 text-xs font-medium text-gray-500 uppercase">
                  First Question
                </th>
                <th className="text-left py-4 px-6 text-xs font-medium text-gray-500 uppercase">
                  Date
                </th>
                <th className="text-left py-4 px-6 text-xs font-medium text-gray-500 uppercase">
                  Messages
                </th>
                <th className="text-left py-4 px-6 text-xs font-medium text-gray-500 uppercase">
                  Status
                </th>
                <th className="text-left py-4 px-6 text-xs font-medium text-gray-500 uppercase">
                  Satisfaction
                </th>
                <th className="text-right py-4 px-6 text-xs font-medium text-gray-500 uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredConversations.map((conv) => (
                <tr
                  key={conv.id}
                  className="hover:bg-gray-50 cursor-pointer"
                  onClick={() => setSelectedConversation(conv)}
                >
                  <td className="py-4 px-6 text-sm font-medium text-gray-900">
                    {conv.visitor_id}
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-600 max-w-xs truncate">
                    {conv.messages[0]?.content}
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-500">
                    {formatDateTime(conv.created_at)}
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-600">
                    {conv.messages.length}
                  </td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getStatusColor(conv.status)}`}>
                      {conv.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    {conv.satisfaction ? (
                      <div className="flex items-center space-x-1">
                        {conv.satisfaction === 'positive' ? (
                          <ThumbsUp className="h-4 w-4 text-green-500" />
                        ) : (
                          <ThumbsDown className="h-4 w-4 text-red-500" />
                        )}
                        <span className={`text-xs capitalize ${conv.satisfaction === 'positive' ? 'text-green-600' : 'text-red-600'}`}>
                          {conv.satisfaction}
                        </span>
                      </div>
                    ) : (
                      <span className="text-gray-400">—</span>
                    )}
                  </td>
                  <td className="py-4 px-6 text-right">
                    <ChevronRight className="h-5 w-5 text-gray-400 inline" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredConversations.length === 0 && (
          <div className="p-12 text-center">
            <MessageSquare className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600">No conversations found</p>
          </div>
        )}
      </div>

      {/* Conversation Detail Modal */}
      {selectedConversation && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col">
            {/* Header */}
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Conversation with {selectedConversation.visitor_id}
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  {formatDateTime(selectedConversation.created_at)}
                </p>
              </div>
              <button
                onClick={() => setSelectedConversation(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
              {selectedConversation.messages.map((msg, index) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-md px-4 py-3 rounded-2xl ${
                      msg.role === 'user'
                        ? 'bg-red-600 text-white rounded-tr-sm'
                        : 'bg-white border border-gray-200 text-gray-900 rounded-tl-sm'
                    }`}
                  >
                    <p className="text-sm">{msg.content}</p>
                    {msg.role === 'assistant' && msg.sources && msg.sources.length > 0 && (
                      <div className="mt-2 pt-2 border-t border-gray-100">
                        <p className="text-xs text-gray-500 flex items-center flex-wrap gap-1">
                          <MessageSquare className="h-3 w-3" />
                          Sources: {msg.sources.join(', ')}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-gray-200 bg-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div>
                    <p className="text-sm font-medium text-gray-900">Satisfaction</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <button className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                        <ThumbsUp className="h-5 w-5" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <ThumbsDown className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                  {selectedConversation.status === 'escalated' && (
                    <div className="flex items-center space-x-2 px-3 py-1.5 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <AlertCircle className="h-4 w-4 text-yellow-600" />
                      <span className="text-sm text-yellow-800">Escalated to human</span>
                    </div>
                  )}
                </div>
                <button
                  onClick={() => setSelectedConversation(null)}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
