import * as Phaser from 'phaser'
import { GAME_CONFIG } from '../config'

export type CollectibleType = 'sock' | 'underwear' | 'key' // Still using original names for texture compatibility

export class Collectible extends Phaser.Physics.Arcade.Sprite {
  private collectibleType: CollectibleType
  private floatTween?: Phaser.Tweens.Tween

  constructor(scene: Phaser.Scene, x: number, y: number, type: CollectibleType) {
    super(scene, x, y, type)
    
    this.collectibleType = type
    
    scene.add.existing(this)
    scene.physics.add.existing(this)
    
    this.setSize(80, 80) // Much larger collision area for testing
    this.setDepth(10) // Make sure collectibles appear above background
    console.log(`Created collectible ${type} at position ${x}, ${y}`)
    this.setupCollectible()
    this.createFloatAnimation()
  }

  private setupCollectible() {
    // Remove tints so our custom honey graphics show properly
    switch (this.collectibleType) {
      case 'sock': // Honeycomb
        // No tint - let the golden honeycomb show
        console.log('Setting up honeycomb collectible')
        break
      case 'underwear': // Honey jar
        // No tint - let the honey jar show
        console.log('Setting up honey jar collectible')
        break
      case 'key': // Super honey
        // No tint - let the honey drop show
        console.log('Setting up super honey collectible')
        this.setScale(0.8)
        break
    }
  }

  private createFloatAnimation() {
    // Create a gentle floating animation
    this.floatTween = this.scene.tweens.add({
      targets: this,
      y: this.y - 10,
      duration: 1000,
      ease: 'Sine.easeInOut',
      yoyo: true,
      repeat: -1
    })

    // Add sparkle effect
    this.scene.tweens.add({
      targets: this,
      scaleX: 1.1,
      scaleY: 1.1,
      duration: 500,
      ease: 'Sine.easeInOut',
      yoyo: true,
      repeat: -1
    })
  }

  public getType(): CollectibleType {
    return this.collectibleType
  }

  public getPoints(): number {
    switch (this.collectibleType) {
      case 'sock':
        return GAME_CONFIG.COLLECTIBLE_POINTS
      case 'underwear':
        return GAME_CONFIG.COLLECTIBLE_POINTS
      case 'key':
        return GAME_CONFIG.COLLECTIBLE_POINTS * 2 // Special item worth more
      default:
        return GAME_CONFIG.COLLECTIBLE_POINTS
    }
  }

  public collect() {
    // Create collection effect
    this.scene.tweens.add({
      targets: this,
      scaleX: 1.5,
      scaleY: 1.5,
      alpha: 0,
      duration: 200,
      ease: 'Power2',
      onComplete: () => {
        this.destroy()
      }
    })

    // Particle effect (placeholder)
    this.scene.add.circle(this.x, this.y, 20, 0xffd93d, 0.5).setBlendMode('ADD')
  }

  public update(gameSpeed: number) {
    // Move down much faster for endless runner - using a fixed speed that definitely works
    const oldY = this.y
    this.y += 5 // Simple fixed movement - 5 pixels per frame
    
    // Debug every 50 pixels
    if (Math.floor(oldY / 50) !== Math.floor(this.y / 50)) {
      console.log(`Collectible ${this.collectibleType} moving: y=${this.y.toFixed(0)} (moving +5 per frame)`)
    }
    
    // Remove collectible when it goes off screen
    if (this.y > 650) {
      console.log(`Collectible ${this.collectibleType} destroyed at y=${this.y}`)
      this.destroy()
    }
  }

  public destroy() {
    if (this.floatTween) {
      this.floatTween.destroy()
    }
    super.destroy()
  }

  public static getRandomType(): CollectibleType {
    const types: CollectibleType[] = ['sock', 'underwear', 'key']
    const weights = [0.5, 0.4, 0.1] // Keys are rare
    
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
