import * as Phaser from 'phaser'
import { GameScene } from './scenes/GameScene'
import { GAME_CONFIG } from './config'

export { GameScene, GAME_CONFIG }
export type { GameStats } from './scenes/GameScene'

export class BearGame {
  private game: Phaser.Game | null = null

  constructor(private containerId: string) {}

  public init(): Promise<Phaser.Game> {
    return new Promise((resolve, reject) => {
      try {
        console.log('Creating Phaser game config...')
        const config: Phaser.Types.Core.GameConfig = {
          type: Phaser.AUTO,
          width: GAME_CONFIG.GAME_WIDTH,
          height: GAME_CONFIG.GAME_HEIGHT,
          parent: this.containerId,
          backgroundColor: '#87CEEB',
        physics: {
          default: 'arcade',
          arcade: {
            gravity: { x: 0, y: 0 }, // We handle gravity in player
            debug: true // Enable debug to see collision boxes
          }
        },
          scene: [GameScene],
          scale: {
            mode: Phaser.Scale.FIT,
            autoCenter: Phaser.Scale.CENTER_BOTH,
            width: GAME_CONFIG.GAME_WIDTH,
            height: GAME_CONFIG.GAME_HEIGHT
          }
        }

        console.log('Creating Phaser.Game instance...')
        this.game = new Phaser.Game(config)
        
        console.log('Waiting for game ready event...')
        this.game.events.once('ready', () => {
          console.log('Phaser game is ready!')
          resolve(this.game!)
        })

        // Add error handling
        setTimeout(() => {
          if (!this.game || !this.game.isRunning) {
            reject(new Error('Game failed to start within timeout'))
          }
        }, 10000) // 10 second timeout
      } catch (error) {
        console.error('Error in game initialization:', error)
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

  public getCurrentScene(): GameScene | null {
    if (this.game && this.game.scene.isActive('GameScene')) {
      return this.game.scene.getScene('GameScene') as GameScene
    }
    return null
  }
}
