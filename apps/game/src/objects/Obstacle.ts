import * as Phaser from 'phaser'
import { GAME_CONFIG } from '../config'

export type ObstacleType = 'tree' | 'log' | 'rock' | 'cabin' | 'patroller'

export class Obstacle extends Phaser.Physics.Arcade.Sprite {
  private obstacleType: ObstacleType

  constructor(scene: Phaser.Scene, x: number, y: number, type: ObstacleType) {
    super(scene, x, y, type)
    
    this.obstacleType = type
    
    scene.add.existing(this)
    scene.physics.add.existing(this)
    
    this.setImmovable(true)
    this.setupObstacle()
  }

  private setupObstacle() {
    switch (this.obstacleType) {
      case 'tree':
        this.setSize(60, 120)
        this.setOrigin(0.5, 1)
        break
      case 'log':
        this.setSize(100, 30)
        this.setOrigin(0.5, 1)
        break
      case 'rock':
        this.setSize(50, 50)
        this.setOrigin(0.5, 1)
        break
      case 'cabin':
        this.setSize(120, 80)
        this.setOrigin(0.5, 1)
        break
      case 'patroller':
        this.setSize(50, 80)
        this.setOrigin(0.5, 1)
        this.createPatrollerAnimation()
        break
    }
  }

  private createPatrollerAnimation() {
    // For now, just use a simple color animation instead of frame-based
    this.scene.tweens.add({
      targets: this,
      alpha: 0.7,
      duration: 1000,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    })
  }

  public getType(): ObstacleType {
    return this.obstacleType
  }

  public update(gameSpeed: number) {
    // Move down for endless runner (not left)
    this.y += gameSpeed * (1/60) * 3 // Move 3x faster to match collectibles
    
    // Remove obstacle when it goes off screen
    if (this.y > 650) {
      this.destroy()
    }
  }

  public static getRandomType(): ObstacleType {
    const types: ObstacleType[] = ['tree', 'log', 'rock', 'cabin', 'patroller']
    const weights = [0.3, 0.25, 0.2, 0.15, 0.1] // Different spawn probabilities
    
    const random = Math.random()
    let cumulative = 0
    
    for (let i = 0; i < types.length; i++) {
      cumulative += weights[i]
      if (random < cumulative) {
        return types[i]
      }
    }
    
    return types[0] // Fallback
  }
}
