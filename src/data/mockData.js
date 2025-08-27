export const mockIdeas = [
  {
    ideaId: '1',
    description: 'A decentralized social media platform where users earn tokens for quality content',
    createdByUserId: 'user1',
    confidenceScore: 75,
    status: 'generating',
    prototypeUrl: null,
    stakes: [
      { stakeId: '1', userId: 'user1', amount: 50, timestamp: '2024-01-15T10:00:00Z' },
      { stakeId: '2', userId: 'user2', amount: 25, timestamp: '2024-01-15T11:30:00Z' }
    ]
  },
  {
    ideaId: '2',
    description: 'AI-powered NFT marketplace that automatically prices art based on style analysis',
    createdByUserId: 'user2',
    confidenceScore: 60,
    status: 'active',
    prototypeUrl: null,
    stakes: [
      { stakeId: '3', userId: 'user3', amount: 40, timestamp: '2024-01-15T12:00:00Z' }
    ]
  },
  {
    ideaId: '3',
    description: 'Cross-chain DeFi yield optimizer with automated strategy switching',
    createdByUserId: 'user3',
    confidenceScore: 90,
    status: 'generated',
    prototypeUrl: 'https://github.com/buildquest/defi-optimizer',
    stakes: [
      { stakeId: '4', userId: 'user1', amount: 80, timestamp: '2024-01-14T15:30:00Z' },
      { stakeId: '5', userId: 'user4', amount: 60, timestamp: '2024-01-14T16:00:00Z' }
    ]
  }
];

export const mockBounties = [
  {
    bountyId: '1',
    ideaId: '1',
    taskDescription: 'Implement user authentication system with Web3 wallet integration',
    rewardAmount: 100,
    assignedAgentId: 'agent1',
    status: 'in-progress',
    completionTimestamp: null
  },
  {
    bountyId: '2',
    ideaId: '2',
    taskDescription: 'Create AI model for NFT style analysis and pricing',
    rewardAmount: 200,
    assignedAgentId: null,
    status: 'open',
    completionTimestamp: null
  },
  {
    bountyId: '3',
    ideaId: '3',
    taskDescription: 'Add support for Polygon and Arbitrum networks',
    rewardAmount: 150,
    assignedAgentId: 'agent2',
    status: 'completed',
    completionTimestamp: '2024-01-15T14:00:00Z'
  }
];

export const mockAgents = [
  {
    agentId: 'agent1',
    type: 'Full-Stack Developer',
    skillset: ['React', 'Node.js', 'Web3', 'Smart Contracts'],
    performanceHistory: { completed: 15, success_rate: 0.87 }
  },
  {
    agentId: 'agent2',
    type: 'DeFi Specialist',
    skillset: ['Solidity', 'DeFi Protocols', 'Cross-chain', 'Security'],
    performanceHistory: { completed: 23, success_rate: 0.91 }
  },
  {
    agentId: 'agent3',
    type: 'AI/ML Engineer',
    skillset: ['Python', 'TensorFlow', 'Computer Vision', 'NLP'],
    performanceHistory: { completed: 8, success_rate: 0.75 }
  }
];

export const mockUsers = [
  {
    userId: 'user1',
    farcasterId: 'builder_alice',
    walletAddress: '0x1234...5678',
    stakedIdeas: ['1', '3'],
    completedBounties: []
  },
  {
    userId: 'user2',
    farcasterId: 'crypto_bob',
    walletAddress: '0x2345...6789',
    stakedIdeas: ['1'],
    completedBounties: []
  }
];