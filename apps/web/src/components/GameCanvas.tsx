'use client'

import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'

// Import types only to avoid SSR issues
import type { GameStats } from '../../../game/src'

interface GameCanvasProps {
  onGameOver?: (stats: GameStats) => void
  onScoreUpdate?: (score: number) => void
  restartTrigger?: number // Add this to force restart
}

export function GameCanvas({ onGameOver, onScoreUpdate, restartTrigger }: GameCanvasProps) {
  const gameRef = useRef<HTMLDivElement>(null)
  const bearGameRef = useRef<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  useEffect(() => {
    console.log('GameCanvas useEffect triggered', { gameRef: !!gameRef.current, isClient })
    if (!isClient) return
    
    // Wait a bit for the DOM to be ready
    const timer = setTimeout(() => {
      console.log('Delayed check - gameRef:', !!gameRef.current)
      if (!gameRef.current) {
        console.error('Game container ref still not available after delay')
        return
      }
      initGame()
    }, 100)
    
    return () => clearTimeout(timer)
  }, [isClient])

  const initGame = async () => {
    // Add timeout to prevent hanging
    const timeoutId = setTimeout(() => {
      setError('Game initialization timed out')
      setIsLoading(false)
    }, 15000) // 15 seconds
    
    try {
        console.log('Starting game initialization...')
        
        // Check if container exists
        const container = document.getElementById('game-container')
        console.log('Game container element:', container)
        if (!container) {
          throw new Error('Game container element not found')
        }
        
        // Dynamic import to avoid SSR issues - now using full game
        console.log('Importing game modules...')
        const { BearGame } = await import('../../../game/src')
        console.log('BearGame imported successfully')
        
        const bearGame = new BearGame('game-container')
        console.log('BearGame instance created')
        bearGameRef.current = bearGame
        
        console.log('Initializing Phaser game...')
        await bearGame.init()
        console.log('Game initialized successfully!')
        clearTimeout(timeoutId)
        setIsLoading(false)

        // Set up game event listeners
        const game = bearGame.getGame()
        if (game) {
          // Listen for game over events
          game.events.on('gameOver', (stats: GameStats) => {
            onGameOver?.(stats)
          })

          // Listen for score updates
          game.events.on('scoreUpdate', (score: number) => {
            onScoreUpdate?.(score)
          })
        }
    } catch (err) {
      console.error('Failed to initialize game:', err)
      console.error('Error details:', err)
      clearTimeout(timeoutId)
      setError(`Failed to load game: ${err instanceof Error ? err.message : 'Unknown error'}`)
      setIsLoading(false)
    }
  }

  // Cleanup effect
  useEffect(() => {
    return () => {
      if (bearGameRef.current) {
        bearGameRef.current.destroy()
        bearGameRef.current = null
      }
    }
  }, [])

  if (!isClient) {
    return (
      <div className="flex items-center justify-center h-96 bg-forest-800 rounded-lg border border-amber-500/20">
        <div className="text-center">
          <div className="text-4xl mb-4">🐻</div>
          <div className="text-amber-300 text-xl mb-2">Initializing Game...</div>
          <div className="text-amber-200">Setting up the forest adventure</div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-96 bg-forest-800 rounded-lg border border-amber-500/20">
        <div className="text-center">
          <div className="text-red-400 text-xl mb-2">⚠️ Game Error</div>
          <div className="text-amber-200">{error}</div>
          <button 
            onClick={() => window.location.reload()}
            className="mt-4 px-4 py-2 bg-amber-500 text-forest-900 rounded hover:bg-amber-600"
          >
            Reload Game
          </button>
        </div>
      </div>
    )
  }

  // Always render the container, but show loading overlay when needed

  return (
    <div className="relative">
      <div 
        id="game-container"
        ref={gameRef}
        className="w-full max-w-4xl mx-auto bg-forest-900 rounded-lg overflow-hidden border border-amber-500/20"
        style={{ aspectRatio: '4/3' }}
      />
      
      {/* Loading overlay */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-forest-800 rounded-lg border border-amber-500/20">
          <div className="text-center">
            <div className="text-4xl mb-4">🐻</div>
            <div className="text-amber-300 text-xl mb-2">Loading Bear Game...</div>
            <div className="text-amber-200">Preparing the forest adventure</div>
            
            {/* Loading animation */}
            <div className="mt-4 flex justify-center space-x-1">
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
      )}

      {/* Error overlay */}
      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-forest-800 rounded-lg border border-amber-500/20">
          <div className="text-center">
            <div className="text-red-400 text-xl mb-2">⚠️ Game Error</div>
            <div className="text-amber-200">{error}</div>
            <button 
              onClick={() => window.location.reload()}
              className="mt-4 px-4 py-2 bg-amber-500 text-forest-900 rounded hover:bg-amber-600"
            >
              Reload Game
            </button>
          </div>
        </div>
      )}
      
      {/* Game controls overlay for mobile */}
      {!isLoading && !error && (
        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center md:hidden">
          <div className="text-amber-200 text-sm bg-forest-800/80 px-3 py-1 rounded">
            Swipe to move, tap to jump
          </div>
        </div>
      )}

      {/* Desktop controls info */}
      {!isLoading && !error && (
        <div className="hidden md:block mt-4 text-center text-amber-200 text-sm">
          Use <span className="bg-forest-800 px-2 py-1 rounded">WASD</span> or <span className="bg-forest-800 px-2 py-1 rounded">Arrow Keys</span> to play
        </div>
      )}
    </div>
  )
}
