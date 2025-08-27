import React, { useState } from 'react';
import { DollarSign, X } from 'lucide-react';

export function StakeInput({ onStake, onCancel, ideaDescription }) {
  const [amount, setAmount] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!amount || isNaN(amount) || Number(amount) <= 0) return;
    
    setIsLoading(true);
    try {
      await onStake(Number(amount));
    } catch (error) {
      console.error('Stake failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const quickAmounts = [10, 25, 50, 100];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">Stake on this idea</h3>
        <button onClick={onCancel} className="text-gray-400 hover:text-white">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="p-3 bg-gray-800/50 rounded-md">
        <p className="text-sm text-gray-300">{ideaDescription}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Amount ($DEGEN)
          </label>
          <div className="relative">
            <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount"
              className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:border-primary focus:outline-none"
              min="1"
              step="1"
            />
          </div>
        </div>

        <div>
          <p className="text-sm text-gray-400 mb-2">Quick amounts:</p>
          <div className="grid grid-cols-4 gap-2">
            {quickAmounts.map((quickAmount) => (
              <button
                key={quickAmount}
                type="button"
                onClick={() => setAmount(quickAmount.toString())}
                className="py-2 px-3 text-sm bg-gray-700 hover:bg-gray-600 text-white rounded-md transition-colors"
              >
                {quickAmount}
              </button>
            ))}
          </div>
        </div>

        <div className="flex space-x-2">
          <button
            type="submit"
            disabled={!amount || isLoading}
            className="btn btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Processing...' : 'Confirm Stake'}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="btn bg-gray-700 text-white px-6"
          >
            Cancel
          </button>
        </div>
      </form>

      <div className="text-xs text-gray-500 space-y-1">
        <p>• Your stake will be locked until the idea reaches development threshold</p>
        <p>• You'll earn rewards if the prototype is successfully generated</p>
        <p>• Payment will be processed via your connected wallet</p>
      </div>
    </div>
  );
}