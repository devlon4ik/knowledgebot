'use client';

import { useState, useRef } from 'react';
import { useAuth } from '@/lib/auth-context';
import { mockKnowledgeSources } from '@/lib/mock-data';
import { Upload, FileText, Link as LinkIcon, Trash2, MoreVertical, File, CheckCircle, Clock, XCircle, Plus } from 'lucide-react';
import { formatFileSize, formatDate } from '@/lib/utils';
import { cn } from '@/lib/utils';

type KnowledgeType = 'upload' | 'url' | 'text';

export default function KnowledgeBasePage() {
  const { chatbot } = useAuth();
  const [knowledgeType, setKnowledgeType] = useState<KnowledgeType>('upload');
  const [isUploading, setIsUploading] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'ready':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'processing':
        return <Clock className="h-4 w-4 text-yellow-500 animate-pulse" />;
      case 'failed':
        return <XCircle className="h-4 w-4 text-red-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-400" />;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'pdf':
        return <span className="text-xs font-bold text-red-600">PDF</span>;
      case 'docx':
        return <span className="text-xs font-bold text-blue-600">DOC</span>;
      case 'txt':
        return <span className="text-xs font-bold text-gray-600">TXT</span>;
      case 'url':
        return <LinkIcon className="h-4 w-4 text-purple-600" />;
      case 'text':
        return <FileText className="h-4 w-4 text-gray-600" />;
    }
  };

  const handleFileUpload = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setIsUploading(true);
    // Simulate upload
    setTimeout(() => {
      setIsUploading(false);
    }, 2000);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    handleFileUpload(e.dataTransfer.files);
  };

  if (!chatbot) {
    return (
      <div className="max-w-2xl mx-auto text-center py-12">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">No chatbot yet</h1>
        <p className="text-gray-600 mb-6">
          Create your first chatbot to start managing knowledge sources.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Knowledge Base</h1>
          <p className="text-gray-600 mt-1">
            Manage the documents and content your chatbot learns from.
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors"
        >
          <Plus className="h-5 w-5 mr-2" />
          Add source
        </button>
      </div>

      {/* Add Source Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">Add knowledge source</h2>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <XCircle className="h-6 w-6" />
              </button>
            </div>

            <div className="p-6">
              {/* Type Selector */}
              <div className="flex space-x-4 mb-6">
                <button
                  onClick={() => setKnowledgeType('upload')}
                  className={cn(
                    'flex-1 py-3 px-4 rounded-lg border-2 flex items-center justify-center transition-colors',
                    knowledgeType === 'upload'
                      ? 'border-red-600 bg-red-50 text-red-600'
                      : 'border-gray-200 text-gray-600 hover:border-gray-300'
                  )}
                >
                  <File className="h-5 w-5 mr-2" />
                  Upload File
                </button>
                <button
                  onClick={() => setKnowledgeType('url')}
                  className={cn(
                    'flex-1 py-3 px-4 rounded-lg border-2 flex items-center justify-center transition-colors',
                    knowledgeType === 'url'
                      ? 'border-red-600 bg-red-50 text-red-600'
                      : 'border-gray-200 text-gray-600 hover:border-gray-300'
                  )}
                >
                  <LinkIcon className="h-5 w-5 mr-2" />
                  Add URL
                </button>
                <button
                  onClick={() => setKnowledgeType('text')}
                  className={cn(
                    'flex-1 py-3 px-4 rounded-lg border-2 flex items-center justify-center transition-colors',
                    knowledgeType === 'text'
                      ? 'border-red-600 bg-red-50 text-red-600'
                      : 'border-gray-200 text-gray-600 hover:border-gray-300'
                  )}
                >
                  <FileText className="h-5 w-5 mr-2" />
                  Paste Text
                </button>
              </div>

              {/* Upload Area */}
              {knowledgeType === 'upload' && (
                <div
                  onDrop={handleDrop}
                  onDragOver={(e) => e.preventDefault()}
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-red-400 transition-colors cursor-pointer"
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept=".pdf,.docx,.txt"
                    onChange={(e) => handleFileUpload(e.target.files)}
                    className="hidden"
                  />
                  <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-900 font-medium mb-2">
                    Drop files here or click to upload
                  </p>
                  <p className="text-gray-500 text-sm mb-4">
                    PDF, DOCX, or TXT (max 10MB each)
                  </p>
                  {isUploading && (
                    <div className="mt-4">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-red-600 h-2 rounded-full animate-pulse" style={{ width: '60%' }} />
                      </div>
                      <p className="text-sm text-gray-500 mt-2">Uploading...</p>
                    </div>
                  )}
                </div>
              )}

              {/* URL Input */}
              {knowledgeType === 'url' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Website URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://yourcompany.com/docs"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  />
                  <p className="mt-2 text-sm text-gray-500">
                    We'll extract content from the page automatically.
                  </p>
                </div>
              )}

              {/* Text Input */}
              {knowledgeType === 'text' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Paste your content
                  </label>
                  <textarea
                    rows={8}
                    placeholder="Paste your FAQ, documentation, or any text content here..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  />
                </div>
              )}
            </div>

            <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
              <button
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
                Add source
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {mockKnowledgeSources.length === 0 && (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <Upload className="h-16 w-16 text-gray-300 mx-auto mb-6" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Your chatbot doesn't know anything yet
          </h3>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            Upload your first document to start building your chatbot's knowledge base.
          </p>
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center px-6 py-3 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors"
          >
            <Upload className="h-5 w-5 mr-2" />
            Upload your first document
          </button>
        </div>
      )}

      {/* Knowledge Sources Table */}
      {mockKnowledgeSources.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left py-4 px-6 text-xs font-medium text-gray-500 uppercase">
                    Name
                  </th>
                  <th className="text-left py-4 px-6 text-xs font-medium text-gray-500 uppercase">
                    Type
                  </th>
                  <th className="text-left py-4 px-6 text-xs font-medium text-gray-500 uppercase">
                    Size
                  </th>
                  <th className="text-left py-4 px-6 text-xs font-medium text-gray-500 uppercase">
                    Sections
                  </th>
                  <th className="text-left py-4 px-6 text-xs font-medium text-gray-500 uppercase">
                    Uploaded
                  </th>
                  <th className="text-left py-4 px-6 text-xs font-medium text-gray-500 uppercase">
                    Status
                  </th>
                  <th className="text-right py-4 px-6 text-xs font-medium text-gray-500 uppercase">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {mockKnowledgeSources.map((source) => (
                  <tr key={source.id} className="hover:bg-gray-50">
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                          {getTypeIcon(source.type)}
                        </div>
                        <span className="font-medium text-gray-900">{source.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="text-sm text-gray-600 capitalize">{source.type}</span>
                    </td>
                    <td className="py-4 px-6">
                      <span className="text-sm text-gray-600">
                        {formatFileSize(source.size || 0)}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <span className="text-sm text-gray-600">{source.sections_count}</span>
                    </td>
                    <td className="py-4 px-6">
                      <span className="text-sm text-gray-600">
                        {formatDate(source.created_at)}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(source.status)}
                        <span className="text-sm text-gray-600 capitalize">{source.status}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                        <MoreVertical className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Info Box */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-start space-x-3">
        <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
          <span className="text-blue-600 text-sm">i</span>
        </div>
        <div>
          <p className="text-sm text-blue-900">
            <span className="font-medium">Supported formats:</span> PDF, DOCX, TXT files up to 10MB each. 
            The chatbot will automatically extract and index content from your documents.
          </p>
        </div>
      </div>
    </div>
  );
}
