'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { mockWidgetConfig } from '@/lib/mock-data';
import { Copy, Check, Smartphone, Monitor, Palette, MessageSquare } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function WidgetPage() {
  const { chatbot } = useAuth();
  const [config, setConfig] = useState({
    title: mockWidgetConfig.title,
    welcomeMessage: mockWidgetConfig.welcome_message,
    primaryColor: mockWidgetConfig.primary_color,
    launcherIcon: mockWidgetConfig.launcher_icon,
    position: mockWidgetConfig.position,
    theme: mockWidgetConfig.theme,
    showBranding: mockWidgetConfig.show_branding,
  });
  const [copied, setCopied] = useState(false);
  const [previewDevice, setPreviewDevice] = useState<'mobile' | 'desktop'>('desktop');
  const [showWidget, setShowWidget] = useState(true);

  const embedCode = `<script src="https://cdn.knowledgebot.app/widget.js" data-bot-id="${chatbot?.id || 'demo_bot_123'}"></script>`;

  const handleCopy = () => {
    navigator.clipboard.writeText(embedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSave = () => {
    // In production, this would save to the backend
    alert('Widget settings saved!');
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Widget</h1>
          <p className="text-gray-600 mt-1">
            Customize your chatbot widget and get the embed code.
          </p>
        </div>
        <button
          onClick={handleSave}
          className="inline-flex items-center px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors"
        >
          Save changes
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Configuration Panel */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">
          <div className="flex items-center space-x-3 mb-4">
            <Palette className="h-6 w-6 text-red-600" />
            <h2 className="text-lg font-semibold text-gray-900">Appearance</h2>
          </div>

          {/* Widget Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Widget title
            </label>
            <input
              type="text"
              value={config.title}
              onChange={(e) => setConfig({ ...config, title: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
            />
          </div>

          {/* Welcome Message */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Welcome message
            </label>
            <input
              type="text"
              value={config.welcomeMessage}
              onChange={(e) => setConfig({ ...config, welcomeMessage: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
            />
          </div>

          {/* Primary Color */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Primary color
            </label>
            <div className="flex items-center space-x-3">
              <input
                type="color"
                value={config.primaryColor}
                onChange={(e) => setConfig({ ...config, primaryColor: e.target.value })}
                className="w-12 h-10 border border-gray-300 rounded-lg cursor-pointer"
              />
              <input
                type="text"
                value={config.primaryColor}
                onChange={(e) => setConfig({ ...config, primaryColor: e.target.value })}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 font-mono text-sm"
              />
            </div>
          </div>

          {/* Launcher Icon */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Launcher icon
            </label>
            <div className="grid grid-cols-3 gap-3">
              {(['chat', 'support', 'help'] as const).map((icon) => (
                <button
                  key={icon}
                  onClick={() => setConfig({ ...config, launcherIcon: icon })}
                  className={cn(
                    'p-3 border-2 rounded-lg flex items-center justify-center transition-colors',
                    config.launcherIcon === icon
                      ? 'border-red-600 bg-red-50'
                      : 'border-gray-200 hover:border-gray-300'
                  )}
                >
                  <MessageSquare className={cn('h-6 w-6', config.launcherIcon === icon ? 'text-red-600' : 'text-gray-400')} />
                </button>
              ))}
            </div>
          </div>

          {/* Position */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Widget position
            </label>
            <div className="grid grid-cols-2 gap-3">
              {(['bottom-left', 'bottom-right'] as const).map((pos) => (
                <button
                  key={pos}
                  onClick={() => setConfig({ ...config, position: pos })}
                  className={cn(
                    'p-3 border-2 rounded-lg text-sm font-medium transition-colors',
                    config.position === pos
                      ? 'border-red-600 bg-red-50 text-red-600'
                      : 'border-gray-200 text-gray-600 hover:border-gray-300'
                  )}
                >
                  {pos.replace('-', ' ')}
                </button>
              ))}
            </div>
          </div>

          {/* Theme */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Theme
            </label>
            <div className="grid grid-cols-2 gap-3">
              {(['light', 'dark'] as const).map((theme) => (
                <button
                  key={theme}
                  onClick={() => setConfig({ ...config, theme })}
                  className={cn(
                    'p-3 border-2 rounded-lg text-sm font-medium transition-colors',
                    config.theme === theme
                      ? 'border-red-600 bg-red-50 text-red-600'
                      : 'border-gray-200 text-gray-600 hover:border-gray-300'
                  )}
                >
                  {theme.charAt(0).toUpperCase() + theme.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Show Branding */}
          <div className="flex items-center justify-between py-3 border-t border-gray-200">
            <div>
              <p className="text-sm font-medium text-gray-900">Show KnowledgeBot branding</p>
              <p className="text-xs text-gray-500">Display "Powered by KnowledgeBot" in widget</p>
            </div>
            <button
              onClick={() => setConfig({ ...config, showBranding: !config.showBranding })}
              className={cn(
                'relative w-14 h-7 rounded-full transition-colors',
                config.showBranding ? 'bg-red-600' : 'bg-gray-300'
              )}
            >
              <div
                className={cn(
                  'absolute top-1 w-5 h-5 bg-white rounded-full transition-transform',
                  config.showBranding ? 'left-8' : 'left-1'
                )}
              />
            </button>
          </div>
        </div>

        {/* Preview Panel */}
        <div className="space-y-6">
          {/* Device Toggle */}
          <div className="bg-white rounded-xl border border-gray-200 p-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Monitor className="h-5 w-5 text-gray-400" />
              <span className="text-sm font-medium text-gray-700">Preview</span>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => setPreviewDevice('desktop')}
                className={cn(
                  'p-2 rounded-lg transition-colors',
                  previewDevice === 'desktop' ? 'bg-red-50 text-red-600' : 'text-gray-400 hover:text-gray-600'
                )}
              >
                <Monitor className="h-5 w-5" />
              </button>
              <button
                onClick={() => setPreviewDevice('mobile')}
                className={cn(
                  'p-2 rounded-lg transition-colors',
                  previewDevice === 'mobile' ? 'bg-red-50 text-red-600' : 'text-gray-400 hover:text-gray-600'
                )}
              >
                <Smartphone className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Website Preview */}
          <div
            className={cn(
              'bg-white rounded-xl border border-gray-200 overflow-hidden mx-auto transition-all',
              previewDevice === 'mobile' ? 'max-w-sm' : 'max-w-2xl'
            )}
          >
            {/* Fake browser header */}
            <div className="bg-gray-100 px-4 py-3 border-b border-gray-200 flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <div className="flex-1 ml-4">
                <div className="bg-white rounded px-3 py-1 text-xs text-gray-500">
                  https://yourcompany.com
                </div>
              </div>
            </div>

            {/* Fake website content */}
            <div className="p-8 bg-gray-50 min-h-[400px]">
              <div className="max-w-md mx-auto space-y-4">
                <div className="h-8 bg-gray-200 rounded w-3/4" />
                <div className="h-4 bg-gray-200 rounded w-full" />
                <div className="h-4 bg-gray-200 rounded w-5/6" />
                <div className="h-4 bg-gray-200 rounded w-4/5" />
                <div className="h-32 bg-gray-200 rounded w-full mt-6" />
              </div>

              {/* Widget Preview */}
              {showWidget && (
                <div
                  className={cn(
                    'fixed bottom-4 w-80 bg-white rounded-lg shadow-2xl border border-gray-200 overflow-hidden transition-all',
                    config.position === 'bottom-left' ? 'left-4' : 'right-4',
                    config.theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'
                  )}
                  style={{ maxWidth: previewDevice === 'mobile' ? 'calc(100% - 2rem)' : '320px' }}
                >
                  {/* Widget Header */}
                  <div
                    className="px-4 py-3 flex items-center justify-between"
                    style={{ backgroundColor: config.primaryColor }}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                        <MessageSquare className="h-4 w-4 text-white" />
                      </div>
                      <span className="font-semibold text-white text-sm">{config.title}</span>
                    </div>
                    <button
                      onClick={() => setShowWidget(false)}
                      className="text-white/80 hover:text-white"
                    >
                      ×
                    </button>
                  </div>

                  {/* Widget Body */}
                  <div className={cn('p-4', config.theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50')}>
                    <div className="flex justify-start mb-4">
                      <div
                        className={cn(
                          'px-4 py-2 rounded-2xl rounded-tl-sm max-w-xs text-sm',
                          config.theme === 'dark'
                            ? 'bg-gray-700 text-white'
                            : 'bg-white border border-gray-200 text-gray-900'
                        )}
                      >
                        {config.welcomeMessage}
                      </div>
                    </div>
                    <div className={cn('border-t pt-3 text-xs', config.theme === 'dark' ? 'border-gray-700 text-gray-400' : 'border-gray-200 text-gray-500')}>
                      <input
                        type="text"
                        placeholder="Type your message..."
                        className={cn(
                          'w-full px-3 py-2 rounded-lg border focus:outline-none text-sm',
                          config.theme === 'dark'
                            ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                            : 'bg-white border-gray-300 placeholder-gray-400'
                        )}
                      />
                    </div>
                  </div>

                  {/* Branding */}
                  {config.showBranding && (
                    <div className={cn('px-4 py-2 text-xs text-center border-t', config.theme === 'dark' ? 'border-gray-700 text-gray-500' : 'border-gray-200 text-gray-400')}>
                      Powered by KnowledgeBot
                    </div>
                  )}
                </div>
              )}

              {/* Widget Launcher */}
              {!showWidget && (
                <button
                  onClick={() => setShowWidget(true)}
                  className={cn(
                    'fixed bottom-4 w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-transform hover:scale-110',
                    config.position === 'bottom-left' ? 'left-4' : 'right-4'
                  )}
                  style={{ backgroundColor: config.primaryColor }}
                >
                  <MessageSquare className="h-6 w-6 text-white" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Embed Code Section */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Embed code</h2>
        <p className="text-sm text-gray-600 mb-4">
          Copy this code and paste it before the closing {'</body>'} tag of your website.
        </p>

        <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto mb-4">
          <code className="text-sm text-green-400 font-mono whitespace-pre">
            {embedCode}
          </code>
        </div>

        <button
          onClick={handleCopy}
          className={cn(
            'inline-flex items-center px-4 py-2 rounded-lg font-medium transition-colors',
            copied
              ? 'bg-green-100 text-green-700'
              : 'bg-red-600 text-white hover:bg-red-700'
          )}
        >
          {copied ? (
            <>
              <Check className="h-5 w-5 mr-2" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="h-5 w-5 mr-2" />
              Copy code
            </>
          )}
        </button>

        {/* Installation Instructions */}
        <div className="mt-6 grid md:grid-cols-3 gap-4">
          <div className="border border-gray-200 rounded-lg p-4">
            <h3 className="font-medium text-gray-900 mb-2">HTML / Custom</h3>
            <p className="text-sm text-gray-600">
              Paste the code before the closing {'</body>'} tag on any HTML page.
            </p>
          </div>
          <div className="border border-gray-200 rounded-lg p-4">
            <h3 className="font-medium text-gray-900 mb-2">WordPress</h3>
            <p className="text-sm text-gray-600">
              Use a plugin like "Insert Headers and Footers" or add to your theme's footer.php.
            </p>
          </div>
          <div className="border border-gray-200 rounded-lg p-4">
            <h3 className="font-medium text-gray-900 mb-2">Webflow</h3>
            <p className="text-sm text-gray-600">
              Go to Site Settings → Custom Code → Footer Code and paste the snippet.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
