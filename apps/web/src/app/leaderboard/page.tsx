'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'

interface LeaderboardEntry {
  id: string
  displayName: string
  bestScore: number
  rank: number
}

export default function LeaderboardPage() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [timeRange, setTimeRange] = useState<'day' | 'week' | 'all'>('all')

  // Mock data for now
  useEffect(() => {
    const mockData: LeaderboardEntry[] = [
      { id: '1', displayName: 'BearMaster2024', bestScore: 48750, rank: 1 },
      { id: '2', displayName: 'ForestRunner', bestScore: 45230, rank: 2 },
      { id: '3', displayName: 'SpeakeasyPro', bestScore: 42100, rank: 3 },
      { id: '4', displayName: 'CollectibleHunter', bestScore: 39800, rank: 4 },
      { id: '5', displayName: 'JumpMaster', bestScore: 38650, rank: 5 },
      { id: '6', displayName: 'SwipeQueen', bestScore: 36420, rank: 6 },
      { id: '7', displayName: 'ObstacleAvoider', bestScore: 35100, rank: 7 },
      { id: '8', displayName: 'SpeedDemon', bestScore: 33890, rank: 8 },
      { id: '9', displayName: 'CoinCollector', bestScore: 32500, rank: 9 },
      { id: '10', displayName: 'BearWhisperer', bestScore: 31200, rank: 10 },
    ]
    
    setTimeout(() => {
      setLeaderboard(mockData)
      setLoading(false)
    }, 1000)
  }, [timeRange])

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return '🥇'
      case 2: return '🥈'
      case 3: return '🥉'
      default: return `#${rank}`
    }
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
              onClick={() => window.location.href = '/rewards'}
            >
              Rewards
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
          <h1 className="text-5xl font-bold text-amber-300 mb-4">🏆 Leaderboard</h1>
          <p className="text-xl text-amber-100 max-w-2xl mx-auto">
            See who's leading the pack in our forest speakeasy challenge!
          </p>
        </motion.div>

        {/* Time Range Selector */}
        <motion.div 
          className="flex justify-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="bg-forest-800/70 backdrop-blur-sm rounded-lg p-1 border border-amber-500/20">
            {(['day', 'week', 'all'] as const).map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-6 py-2 rounded-md font-medium transition-all ${
                  timeRange === range
                    ? 'bg-amber-500 text-forest-900'
                    : 'text-amber-200 hover:text-amber-300 hover:bg-forest-700/50'
                }`}
              >
                {range === 'day' ? 'Today' : range === 'week' ? 'This Week' : 'All Time'}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Leaderboard */}
        <motion.div 
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="bg-forest-800/50 backdrop-blur-sm rounded-lg border border-amber-500/20 overflow-hidden">
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="text-center">
                  <div className="text-4xl mb-4">🐻</div>
                  <div className="text-amber-300 text-xl mb-2">Loading Leaderboard...</div>
                  <div className="flex justify-center space-x-1">
                    {[0, 1, 2].map((i) => (
                      <div
                        key={i}
                        className="w-2 h-2 bg-amber-400 rounded-full animate-bounce"
                        style={{ animationDelay: `${i * 0.1}s` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="divide-y divide-amber-500/20">
                {leaderboard.map((entry, index) => (
                  <motion.div
                    key={entry.id}
                    className="flex items-center justify-between p-6 hover:bg-forest-700/30 transition-colors"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="text-2xl font-bold text-amber-300 min-w-[60px]">
                        {getRankIcon(entry.rank)}
                      </div>
                      <div>
                        <div className="text-lg font-semibold text-amber-200">
                          {entry.displayName}
                        </div>
                        <div className="text-sm text-amber-200/70">
                          Rank #{entry.rank}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold text-amber-300">
                        {entry.bestScore.toLocaleString()}
                      </div>
                      <div className="text-sm text-amber-200/70">
                        Best Score
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="bg-forest-800/50 backdrop-blur-sm rounded-lg p-8 border border-amber-500/20 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-amber-300 mb-4">
              Think You Can Beat Them?
            </h3>
            <p className="text-amber-200 mb-6">
              Every run counts toward the community goal. Play now and help unlock rewards for everyone!
            </p>
            <Button 
              size="lg"
              className="bg-amber-500 hover:bg-amber-600 text-forest-900 font-bold px-8 py-3"
              onClick={() => window.location.href = '/play'}
            >
              Start Playing 🎮
            </Button>
          </div>
        </motion.div>

        {/* Community Progress Teaser */}
        <motion.div 
          className="text-center mt-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="bg-blue-900/30 backdrop-blur-sm rounded-lg p-6 border border-blue-500/20 max-w-md mx-auto">
            <div className="text-blue-200 text-sm">
              🎯 <strong>Community Progress:</strong> 25,000 / 100,000 points
            </div>
            <div className="text-blue-200/70 text-xs mt-1">
              Help unlock the first tier reward!
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  )
}
