import React from 'react';
import { Bot, Zap, Clock, CheckCircle, AlertCircle } from 'lucide-react';

export function AgentProgressTracker({ agent, bounty, variant = 'building' }) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'stuck':
        return {
          borderColor: 'border-red-500/30',
          iconColor: 'text-red-400',
          bgColor: 'bg-red-500/10'
        };
      default:
        return {
          borderColor: 'border-accent/30',
          iconColor: 'text-accent',
          bgColor: 'bg-accent/10'
        };
    }
  };

  const styles = getVariantStyles();

  const getStatusIcon = () => {
    if (variant === 'stuck') {
      return <AlertCircle className="w-4 h-4 text-red-400" />;
    }
    
    switch (bounty?.status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'in-progress':
        return <Zap className="w-4 h-4 text-accent animate-pulse" />;
      default:
        return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusText = () => {
    if (variant === 'stuck') {
      return 'Needs Human Input';
    }
    
    switch (bounty?.status) {
      case 'completed':
        return 'Task Completed';
      case 'in-progress':
        return 'Building...';
      default:
        return 'Awaiting Assignment';
    }
  };

  return (
    <div className={`card border ${styles.borderColor} ${styles.bgColor}`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          <Bot className={`w-5 h-5 ${styles.iconColor}`} />
          <span className="font-medium text-white">{agent?.type || 'AI Agent'}</span>
        </div>
        <div className="flex items-center space-x-1">
          {getStatusIcon()}
          <span className="text-xs text-gray-400">{getStatusText()}</span>
        </div>
      </div>

      {bounty && (
        <div className="mb-3">
          <p className="text-sm text-gray-300 mb-2">Current Task:</p>
          <p className="text-xs text-gray-400 bg-gray-800/50 p-2 rounded">
            {bounty.taskDescription}
          </p>
        </div>
      )}

      {agent && (
        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-gray-400">Success Rate:</span>
            <span className="text-white">
              {Math.round((agent.performanceHistory?.success_rate || 0) * 100)}%
            </span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-gray-400">Completed Tasks:</span>
            <span className="text-white">
              {agent.performanceHistory?.completed || 0}
            </span>
          </div>
        </div>
      )}

      {bounty && (
        <div className="mt-3 pt-3 border-t border-gray-700">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-accent">
              {bounty.rewardAmount} $DEGEN
            </span>
            {variant === 'stuck' && (
              <button className="btn btn-primary text-xs py-1 px-3">
                Provide Input
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}