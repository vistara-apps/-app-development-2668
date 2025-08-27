import React, { useState } from 'react';
import { IdeaCard } from '../components/IdeaCard';
import { AgentProgressTracker } from '../components/AgentProgressTracker';
import { BountyBoard } from '../components/BountyBoard';
import { FarcasterFrameContainer } from '../components/FarcasterFrameContainer';
import { mockIdeas, mockBounties, mockAgents } from '../data/mockData';
import { Plus, TrendingUp, Bot, Target } from 'lucide-react';

export function Dashboard() {
  const [ideas, setIdeas] = useState(mockIdeas);
  const [bounties, setBounties] = useState(mockBounties);
  const [showCreateIdea, setShowCreateIdea] = useState(false);
  const [newIdeaDescription, setNewIdeaDescription] = useState('');

  const handleCreateIdea = (e) => {
    e.preventDefault();
    if (!newIdeaDescription.trim()) return;

    const newIdea = {
      ideaId: Date.now().toString(),
      description: newIdeaDescription,
      createdByUserId: 'current-user',
      confidenceScore: 0,
      status: 'active',
      prototypeUrl: null,
      stakes: []
    };

    setIdeas([newIdea, ...ideas]);
    setNewIdeaDescription('');
    setShowCreateIdea(false);
  };

  const handleCreateBounty = (bountyData) => {
    const newBounty = {
      bountyId: Date.now().toString(),
      ideaId: ideas[0]?.ideaId || '1',
      taskDescription: bountyData.taskDescription,
      rewardAmount: parseInt(bountyData.rewardAmount),
      assignedAgentId: null,
      status: 'open',
      completionTimestamp: null
    };

    setBounties([newBounty, ...bounties]);
  };

  const stats = {
    totalStaked: ideas.reduce((sum, idea) => 
      sum + (idea.stakes?.reduce((stakeSum, stake) => stakeSum + stake.amount, 0) || 0), 0
    ),
    activeIdeas: ideas.filter(idea => idea.status === 'active').length,
    prototypesGenerated: ideas.filter(idea => idea.status === 'generated').length,
    activeBounties: bounties.filter(bounty => bounty.status === 'open').length
  };

  return (
    <div className="min-h-screen bg-bg">
      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="card text-center">
            <div className="flex items-center justify-center mb-2">
              <TrendingUp className="w-5 h-5 text-accent" />
            </div>
            <div className="text-2xl font-bold text-white">{stats.totalStaked}</div>
            <div className="text-xs text-gray-400">$DEGEN Staked</div>
          </div>
          
          <div className="card text-center">
            <div className="flex items-center justify-center mb-2">
              <Bot className="w-5 h-5 text-primary" />
            </div>
            <div className="text-2xl font-bold text-white">{stats.prototypesGenerated}</div>
            <div className="text-xs text-gray-400">Prototypes Built</div>
          </div>
          
          <div className="card text-center">
            <div className="flex items-center justify-center mb-2">
              <Target className="w-5 h-5 text-green-400" />
            </div>
            <div className="text-2xl font-bold text-white">{stats.activeIdeas}</div>
            <div className="text-xs text-gray-400">Active Ideas</div>
          </div>
          
          <div className="card text-center">
            <div className="flex items-center justify-center mb-2">
              <Plus className="w-5 h-5 text-yellow-400" />
            </div>
            <div className="text-2xl font-bold text-white">{stats.activeBounties}</div>
            <div className="text-xs text-gray-400">Open Bounties</div>
          </div>
        </div>

        {/* Create New Idea */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-white">Submit New Idea</h2>
            {!showCreateIdea && (
              <button
                onClick={() => setShowCreateIdea(true)}
                className="btn btn-accent"
              >
                <Plus className="w-4 h-4 mr-1" />
                New Idea
              </button>
            )}
          </div>

          {showCreateIdea && (
            <form onSubmit={handleCreateIdea} className="space-y-4">
              <textarea
                value={newIdeaDescription}
                onChange={(e) => setNewIdeaDescription(e.target.value)}
                placeholder="Describe your product idea in detail..."
                className="w-full p-3 bg-gray-800 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:border-primary focus:outline-none"
                rows="3"
              />
              <div className="flex space-x-2">
                <button type="submit" className="btn btn-primary flex-1">
                  Submit Idea
                </button>
                <button
                  type="button"
                  onClick={() => setShowCreateIdea(false)}
                  className="btn bg-gray-700 text-white px-6"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Farcaster Frame Example */}
        <FarcasterFrameContainer 
          frameTitle="Community Ideas - Vote with $DEGEN"
          frameUrl="https://buildquest.app/frame/ideas"
        >
          <div className="space-y-4">
            {ideas.slice(0, 2).map((idea) => (
              <IdeaCard 
                key={idea.ideaId} 
                idea={idea} 
                variant={idea.status}
              />
            ))}
          </div>
        </FarcasterFrameContainer>

        {/* Ideas Grid */}
        <div>
          <h2 className="text-xl font-bold text-white mb-4">All Ideas</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {ideas.map((idea) => (
              <IdeaCard 
                key={idea.ideaId} 
                idea={idea} 
                variant={idea.status}
              />
            ))}
          </div>
        </div>

        {/* Agent Progress */}
        <div>
          <h2 className="text-xl font-bold text-white mb-4">AI Agents at Work</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {mockAgents.map((agent, index) => {
              const agentBounty = bounties.find(b => b.assignedAgentId === agent.agentId);
              const variant = index === 1 ? 'stuck' : 'building';
              return (
                <AgentProgressTracker
                  key={agent.agentId}
                  agent={agent}
                  bounty={agentBounty}
                  variant={variant}
                />
              );
            })}
          </div>
        </div>

        {/* Bounty Board */}
        <BountyBoard
          bounties={bounties}
          onCreateBounty={handleCreateBounty}
        />
      </div>
    </div>
  );
}