'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { GameCanvas } from '@/components/GameCanvas'
import { Button } from '@/components/ui/button'
import type { GameStats } from '../../../../game/src'

export default function PlayPage() {
  const [gameStats, setGameStats] = useState<GameStats | null>(null)
  const [currentScore, setCurrentScore] = useState(0)
  const [isGameActive, setIsGameActive] = useState(true)

  const handleGameOver = (stats: GameStats) => {
    setGameStats(stats)
    setIsGameActive(false)
    
    // TODO: Submit score to API
    console.log('Submitting score:', stats)
  }

  const handleScoreUpdate = (score: number) => {
    setCurrentScore(score)
  }

  const handleRestart = () => {
    setGameStats(null)
    setCurrentScore(0)
    setIsGameActive(true)
    // Force a complete page reload to restart the game properly
    window.location.href = window.location.href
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
              onClick={() => window.location.href = '/leaderboard'}
            >
              Leaderboard
            </Button>
          </div>
        </nav>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Game Stats HUD */}
        {isGameActive && (
          <motion.div 
            className="mb-6 flex justify-center"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="bg-forest-800/70 backdrop-blur-sm rounded-lg px-6 py-3 border border-amber-500/20">
              <div className="flex items-center space-x-8 text-amber-200">
                <div className="text-center">
                  <div className="text-sm opacity-75">Current Score</div>
                  <div className="text-xl font-bold text-amber-300">{currentScore.toLocaleString()}</div>
                </div>
                <div className="text-center">
                  <div className="text-sm opacity-75">Community Goal</div>
                  <div className="text-lg font-semibold">100,000 pts</div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Game Canvas */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
        >
          <GameCanvas 
            onGameOver={handleGameOver}
            onScoreUpdate={handleScoreUpdate}
          />
        </motion.div>

        {/* Game Over Modal */}
        {gameStats && (
          <motion.div 
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div 
              className="bg-forest-800 border border-amber-500/20 rounded-lg p-8 max-w-md w-full mx-4"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <div className="text-center">
                <div className="text-4xl mb-4">🎯</div>
                <h2 className="text-2xl font-bold text-amber-300 mb-6">Run Complete!</h2>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-amber-200">Final Score:</span>
                    <span className="text-xl font-bold text-amber-300">{gameStats.score.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-amber-200">Distance:</span>
                    <span className="text-amber-300">{Math.floor(gameStats.distance)}m</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-amber-200">Items Collected:</span>
                    <span className="text-amber-300">{gameStats.collectibles}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-amber-200">Duration:</span>
                    <span className="text-amber-300">{Math.floor(gameStats.durationMs / 1000)}s</span>
                  </div>
                </div>

                <div className="bg-forest-700/50 rounded-lg p-4 mb-6">
                  <div className="text-amber-200 text-sm mb-2">Contribution to Community Goal</div>
                  <div className="text-lg font-bold text-amber-300">+{Math.min(gameStats.score, 50000).toLocaleString()} points</div>
                  <div className="text-xs text-amber-200/70 mt-1">
                    (Capped at 50,000 per run to prevent farming)
                  </div>
                </div>

                <div className="space-y-3">
                  <Button 
                    onClick={handleRestart}
                    className="w-full bg-amber-500 hover:bg-amber-600 text-forest-900 font-bold"
                  >
                    Play Again
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={() => window.location.href = '/leaderboard'}
                    className="w-full border-amber-500/50 text-amber-200 hover:bg-amber-500/10"
                  >
                    View Leaderboard
                  </Button>
                </div>

                <div className="mt-6 p-3 bg-blue-900/30 rounded-lg">
                  <div className="text-blue-200 text-sm">
                    📧 <strong>Verify your email</strong> to post scores and claim rewards when tiers unlock!
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Instructions */}
        <motion.div 
          className="mt-12 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <div className="bg-forest-800/50 backdrop-blur-sm rounded-lg p-6 border border-amber-500/20">
            <h3 className="text-xl font-bold text-amber-300 mb-4">How to Play</h3>
            <div className="grid md:grid-cols-2 gap-4 text-amber-200">
              <div>
                <h4 className="font-semibold mb-2">🖥️ Desktop Controls</h4>
                <ul className="text-sm space-y-1">
                  <li><span className="bg-forest-700 px-2 py-1 rounded text-xs">A/D</span> or <span className="bg-forest-700 px-2 py-1 rounded text-xs">←/→</span> Change lanes</li>
                  <li><span className="bg-forest-700 px-2 py-1 rounded text-xs">W</span> or <span className="bg-forest-700 px-2 py-1 rounded text-xs">↑</span> Jump</li>
                  <li><span className="bg-forest-700 px-2 py-1 rounded text-xs">S</span> or <span className="bg-forest-700 px-2 py-1 rounded text-xs">↓</span> Slide</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">📱 Mobile Controls</h4>
                <ul className="text-sm space-y-1">
                  <li>Swipe left/right to change lanes</li>
                  <li>Swipe up to jump</li>
                  <li>Swipe down to slide</li>
                  <li>Tap to jump (quick action)</li>
                </ul>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-amber-500/20">
              <div className="text-sm text-amber-200">
                <strong>Goal:</strong> Avoid obstacles, collect items, and contribute to the community progress bar. 
                Every valid run adds points toward unlocking exclusive discounts for everyone!
              </div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  )
}
