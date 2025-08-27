import React, { useState } from 'react';
import { Plus, DollarSign, Clock, User } from 'lucide-react';

export function BountyBoard({ bounties, onCreateBounty }) {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newBounty, setNewBounty] = useState({
    taskDescription: '',
    rewardAmount: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newBounty.taskDescription && newBounty.rewardAmount) {
      onCreateBounty(newBounty);
      setNewBounty({ taskDescription: '', rewardAmount: '' });
      setShowCreateForm(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'text-green-400 bg-green-500/20 border-green-500/30';
      case 'in-progress':
        return 'text-accent bg-accent/20 border-accent/30';
      default:
        return 'text-gray-400 bg-gray-500/20 border-gray-500/30';
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white">Active Bounties</h2>
        <button
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="btn btn-accent text-sm"
        >
          <Plus className="w-4 h-4 mr-1" />
          Create Bounty
        </button>
      </div>

      {showCreateForm && (
        <div className="card border border-accent/30">
          <h3 className="text-lg font-semibold text-white mb-4">Create New Bounty</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Task Description
              </label>
              <textarea
                value={newBounty.taskDescription}
                onChange={(e) => setNewBounty({ ...newBounty, taskDescription: e.target.value })}
                placeholder="Describe the development task..."
                className="w-full p-3 bg-gray-800 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:border-primary focus:outline-none"
                rows="3"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Reward Amount ($DEGEN)
              </label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="number"
                  value={newBounty.rewardAmount}
                  onChange={(e) => setNewBounty({ ...newBounty, rewardAmount: e.target.value })}
                  placeholder="Enter reward amount"
                  className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:border-primary focus:outline-none"
                  min="1"
                />
              </div>
            </div>

            <div className="flex space-x-2">
              <button type="submit" className="btn btn-primary flex-1">
                Create Bounty
              </button>
              <button
                type="button"
                onClick={() => setShowCreateForm(false)}
                className="btn bg-gray-700 text-white px-6"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="space-y-3">
        {bounties.map((bounty) => (
          <div key={bounty.bountyId} className="card">
            <div className="flex items-start justify-between mb-3">
              <span className={`text-xs px-2 py-1 rounded-full border ${getStatusColor(bounty.status)}`}>
                {bounty.status.replace('-', ' ').toUpperCase()}
              </span>
              <div className="flex items-center space-x-1 text-accent">
                <DollarSign className="w-4 h-4" />
                <span className="font-semibold">{bounty.rewardAmount}</span>
              </div>
            </div>

            <p className="text-gray-200 text-sm mb-3">
              {bounty.taskDescription}
            </p>

            <div className="flex items-center justify-between text-xs text-gray-400">
              <div className="flex items-center space-x-4">
                {bounty.assignedAgentId && (
                  <div className="flex items-center space-x-1">
                    <User className="w-3 h-3" />
                    <span>Agent {bounty.assignedAgentId}</span>
                  </div>
                )}
                {bounty.status === 'in-progress' && (
                  <div className="flex items-center space-x-1">
                    <Clock className="w-3 h-3" />
                    <span>In Progress</span>
                  </div>
                )}
              </div>
              
              {bounty.status === 'open' && (
                <button className="btn btn-primary text-xs py-1 px-3">
                  Claim Task
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}