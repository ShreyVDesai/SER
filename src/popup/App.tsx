import { useState, useEffect } from 'react';
import { Settings, Mail, Shield, Zap } from 'lucide-react';
import SettingsPanel from './components/SettingsPanel';
import StatusPanel from './components/StatusPanel';

export interface EmailSettings {
  tone: 'formal' | 'casual' | 'persuasive' | 'friendly';
  style: 'concise' | 'detailed' | 'conversational';
  length: 'short' | 'medium' | 'long';
  enableProofreader: boolean;
  enableRewriter: boolean;
}

const defaultSettings: EmailSettings = {
  tone: 'friendly',
  style: 'conversational',
  length: 'medium',
  enableProofreader: true,
  enableRewriter: true,
};

function App() {
  const [settings, setSettings] = useState<EmailSettings>(defaultSettings);
  const [activeTab, setActiveTab] = useState<'settings' | 'status'>('settings');
  const [isGmailActive, setIsGmailActive] = useState(false);

  useEffect(() => {
    // Load settings from storage
    chrome.storage.local.get(['emailSettings'], (result) => {
      if (result.emailSettings) {
        setSettings(result.emailSettings);
      }
    });

    // Check if Gmail is active
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]?.url?.includes('mail.google.com')) {
        setIsGmailActive(true);
      }
    });
  }, []);

  const handleSettingsChange = (newSettings: EmailSettings) => {
    setSettings(newSettings);
    chrome.storage.local.set({ emailSettings: newSettings });
  };

  const handleGenerateReply = async () => {
    if (!isGmailActive) {
      alert('Please open Gmail to use this feature');
      return;
    }

    try {
      const [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true,
      });
      if (tab && tab.id) {
        await chrome.tabs.sendMessage(tab.id, {
          action: 'generateReply',
          settings,
        });
      } else {
        alert(
          'Could not find active Gmail tab. Please make sure Gmail is open.'
        );
      }
    } catch (error) {
      console.error('Error generating reply:', error);
      alert('Error generating reply. Please try again.');
    }
  };

  return (
    <div className="h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Mail className="h-5 w-5 text-primary-600" />
            <h1 className="text-lg font-semibold text-gray-900">
              AI Email Assistant
            </h1>
          </div>
          <div className="flex items-center space-x-1">
            <Shield className="h-4 w-4 text-green-500" />
            <span className="text-xs text-gray-500">Privacy-First</span>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white border-b border-gray-200">
        <nav className="flex space-x-8 px-4">
          <button
            onClick={() => setActiveTab('settings')}
            className={`py-3 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'settings'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <Settings className="h-4 w-4 inline mr-1" />
            Settings
          </button>
          <button
            onClick={() => setActiveTab('status')}
            className={`py-3 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'status'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <Zap className="h-4 w-4 inline mr-1" />
            Status
          </button>
        </nav>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'settings' ? (
          <SettingsPanel
            settings={settings}
            onSettingsChange={handleSettingsChange}
          />
        ) : (
          <StatusPanel
            isGmailActive={isGmailActive}
            onGenerateReply={handleGenerateReply}
          />
        )}
      </div>

      {/* Footer */}
      <div className="bg-white border-t border-gray-200 px-4 py-3">
        <div className="text-xs text-gray-500 text-center">
          Powered by Gemini Nano & Chrome AI APIs
        </div>
      </div>
    </div>
  );
}

export default App;
