import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';

export function Header() {
  return (
    <header className="border-b border-gray-800 bg-surface">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-accent rounded-md flex items-center justify-center">
            <span className="text-black font-bold text-sm">BQ</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">BuildQuest</h1>
            <p className="text-xs text-gray-400">Transforming ideas into code</p>
          </div>
        </div>
        <ConnectButton />
      </div>
    </header>
  );
}