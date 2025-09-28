import React from 'react';
import { CheckCircle, XCircle, Zap, Mail } from 'lucide-react';

interface StatusPanelProps {
  isGmailActive: boolean;
  onGenerateReply: () => void;
}

const StatusPanel: React.FC<StatusPanelProps> = ({ isGmailActive, onGenerateReply }) => {
  return (
    <div className="p-4 space-y-6">
      {/* Connection Status */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <h3 className="text-sm font-medium text-gray-900 mb-3">Connection Status</h3>
        <div className="flex items-center space-x-3">
          {isGmailActive ? (
            <>
              <CheckCircle className="h-5 w-5 text-green-500" />
              <div>
                <div className="text-sm font-medium text-gray-900">Gmail Connected</div>
                <div className="text-xs text-gray-500">Ready to generate replies</div>
              </div>
            </>
          ) : (
            <>
              <XCircle className="h-5 w-5 text-red-500" />
              <div>
                <div className="text-sm font-medium text-gray-900">Gmail Not Detected</div>
                <div className="text-xs text-gray-500">Open Gmail to use this extension</div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* AI Status */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <h3 className="text-sm font-medium text-gray-900 mb-3">AI Services</h3>
        <div className="space-y-3">
          <div className="flex items-center space-x-3">
            <Zap className="h-4 w-4 text-blue-500" />
            <div>
              <div className="text-sm font-medium text-gray-900">Gemini Nano</div>
              <div className="text-xs text-gray-500">Local AI processing</div>
            </div>
            <CheckCircle className="h-4 w-4 text-green-500 ml-auto" />
          </div>
          <div className="flex items-center space-x-3">
            <Mail className="h-4 w-4 text-purple-500" />
            <div>
              <div className="text-sm font-medium text-gray-900">Chrome AI APIs</div>
              <div className="text-xs text-gray-500">Prompt, Rewriter, Proofreader</div>
            </div>
            <CheckCircle className="h-4 w-4 text-green-500 ml-auto" />
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <h3 className="text-sm font-medium text-gray-900 mb-3">Quick Actions</h3>
        <button
          onClick={onGenerateReply}
          disabled={!isGmailActive}
          className={`w-full py-2 px-4 rounded-lg font-medium text-sm transition-colors ${
            isGmailActive
              ? 'bg-primary-600 text-white hover:bg-primary-700'
              : 'bg-gray-200 text-gray-500 cursor-not-allowed'
          }`}
        >
          Generate Reply
        </button>
      </div>

      {/* Privacy Notice */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
          <div>
            <div className="text-sm font-medium text-green-900">Privacy Protected</div>
            <div className="text-xs text-green-700 mt-1">
              All AI processing happens locally on your device. No data is sent to external servers.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatusPanel;
