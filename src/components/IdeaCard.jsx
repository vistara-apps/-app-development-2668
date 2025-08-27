import React, { useState } from 'react';
import { Zap, Clock, CheckCircle, TrendingUp } from 'lucide-react';
import { StakeInput } from './StakeInput';
import { usePaymentContext } from '../hooks/usePaymentContext';

export function IdeaCard({ idea, variant = 'default' }) {
  const [showStakeInput, setShowStakeInput] = useState(false);
  const [paid, setPaid] = useState(false);
  const { createSession } = usePaymentContext();

  const getStatusIcon = () => {
    switch (idea.status) {
      case 'generating':
        return <Zap className="w-4 h-4 text-accent animate-pulse" />;
      case 'generated':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      default:
        return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusText = () => {
    switch (idea.status) {
      case 'generating':
        return 'AI Agent Building...';
      case 'generated':
        return 'Prototype Ready';
      default:
        return 'Awaiting Threshold';
    }
  };

  const getStatusBadgeClass = () => {
    switch (idea.status) {
      case 'generating':
        return 'bg-accent/20 text-accent border-accent/30';
      case 'generated':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const totalStaked = idea.stakes?.reduce((sum, stake) => sum + stake.amount, 0) || 0;
  const progressPercentage = Math.min((idea.confidenceScore / 100) * 100, 100);

  const handleStake = async (amount) => {
    try {
      await createSession(`$${amount}`);
      setPaid(true);
      setShowStakeInput(false);
      // In a real app, this would update the idea's stake
    } catch (error) {
      console.error('Staking failed:', error);
    }
  };

  if (!paid && showStakeInput) {
    return (
      <div className="card">
        <StakeInput
          onStake={handleStake}
          onCancel={() => setShowStakeInput(false)}
          ideaDescription={idea.description}
        />
      </div>
    );
  }

  return (
    <div className={`card ${variant === 'generating' ? 'border border-accent/30' : ''}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-2">
          {getStatusIcon()}
          <span className={`text-xs px-2 py-1 rounded-full border ${getStatusBadgeClass()}`}>
            {getStatusText()}
          </span>
        </div>
        <div className="flex items-center space-x-1 text-sm text-gray-400">
          <TrendingUp className="w-4 h-4" />
          <span>{idea.confidenceScore}%</span>
        </div>
      </div>

      <p className="text-body text-gray-200 mb-4">
        {idea.description}
      </p>

      <div className="mb-4">
        <div className="flex justify-between text-sm text-gray-400 mb-2">
          <span>Community Confidence</span>
          <span>{totalStaked} $DEGEN staked</span>
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      <div className="flex space-x-2">
        {idea.status === 'generated' && idea.prototypeUrl ? (
          <a 
            href={idea.prototypeUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn btn-accent flex-1"
          >
            View Prototype
          </a>
        ) : (
          <button 
            onClick={() => setShowStakeInput(true)}
            className="btn btn-primary flex-1"
          >
            Stake $DEGEN
          </button>
        )}
        
        <button className="btn bg-gray-700 text-white px-3">
          Share
        </button>
      </div>

      {paid && (
        <div className="mt-3 p-2 bg-green-500/20 border border-green-500/30 rounded-md">
          <p className="text-green-400 text-sm">✓ Stake confirmed! Thank you for supporting this idea.</p>
        </div>
      )}
    </div>
  );
}