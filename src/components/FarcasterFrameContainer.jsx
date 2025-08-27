import React from 'react';
import { ExternalLink, Share2 } from 'lucide-react';

export function FarcasterFrameContainer({ children, frameTitle, frameUrl }) {
  return (
    <div className="card border border-accent/30 bg-surface">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-700">
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
            <span className="text-white text-xs font-bold">F</span>
          </div>
          <span className="text-sm font-medium text-gray-300">Farcaster Frame</span>
        </div>
        
        <div className="flex items-center space-x-2">
          {frameUrl && (
            <button className="text-gray-400 hover:text-white transition-colors">
              <ExternalLink className="w-4 h-4" />
            </button>
          )}
          <button className="text-gray-400 hover:text-white transition-colors">
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {frameTitle && (
        <h3 className="text-lg font-semibold text-white mb-3">{frameTitle}</h3>
      )}

      <div className="space-y-4">
        {children}
      </div>

      <div className="mt-4 pt-3 border-t border-gray-700">
        <p className="text-xs text-gray-500">
          Actions performed in this frame will be posted to your Farcaster feed
        </p>
      </div>
    </div>
  );
}