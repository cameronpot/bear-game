'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { EmailCaptureModal } from '@/components/EmailCaptureModal'
import { DoorAnimation } from '@/components/DoorAnimation'

export default function Home() {
  const [showEmailModal, setShowEmailModal] = useState(false)
  const [currentProgress, setCurrentProgress] = useState(25000) // Mock progress
  const [currentTier, setCurrentTier] = useState(0)

  const tiers = [
    { threshold: 100000, label: '15% off + free socks', unlocked: false },
    { threshold: 300000, label: '20% off + free underwear', unlocked: false },
    { threshold: 500000, label: '30% off sitewide', unlocked: false },
    { threshold: 1000000, label: '40% off sitewide', unlocked: false },
  ]

  const progressPercentage = (currentProgress / tiers[0].threshold) * 100

  return (
    <div className="min-h-screen speakeasy-bg">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <nav className="flex justify-between items-center">
          <div className="text-2xl font-bold text-amber-300">🐻 Bear Game</div>
          <div className="space-x-4">
            <Button variant="ghost" className="text-amber-100 hover:text-amber-300">
              Leaderboard
            </Button>
            <Button variant="ghost" className="text-amber-100 hover:text-amber-300">
              Rewards
            </Button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <motion.h1 
            className="text-6xl font-bold text-amber-300 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Crowd Unlock Challenge
          </motion.h1>
          <motion.p 
            className="text-xl text-amber-100 mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Help our mischievous bear race through the forest speakeasy! 
            Every run adds points to unlock exclusive discounts for everyone.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Button 
              size="lg" 
              className="bg-amber-500 hover:bg-amber-600 text-forest-900 font-bold px-8 py-3 text-lg"
              onClick={() => setShowEmailModal(true)}
            >
              Start Playing
            </Button>
          </motion.div>
        </div>

        {/* Progress Section */}
        <motion.div 
          className="max-w-4xl mx-auto mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="bg-forest-800/50 backdrop-blur-sm rounded-lg p-8 border border-amber-500/20">
            <h2 className="text-2xl font-bold text-amber-300 mb-6 text-center">
              Community Progress
            </h2>
            
            <div className="mb-6">
              <div className="flex justify-between text-amber-100 mb-2">
                <span>Progress to first unlock</span>
                <span>{currentProgress.toLocaleString()} / 100,000 pts</span>
              </div>
              <Progress 
                value={progressPercentage} 
                className="h-4 progress-glow"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {tiers.map((tier, index) => (
                <div 
                  key={index}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    tier.unlocked 
                      ? 'border-amber-500 bg-amber-500/10 door-glow' 
                      : 'border-forest-600 bg-forest-700/30'
                  }`}
                >
                  <div className="text-center">
                    <div className={`text-2xl mb-2 ${tier.unlocked ? 'text-amber-300' : 'text-gray-400'}`}>
                      🚪
                    </div>
                    <div className={`font-bold mb-1 ${tier.unlocked ? 'text-amber-300' : 'text-amber-100'}`}>
                      Tier {index + 1}
                    </div>
                    <div className={`text-sm ${tier.unlocked ? 'text-amber-200' : 'text-gray-300'}`}>
                      {tier.threshold.toLocaleString()} pts
                    </div>
                    <div className={`text-xs mt-2 ${tier.unlocked ? 'text-amber-200' : 'text-gray-400'}`}>
                      {tier.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Door Animation Section */}
        <DoorAnimation />
      </main>

      {/* Email Capture Modal */}
      <EmailCaptureModal 
        open={showEmailModal}
        onOpenChange={setShowEmailModal}
      />
    </div>
  )
}
