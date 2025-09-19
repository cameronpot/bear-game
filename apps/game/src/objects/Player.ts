import * as Phaser from 'phaser'
import { GAME_CONFIG } from '../config'

export class Player extends Phaser.Physics.Arcade.Sprite {
  private currentLane: number = 1 // 0, 1, 2 (left, center, right)
  private isJumping: boolean = false
  private isSliding: boolean = false
  private slideTimer?: Phaser.Time.TimerEvent

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, 'bear')
    
    scene.add.existing(this)
    scene.physics.add.existing(this)
    
    // Set up physics
    this.setCollideWorldBounds(true)
    const body = this.body as Phaser.Physics.Arcade.Body
    body.setGravityY(GAME_CONFIG.GRAVITY)
    this.setSize(80, 80) // Much larger collision area for testing
    
    // Make sure the player stays on the ground initially
    body.setMaxVelocityY(1000)
    
    // Create animations
    this.createAnimations()
    // Don't play animations since we're using simple textures
  }

  private createAnimations() {
    // Since we're using single-frame textures, we don't need complex animations
    // Just set the texture directly - no frame-based animations needed for now
  }

  public moveLeft() {
    if (this.currentLane > 0) {
      this.currentLane--
      this.moveTo(this.getLaneX(this.currentLane))
    }
  }

  public moveRight() {
    if (this.currentLane < GAME_CONFIG.LANE_COUNT - 1) {
      this.currentLane++
      this.moveTo(this.getLaneX(this.currentLane))
    }
  }

  public jump() {
    const body = this.body as Phaser.Physics.Arcade.Body
    if (!this.isJumping && !this.isSliding && body.touching.down) {
      this.isJumping = true
      body.setVelocityY(GAME_CONFIG.PLAYER_JUMP_VELOCITY)
      // Visual feedback: slightly change tint when jumping
      this.setTint(0xFFFFAA)
      console.log('Player jumping!')
    }
  }

  public slide() {
    if (!this.isJumping && !this.isSliding) {
      this.isSliding = true
      this.setSize(GAME_CONFIG.PLAYER_SIZE * 0.8, GAME_CONFIG.PLAYER_SIZE * 0.5)
      // Visual feedback: change tint when sliding
      this.setTint(0xAAFFAA)
      console.log('Player sliding!')
      
      // Auto-stop sliding after a short duration
      this.slideTimer = this.scene.time.delayedCall(500, () => {
        this.stopSliding()
      })
    }
  }

  private stopSliding() {
    if (this.isSliding) {
      this.isSliding = false
      this.setSize(GAME_CONFIG.PLAYER_SIZE * 0.8, GAME_CONFIG.PLAYER_SIZE)
      // Reset tint to normal
      this.setTint(0xFFFFFF)
    }
  }

  private moveTo(targetX: number) {
    this.scene.tweens.add({
      targets: this,
      x: targetX,
      duration: 150,
      ease: 'Power2'
    })
  }

  private getLaneX(lane: number): number {
    // Calculate X position for each lane (0, 1, 2) across the screen width
    const gameWidth = GAME_CONFIG.GAME_WIDTH
    const laneWidth = gameWidth / GAME_CONFIG.LANE_COUNT
    return laneWidth * lane + laneWidth / 2
  }

  public getCurrentLane(): number {
    return this.currentLane
  }

  public update() {
    // Check if landing
    const body = this.body as Phaser.Physics.Arcade.Body
    if (this.isJumping && body && body.touching.down) {
      this.isJumping = false
      if (!this.isSliding) {
        // Reset tint to normal when landing
        this.setTint(0xFFFFFF)
      }
    }
  }

  public destroy() {
    if (this.slideTimer) {
      this.slideTimer.destroy()
    }
    super.destroy()
  }
}
