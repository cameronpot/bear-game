import * as Phaser from 'phaser'
import { SimpleGameScene } from './scenes/SimpleGameScene'
import { GAME_CONFIG } from './config'

export class SimpleBearGame {
  private game: Phaser.Game | null = null

  constructor(private containerId: string) {}

  public init(): Promise<Phaser.Game> {
    return new Promise((resolve, reject) => {
      try {
        console.log('Creating simple Phaser game config...')
        const config: Phaser.Types.Core.GameConfig = {
          type: Phaser.AUTO,
          width: GAME_CONFIG.GAME_WIDTH,
          height: GAME_CONFIG.GAME_HEIGHT,
          parent: this.containerId,
          backgroundColor: '#87CEEB',
          scene: [SimpleGameScene]
        }

        console.log('Creating simple Phaser.Game instance...')
        this.game = new Phaser.Game(config)
        
        console.log('Waiting for simple game ready event...')
        this.game.events.once('ready', () => {
          console.log('Simple Phaser game is ready!')
          resolve(this.game!)
        })

        // Add error handling
        setTimeout(() => {
          if (!this.game || !this.game.isRunning) {
            reject(new Error('Simple game failed to start within timeout'))
          }
        }, 5000) // 5 second timeout
      } catch (error) {
        console.error('Error in simple game initialization:', error)
        reject(error)
      }
    })
  }

  public destroy() {
    if (this.game) {
      this.game.destroy(true)
      this.game = null
    }
  }

  public getGame(): Phaser.Game | null {
    return this.game
  }
}
