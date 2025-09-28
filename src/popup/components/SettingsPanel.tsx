import React from 'react';
import { EmailSettings } from '../App';

interface SettingsPanelProps {
  settings: EmailSettings;
  onSettingsChange: (settings: EmailSettings) => void;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({ settings, onSettingsChange }) => {
  const handleToneChange = (tone: EmailSettings['tone']) => {
    onSettingsChange({ ...settings, tone });
  };

  const handleStyleChange = (style: EmailSettings['style']) => {
    onSettingsChange({ ...settings, style });
  };

  const handleLengthChange = (length: EmailSettings['length']) => {
    onSettingsChange({ ...settings, length });
  };

  const handleToggleProofreader = () => {
    onSettingsChange({ ...settings, enableProofreader: !settings.enableProofreader });
  };

  const handleToggleRewriter = () => {
    onSettingsChange({ ...settings, enableRewriter: !settings.enableRewriter });
  };

  return (
    <div className="p-4 space-y-6">
      {/* Tone Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Email Tone
        </label>
        <div className="grid grid-cols-2 gap-2">
          {[
            { value: 'formal', label: 'Formal', description: 'Professional and respectful' },
            { value: 'casual', label: 'Casual', description: 'Relaxed and informal' },
            { value: 'persuasive', label: 'Persuasive', description: 'Convincing and compelling' },
            { value: 'friendly', label: 'Friendly', description: 'Warm and approachable' },
          ].map((option) => (
            <button
              key={option.value}
              onClick={() => handleToneChange(option.value as EmailSettings['tone'])}
              className={`p-3 text-left rounded-lg border transition-colors ${
                settings.tone === option.value
                  ? 'border-primary-500 bg-primary-50 text-primary-700'
                  : 'border-gray-200 hover:border-gray-300 text-gray-700'
              }`}
            >
              <div className="font-medium text-sm">{option.label}</div>
              <div className="text-xs text-gray-500 mt-1">{option.description}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Style Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Writing Style
        </label>
        <div className="space-y-2">
          {[
            { value: 'concise', label: 'Concise', description: 'Brief and to the point' },
            { value: 'detailed', label: 'Detailed', description: 'Comprehensive and thorough' },
            { value: 'conversational', label: 'Conversational', description: 'Natural and flowing' },
          ].map((option) => (
            <button
              key={option.value}
              onClick={() => handleStyleChange(option.value as EmailSettings['style'])}
              className={`w-full p-3 text-left rounded-lg border transition-colors ${
                settings.style === option.value
                  ? 'border-primary-500 bg-primary-50 text-primary-700'
                  : 'border-gray-200 hover:border-gray-300 text-gray-700'
              }`}
            >
              <div className="font-medium text-sm">{option.label}</div>
              <div className="text-xs text-gray-500 mt-1">{option.description}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Length Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Response Length
        </label>
        <div className="space-y-2">
          {[
            { value: 'short', label: 'Short', description: '1-2 sentences' },
            { value: 'medium', label: 'Medium', description: '2-3 paragraphs' },
            { value: 'long', label: 'Long', description: '3+ paragraphs' },
          ].map((option) => (
            <button
              key={option.value}
              onClick={() => handleLengthChange(option.value as EmailSettings['length'])}
              className={`w-full p-3 text-left rounded-lg border transition-colors ${
                settings.length === option.value
                  ? 'border-primary-500 bg-primary-50 text-primary-700'
                  : 'border-gray-200 hover:border-gray-300 text-gray-700'
              }`}
            >
              <div className="font-medium text-sm">{option.label}</div>
              <div className="text-xs text-gray-500 mt-1">{option.description}</div>
            </button>
          ))}
        </div>
      </div>

      {/* AI Features */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          AI Features
        </label>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <div className="font-medium text-sm text-gray-900">Proofreader</div>
              <div className="text-xs text-gray-500">Fix grammar and spelling</div>
            </div>
            <button
              onClick={handleToggleProofreader}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                settings.enableProofreader ? 'bg-primary-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  settings.enableProofreader ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <div className="font-medium text-sm text-gray-900">Rewriter</div>
              <div className="text-xs text-gray-500">Generate alternative drafts</div>
            </div>
            <button
              onClick={handleToggleRewriter}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                settings.enableRewriter ? 'bg-primary-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  settings.enableRewriter ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;
