'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'

interface RewardTier {
  id: number
  threshold: number
  label: string
  discountPct: number
  freebies: string
  unlocked: boolean
  description: string
}

export default function RewardsPage() {
  const [currentProgress] = useState(25000)
  const [claimingTier, setClaimingTier] = useState<number | null>(null)

  const tiers: RewardTier[] = [
    {
      id: 1,
      threshold: 100000,
      label: '15% off + free socks',
      discountPct: 15,
      freebies: 'free socks',
      unlocked: false,
      description: 'Get 15% off your entire order plus a complimentary pair of our signature socks!'
    },
    {
      id: 2,
      threshold: 300000,
      label: '20% off + free underwear',
      discountPct: 20,
      freebies: 'free underwear',
      unlocked: false,
      description: 'Upgrade to 20% off everything plus free premium underwear with your order!'
    },
    {
      id: 3,
      threshold: 500000,
      label: '30% off sitewide',
      discountPct: 30,
      freebies: '',
      unlocked: false,
      description: 'Massive 30% discount on everything in our store - no minimum purchase required!'
    },
    {
      id: 4,
      threshold: 1000000,
      label: '40% off sitewide',
      discountPct: 40,
      freebies: '',
      unlocked: false,
      description: 'The ultimate reward - 40% off everything! The biggest discount we\'ve ever offered!'
    }
  ]

  const handleClaimReward = async (tierId: number) => {
    setClaimingTier(tierId)
    
    // TODO: Call API to claim reward
    setTimeout(() => {
      setClaimingTier(null)
      // Show success message
    }, 2000)
  }

  const getProgressToTier = (threshold: number) => {
    return Math.min((currentProgress / threshold) * 100, 100)
  }

  return (
    <div className="min-h-screen speakeasy-bg">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <nav className="flex justify-between items-center">
          <div className="text-2xl font-bold text-amber-300">🐻 Bear Game</div>
          <div className="space-x-4">
            <Button 
              variant="ghost" 
              className="text-amber-100 hover:text-amber-300"
              onClick={() => window.location.href = '/'}
            >
              Home
            </Button>
            <Button 
              variant="ghost" 
              className="text-amber-100 hover:text-amber-300"
              onClick={() => window.location.href = '/play'}
            >
              Play Game
            </Button>
            <Button 
              variant="ghost" 
              className="text-amber-100 hover:text-amber-300"
              onClick={() => window.location.href = '/leaderboard'}
            >
              Leaderboard
            </Button>
          </div>
        </nav>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Title */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl font-bold text-amber-300 mb-4">🎁 Rewards</h1>
          <p className="text-xl text-amber-100 max-w-3xl mx-auto">
            Unlock exclusive discounts and freebies by contributing to our community challenge. 
            Every game session helps reach the next tier!
          </p>
        </motion.div>

        {/* Current Progress */}
        <motion.div 
          className="max-w-4xl mx-auto mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="bg-forest-800/50 backdrop-blur-sm rounded-lg p-8 border border-amber-500/20">
            <h2 className="text-2xl font-bold text-amber-300 mb-6 text-center">
              🎯 Community Progress
            </h2>
            
            <div className="mb-6">
              <div className="flex justify-between text-amber-100 mb-2">
                <span>Progress to first unlock</span>
                <span>{currentProgress.toLocaleString()} / 100,000 pts</span>
              </div>
              <Progress 
                value={getProgressToTier(100000)} 
                className="h-6 progress-glow"
              />
              <div className="text-center mt-2 text-amber-200/70">
                {(100 - getProgressToTier(100000)).toFixed(1)}% remaining to unlock first reward
              </div>
            </div>

            <div className="text-center">
              <div className="text-amber-300 font-semibold mb-2">
                🚀 Help us reach the goal!
              </div>
              <Button 
                className="bg-amber-500 hover:bg-amber-600 text-forest-900 font-bold"
                onClick={() => window.location.href = '/play'}
              >
                Play Now & Contribute
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Reward Tiers */}
        <motion.div 
          className="max-w-6xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tiers.map((tier, index) => (
              <motion.div
                key={tier.id}
                className={`relative p-6 rounded-lg border-2 transition-all ${
                  tier.unlocked 
                    ? 'border-amber-500 bg-amber-500/10 door-glow' 
                    : 'border-forest-600 bg-forest-800/30'
                }`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {/* Tier Badge */}
                <div className="absolute -top-3 left-6">
                  <div className={`px-4 py-1 rounded-full text-sm font-bold ${
                    tier.unlocked 
                      ? 'bg-amber-500 text-forest-900' 
                      : 'bg-forest-700 text-amber-200'
                  }`}>
                    Tier {tier.id}
                  </div>
                </div>

                {/* Door Icon */}
                <div className="text-center mb-4">
                  <div className={`text-6xl ${tier.unlocked ? 'text-amber-300' : 'text-gray-400'}`}>
                    {tier.unlocked ? '🚪✨' : '🚪🔒'}
                  </div>
                </div>

                {/* Tier Info */}
                <div className="text-center mb-4">
                  <h3 className={`text-xl font-bold mb-2 ${
                    tier.unlocked ? 'text-amber-300' : 'text-amber-100'
                  }`}>
                    {tier.label}
                  </h3>
                  <p className={`text-sm mb-4 ${
                    tier.unlocked ? 'text-amber-200' : 'text-gray-300'
                  }`}>
                    {tier.description}
                  </p>
                  <div className={`text-lg font-semibold ${
                    tier.unlocked ? 'text-amber-300' : 'text-amber-200'
                  }`}>
                    {tier.threshold.toLocaleString()} community points
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-4">
                  <Progress 
                    value={getProgressToTier(tier.threshold)} 
                    className="h-3"
                  />
                  <div className="text-center text-xs mt-1 text-amber-200/70">
                    {getProgressToTier(tier.threshold).toFixed(1)}% complete
                  </div>
                </div>

                {/* Action Button */}
                <div className="text-center">
                  {tier.unlocked ? (
                    <Button 
                      className="w-full bg-amber-500 hover:bg-amber-600 text-forest-900 font-bold"
                      onClick={() => handleClaimReward(tier.id)}
                      disabled={claimingTier === tier.id}
                    >
                      {claimingTier === tier.id ? '📧 Sending...' : '🎁 Claim Reward'}
                    </Button>
                  ) : (
                    <div className="text-amber-200/70 text-sm">
                      {currentProgress >= tier.threshold ? 
                        '🔓 Unlocked! Verify email to claim' : 
                        `${(tier.threshold - currentProgress).toLocaleString()} points to unlock`
                      }
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* How It Works */}
        <motion.div 
          className="max-w-4xl mx-auto mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="bg-forest-800/50 backdrop-blur-sm rounded-lg p-8 border border-amber-500/20">
            <h2 className="text-2xl font-bold text-amber-300 mb-6 text-center">
              🤔 How It Works
            </h2>
            
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-4xl mb-3">🎮</div>
                <h3 className="font-bold text-amber-300 mb-2">1. Play the Game</h3>
                <p className="text-amber-200 text-sm">
                  Every game session contributes points to the community progress bar
                </p>
              </div>
              <div>
                <div className="text-4xl mb-3">🎯</div>
                <h3 className="font-bold text-amber-300 mb-2">2. Reach Milestones</h3>
                <p className="text-amber-200 text-sm">
                  When the community hits a tier threshold, rewards unlock for everyone
                </p>
              </div>
              <div>
                <div className="text-4xl mb-3">📧</div>
                <h3 className="font-bold text-amber-300 mb-2">3. Claim Your Reward</h3>
                <p className="text-amber-200 text-sm">
                  Verify your email and we'll send you the discount code to use at checkout
                </p>
              </div>
            </div>

            <div className="mt-8 p-4 bg-blue-900/30 rounded-lg">
              <div className="text-center text-blue-200 text-sm">
                <strong>📧 Email Verification Required:</strong> You must verify your email address 
                to claim rewards when tiers unlock. Don't worry - we'll only send you the good stuff!
              </div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  )
}
