'use client'

import { useEffect, useRef, useState } from 'react'

export function SimpleGameTest() {
  const gameRef = useRef<HTMLDivElement>(null)
  const [status, setStatus] = useState('Initializing...')

  useEffect(() => {
    const testGame = async () => {
      try {
        setStatus('Testing Phaser import...')
        
        // Test if we can import Phaser at all
        const Phaser = await import('phaser')
        setStatus('Phaser imported successfully!')
        
        // Test if we can create a simple game
        const config = {
          type: Phaser.AUTO,
          width: 400,
          height: 300,
          parent: 'simple-game-test',
          backgroundColor: '#2c3e50',
          scene: {
            create: function() {
              this.add.text(200, 150, 'Game Works!', {
                fontSize: '32px',
                color: '#ffffff'
              }).setOrigin(0.5)
            }
          }
        }
        
        setStatus('Creating simple Phaser game...')
        const game = new Phaser.Game(config)
        
        setStatus('Simple game created successfully!')
        
      } catch (error) {
        console.error('Simple game test failed:', error)
        setStatus(`Test failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
      }
    }

    testGame()
  }, [])

  return (
    <div className="p-4 bg-forest-800 rounded-lg border border-amber-500/20">
      <h3 className="text-amber-300 font-bold mb-4">Game Engine Test</h3>
      <div className="mb-4 text-amber-200">{status}</div>
      <div 
        id="simple-game-test"
        ref={gameRef}
        className="border border-amber-500/20 rounded"
      />
    </div>
  )
}
