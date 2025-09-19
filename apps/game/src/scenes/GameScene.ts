import * as Phaser from 'phaser'
import { Player } from '../objects/Player'
import { Obstacle, ObstacleType } from '../objects/Obstacle'
import { Collectible, CollectibleType } from '../objects/Collectible'
import { GAME_CONFIG } from '../config'

export interface GameStats {
  score: number
  distance: number
  collectibles: number
  durationMs: number
}

export class GameScene extends Phaser.Scene {
  private player!: Player
  private obstacles!: Phaser.Physics.Arcade.Group
  private collectibles!: Phaser.Physics.Arcade.Group
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys
  private wasdKeys!: any

  // Game state
  private gameSpeed: number = GAME_CONFIG.INITIAL_SPEED
  private score: number = 0
  private distance: number = 0
  private collectibleCount: number = 0
  private startTime: number = 0
  private lastObstacleX: number = 0
  private lastSpeedIncrease: number = 0
  private lastComboTime: number = 0
  private isGameOver: boolean = false

  // UI elements
  private scoreText!: Phaser.GameObjects.Text
  private distanceText!: Phaser.GameObjects.Text
  private collectibleText!: Phaser.GameObjects.Text
  private speedText!: Phaser.GameObjects.Text

  // Background elements
  private backgroundTiles!: Phaser.GameObjects.TileSprite[]
  private simpleCollectibles: Phaser.GameObjects.Rectangle[] = []

  constructor() {
    super({ key: 'GameScene' })
  }

  preload() {
    // Create placeholder colored rectangles for sprites
    this.createPlaceholderSprites()
  }

  private createPlaceholderSprites() {
    // Create better recognizable sprites
    const graphics = this.add.graphics()

    // Bear (brown circle with ears) - PLAYER
    graphics.fillStyle(0x8B4513)
    graphics.fillCircle(32, 32, 25) // Body
    graphics.fillCircle(20, 15, 8)  // Left ear
    graphics.fillCircle(44, 15, 8)  // Right ear
    graphics.fillStyle(0x000000)
    graphics.fillCircle(25, 25, 3)  // Left eye
    graphics.fillCircle(39, 25, 3)  // Right eye
    graphics.fillCircle(32, 35, 2)  // Nose
    graphics.generateTexture('bear', 64, 64)

    // OBSTACLES (RED = DANGER) ==================

    // Tree (green triangle with brown trunk) - OBSTACLE
    graphics.clear()
    graphics.fillStyle(0x8B4513)
    graphics.fillRect(25, 80, 10, 40) // Trunk
    graphics.fillStyle(0xFF0000) // RED border to show danger
    graphics.fillTriangle(30, 20, 10, 80, 50, 80) // Leaves
    graphics.fillStyle(0x228B22)
    graphics.fillTriangle(30, 25, 15, 75, 45, 75) // Inner leaves
    graphics.generateTexture('tree', 60, 120)

    // Log (brown oval with red outline) - OBSTACLE
    graphics.clear()
    graphics.fillStyle(0xFF0000) // RED outline
    graphics.fillEllipse(50, 15, 104, 34)
    graphics.fillStyle(0xA0522D)
    graphics.fillEllipse(50, 15, 96, 26)
    graphics.generateTexture('log', 100, 30)

    // Rock (gray jagged shape with red outline) - OBSTACLE
    graphics.clear()
    graphics.fillStyle(0xFF0000) // RED outline
    graphics.fillCircle(25, 25, 27)
    graphics.fillStyle(0x696969)
    graphics.fillCircle(25, 25, 22)
    graphics.generateTexture('rock', 50, 50)

    // Cabin (house shape with red outline) - OBSTACLE
    graphics.clear()
    graphics.fillStyle(0xFF0000) // RED outline
    graphics.fillRect(-2, 30, 124, 54)
    graphics.fillTriangle(60, -2, 10, 32, 110, 32)
    graphics.fillStyle(0xD2691E)
    graphics.fillRect(2, 34, 116, 46)
    graphics.fillTriangle(60, 2, 14, 30, 106, 30)
    graphics.fillStyle(0x8B4513) // Door
    graphics.fillRect(50, 50, 20, 30)
    graphics.generateTexture('cabin', 120, 80)

    // Patroller (person shape with red outline) - OBSTACLE
    graphics.clear()
    graphics.fillStyle(0xFF0000) // RED outline
    graphics.fillCircle(25, 15, 12) // Head outline
    graphics.fillRect(15, 25, 20, 35) // Body outline
    graphics.fillRect(10, 60, 10, 22) // Left leg outline
    graphics.fillRect(30, 60, 10, 22) // Right leg outline
    graphics.fillStyle(0x4169E1)
    graphics.fillCircle(25, 15, 10) // Head
    graphics.fillRect(17, 27, 16, 31) // Body
    graphics.fillRect(12, 62, 6, 18) // Left leg
    graphics.fillRect(32, 62, 6, 18) // Right leg
    graphics.generateTexture('patroller', 50, 80)

    // COLLECTIBLES (GREEN = GOOD) ==================

    // Honeycomb (BRIGHT and OBVIOUS for testing)
    graphics.clear()
    graphics.fillStyle(0x00FF00) // Bright green background
    graphics.fillRect(0, 0, 32, 32)
    graphics.fillStyle(0xFFD700) // Golden honeycomb
    graphics.fillRect(4, 4, 24, 24)
    graphics.fillStyle(0xFF0000) // Red center for visibility
    graphics.fillCircle(16, 16, 8)
    graphics.generateTexture('sock', 32, 32) // Using 'sock' as honeycomb

    // Honey Jar (BRIGHT and OBVIOUS for testing)
    graphics.clear()
    graphics.fillStyle(0x0000FF) // Bright blue background
    graphics.fillRect(0, 0, 32, 32)
    graphics.fillStyle(0xFFD700) // Golden center
    graphics.fillRect(6, 6, 20, 20)
    graphics.generateTexture('underwear', 32, 32) // Using 'underwear' as honey jar

    // Super Honey (BRIGHT and OBVIOUS for testing)
    graphics.clear()
    graphics.fillStyle(0xFF00FF) // Bright magenta background
    graphics.fillRect(0, 0, 32, 32)
    graphics.fillStyle(0xFFD700) // Golden center
    graphics.fillCircle(16, 16, 12)
    graphics.generateTexture('key', 32, 32) // Using 'key' as super honey

    graphics.destroy()
  }

  create() {
    this.startTime = this.time.now
    
    // Create background
    this.createBackground()

    // Create player - positioned at bottom center of screen, in middle lane
    const playerX = this.getLaneX(1) // Middle lane (0, 1, 2)
    const playerY = GAME_CONFIG.GROUND_Y - 50 // Slightly above ground
    this.player = new Player(this, playerX, playerY)

    // Create groups
    this.obstacles = this.physics.add.group()
    this.collectibles = this.physics.add.group()

    // Set up input
    this.setupInput()

    // Set up collisions
    this.physics.add.overlap(this.player, this.obstacles, this.handleObstacleHit, undefined, this)
    this.physics.add.overlap(this.player, this.collectibles, this.handleCollectiblePickup, undefined, this)

    // Create UI
    this.createUI()

    // Start spawning
    this.startSpawning()
    
    // DEBUG: Create a test collectible directly in the visible area
    console.log('Creating debug test collectible...')
    const testCollectible = this.add.rectangle(200, 200, 64, 64, 0xFF0000) // Big red square
    testCollectible.setStrokeStyle(4, 0x00FF00) // Green border
    testCollectible.setDepth(100) // Make sure it's on top
    console.log('Test collectible created at 200, 200')
    
    // DEBUG: Log camera and world info
    console.log('Camera bounds:', this.cameras.main.getBounds())
    console.log('World bounds:', this.physics.world.bounds)
    console.log('Game config:', GAME_CONFIG)
  }

  private createBackground() {
    // Create endless runner background
    this.backgroundTiles = []
    
    // Sky
    this.add.rectangle(GAME_CONFIG.GAME_WIDTH / 2, GAME_CONFIG.GAME_HEIGHT / 2, GAME_CONFIG.GAME_WIDTH, GAME_CONFIG.GAME_HEIGHT, 0x87CEEB)
    
    // Ground/path at bottom
    const ground = this.add.rectangle(GAME_CONFIG.GAME_WIDTH / 2, GAME_CONFIG.GROUND_Y + 50, GAME_CONFIG.GAME_WIDTH, 100, 0x228B22)
    
    // Add lane dividers to show the 3 lanes clearly
    const laneWidth = GAME_CONFIG.GAME_WIDTH / 3
    for (let i = 1; i < 3; i++) {
      const divider = this.add.rectangle(laneWidth * i, GAME_CONFIG.GAME_HEIGHT / 2, 4, GAME_CONFIG.GAME_HEIGHT, 0xFFFFFF, 0.3)
      this.backgroundTiles.push(divider as any)
    }
    
    // Add some background elements that will scroll down
    for (let i = 0; i < 5; i++) {
      const x = Phaser.Math.Between(50, GAME_CONFIG.GAME_WIDTH - 50)
      const y = Phaser.Math.Between(-200, -50)
      const tree = this.add.rectangle(x, y, 20, 40, 0x006400, 0.3)
      this.backgroundTiles.push(tree as any)
    }
  }

  private setupInput() {
    this.cursors = this.input.keyboard!.createCursorKeys()
    this.wasdKeys = this.input.keyboard!.addKeys('W,S,A,D')

    // Touch/swipe input for mobile
    this.input.on('pointerdown', this.handlePointerDown, this)
    
    // Add swipe detection
    let startX = 0
    let startY = 0
    
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      startX = pointer.x
      startY = pointer.y
    })

    this.input.on('pointerup', (pointer: Phaser.Input.Pointer) => {
      const deltaX = pointer.x - startX
      const deltaY = pointer.y - startY
      const minSwipeDistance = 50

      if (Math.abs(deltaX) > Math.abs(deltaY)) {
        // Horizontal swipe
        if (Math.abs(deltaX) > minSwipeDistance) {
          if (deltaX > 0) {
            this.player.moveRight()
          } else {
            this.player.moveLeft()
          }
        }
      } else {
        // Vertical swipe
        if (Math.abs(deltaY) > minSwipeDistance) {
          if (deltaY < 0) {
            this.player.jump()
          } else {
            this.player.slide()
          }
        }
      }
    })
  }

  private handlePointerDown() {
    // Simple tap to jump for mobile
    this.player.jump()
  }

  private createUI() {
    this.scoreText = this.add.text(20, 20, 'Score: 0', {
      fontSize: '24px',
      color: '#ffffff',
      stroke: '#000000',
      strokeThickness: 2
    })

    this.distanceText = this.add.text(20, 50, 'Distance: 0m', {
      fontSize: '18px',
      color: '#ffffff',
      stroke: '#000000',
      strokeThickness: 2
    })

    this.collectibleText = this.add.text(20, 80, 'Items: 0', {
      fontSize: '18px',
      color: '#ffffff',
      stroke: '#000000',
      strokeThickness: 2
    })

    this.speedText = this.add.text(GAME_CONFIG.GAME_WIDTH - 200, 20, 'Speed: 1.0x', {
      fontSize: '18px',
      color: '#ffffff',
      stroke: '#000000',
      strokeThickness: 2
    })

    // Add instruction text
    this.add.text(GAME_CONFIG.GAME_WIDTH / 2, 60, 'AVOID RED (obstacles) • COLLECT GREEN (honey items)', {
      fontSize: '16px',
      color: '#FFFF00',
      stroke: '#000000',
      strokeThickness: 2
    }).setOrigin(0.5)

    // Removed pause button as requested
  }

  private startSpawning() {
    // Spawn obstacles regularly
    this.time.addEvent({
      delay: 1500, // Every 1.5 seconds
      callback: this.spawnObstacle,
      callbackScope: this,
      loop: true
    })

    // Spawn collectibles more frequently
    this.time.addEvent({
      delay: 1000, // Every 1 second - more frequent for better collection
      callback: this.spawnCollectible,
      callbackScope: this,
      loop: true
    })

    console.log('Started spawning obstacles and collectibles')
  }

  private spawnObstacle() {
    if (this.isGameOver) return

    const lane = Phaser.Math.Between(0, GAME_CONFIG.LANE_COUNT - 1)
    const x = this.getLaneX(lane)
    const y = -50 // Spawn above screen
    const type = Obstacle.getRandomType()

    const obstacle = new Obstacle(this, x, y, type)
    this.obstacles.add(obstacle)
  }

  private spawnCollectible() {
    if (this.isGameOver) return

    const lane = Phaser.Math.Between(0, GAME_CONFIG.LANE_COUNT - 1)
    const x = this.getLaneX(lane)
    const y = 10 // Spawn at top of screen
    const type = Collectible.getRandomType()

    console.log(`Spawning collectible: ${type} at lane ${lane}, position (${x}, ${y})`)
    
    // DEBUG: Create a simple physics-enabled collectible
    const simpleCollectible = this.add.rectangle(x, y, 32, 32, 0x00FF00) // Green square
    simpleCollectible.setStrokeStyle(2, 0xFFFF00) // Yellow border
    this.physics.add.existing(simpleCollectible) // Add physics body
    console.log(`Created simple physics collectible at ${x}, ${y}`)
    
    // Add to collectibles group so it can be collected
    this.collectibles.add(simpleCollectible)
    
    // Store simple collectibles so we can move them in the main loop
    if (!this.simpleCollectibles) {
      this.simpleCollectibles = []
    }
    this.simpleCollectibles.push(simpleCollectible)
    
    // Also try the original Collectible class - same X position as simple collectible
    const collectible = new Collectible(this, x, y, type)
    this.collectibles.add(collectible)
    
    // Debug: Let's see how many collectibles we have
    console.log(`Total collectibles in scene: ${this.collectibles.children.size}`)
  }

  private handleObstacleHit(player: any, obstacle: any) {
    if (this.isGameOver) return
    
    this.gameOver()
  }

  private handleCollectiblePickup(player: any, collectible: any) {
    console.log('🎉 COLLECTIBLE PICKED UP!', {
      playerPos: { x: player.x, y: player.y },
      collectiblePos: { x: collectible.x, y: collectible.y },
      type: collectible.collectibleType || 'simple_debug'
    })
    
    this.collectibleCount++
    
    // Check if it's a Collectible class object or simple debug collectible
    if (collectible.getPoints && typeof collectible.getPoints === 'function') {
      // It's a proper Collectible object
      const collectibleObj = collectible as Collectible
      this.score += collectibleObj.getPoints()
      collectibleObj.collect()
    } else {
      // It's a simple debug collectible
      this.score += 250 // Default points
      collectible.destroy() // Simple destroy
      console.log('🟢 Simple collectible collected!')
    }
  }

  private gameOver() {
    this.isGameOver = true
    
    const finalStats: GameStats = {
      score: Math.min(this.score, GAME_CONFIG.SCORE_CAP_PER_RUN),
      distance: this.distance,
      collectibles: this.collectibleCount,
      durationMs: this.time.now - this.startTime
    }

    // TODO: Send stats to parent component/API
    console.log('Game Over!', finalStats)
    
    // Show game over screen
    this.showGameOverScreen(finalStats)
  }

  private showGameOverScreen(stats: GameStats) {
    // Create game over overlay
    const overlay = this.add.rectangle(GAME_CONFIG.GAME_WIDTH / 2, GAME_CONFIG.GAME_HEIGHT / 2, GAME_CONFIG.GAME_WIDTH, GAME_CONFIG.GAME_HEIGHT, 0x000000, 0.7)
    
    this.add.text(GAME_CONFIG.GAME_WIDTH / 2, GAME_CONFIG.GAME_HEIGHT / 2 - 100, 'Game Over!', {
      fontSize: '48px',
      color: '#ff0000',
      stroke: '#000000',
      strokeThickness: 4
    }).setOrigin(0.5)

    this.add.text(GAME_CONFIG.GAME_WIDTH / 2, GAME_CONFIG.GAME_HEIGHT / 2 - 20, `Final Score: ${stats.score}`, {
      fontSize: '24px',
      color: '#ffffff'
    }).setOrigin(0.5)

    this.add.text(GAME_CONFIG.GAME_WIDTH / 2, GAME_CONFIG.GAME_HEIGHT / 2 + 10, `Distance: ${Math.floor(stats.distance)}m`, {
      fontSize: '18px',
      color: '#ffffff'
    }).setOrigin(0.5)

    this.add.text(GAME_CONFIG.GAME_WIDTH / 2, GAME_CONFIG.GAME_HEIGHT / 2 + 40, `Items Collected: ${stats.collectibles}`, {
      fontSize: '18px',
      color: '#ffffff'
    }).setOrigin(0.5)

    const restartButton = this.add.text(GAME_CONFIG.GAME_WIDTH / 2, GAME_CONFIG.GAME_HEIGHT / 2 + 100, 'Play Again', {
      fontSize: '24px',
      color: '#ffffff',
      backgroundColor: '#228B22',
      padding: { x: 20, y: 10 }
    }).setOrigin(0.5).setInteractive()

    restartButton.on('pointerdown', () => {
      // Better restart method
      console.log('Restarting game...')
      
      // Stop all timers and tweens
      this.time.removeAllEvents()
      this.tweens.killAll()
      
      // Clear all game objects
      this.obstacles.clear(true, true)
      this.collectibles.clear(true, true)
      
      // Reset game state
      this.isGameOver = false
      this.score = 0
      this.distance = 0
      this.collectibleCount = 0
      this.gameSpeed = GAME_CONFIG.INITIAL_SPEED
      this.startTime = this.time.now
      this.lastSpeedIncrease = 0
      this.lastComboTime = 0
      
      // Restart the scene
      this.scene.restart()
    })
  }

  update() {
    if (this.isGameOver) return

    // Update player
    this.player.update()

    // Handle input
    this.handleInput()

    // Update game speed
    this.updateGameSpeed()

    // Update score and distance
    this.updateScore()

    // Update obstacles and collectibles using their own update methods
    this.obstacles.children.entries.forEach((obstacle) => {
      (obstacle as Obstacle).update(this.gameSpeed)
    })

    this.collectibles.children.entries.forEach((collectible, index) => {
      const sprite = collectible as Phaser.Physics.Arcade.Sprite
      const oldY = sprite.y
      
      // Force movement directly - bypass the update method for now
      sprite.y += 5 // Move down 5 pixels per frame
      
      // Log movement every 50 pixels
      if (Math.floor(oldY / 50) !== Math.floor(sprite.y / 50)) {
        console.log(`🍯 Collectible ${index} moving: y=${sprite.y.toFixed(0)}, x=${sprite.x.toFixed(0)}, visible=${sprite.visible}`)
      }
      
      // Remove when off screen
      if (sprite.y > 650) {
        console.log(`🗑️ Collectible ${index} destroyed at y=${sprite.y}`)
        sprite.destroy()
      }
      
      // Also call the original update method
      (collectible as Collectible).update(this.gameSpeed)
    })

    // Update simple debug collectibles
    for (let i = this.simpleCollectibles.length - 1; i >= 0; i--) {
      const simple = this.simpleCollectibles[i]
      const oldY = simple.y
      simple.y += 5 // Move down faster
      
      // Log movement every 50 pixels
      if (Math.floor(oldY / 50) !== Math.floor(simple.y / 50)) {
        console.log(`🟢 Simple collectible ${i} moving: y=${simple.y.toFixed(0)}, x=${simple.x.toFixed(0)}`)
      }
      
      if (simple.y > 650) {
        console.log(`🗑️ Simple collectible ${i} destroyed at y=${simple.y}`)
        simple.destroy()
        this.simpleCollectibles.splice(i, 1)
      }
    }

    // Update background
    this.updateBackground()

    // Update UI
    this.updateUI()
  }

  private handleInput() {
    // Keyboard input
    if (Phaser.Input.Keyboard.JustDown(this.cursors.left!) || Phaser.Input.Keyboard.JustDown(this.wasdKeys.A)) {
      this.player.moveLeft()
    }
    
    if (Phaser.Input.Keyboard.JustDown(this.cursors.right!) || Phaser.Input.Keyboard.JustDown(this.wasdKeys.D)) {
      this.player.moveRight()
    }
    
    if (Phaser.Input.Keyboard.JustDown(this.cursors.up!) || Phaser.Input.Keyboard.JustDown(this.wasdKeys.W)) {
      this.player.jump()
    }
    
    if (Phaser.Input.Keyboard.JustDown(this.cursors.down!) || Phaser.Input.Keyboard.JustDown(this.wasdKeys.S)) {
      this.player.slide()
    }
  }

  private updateGameSpeed() {
    const currentTime = this.time.now
    const timeSinceStart = currentTime - this.startTime

    if (timeSinceStart - this.lastSpeedIncrease > GAME_CONFIG.SPEED_INCREASE_INTERVAL) {
      const oldSpeed = this.gameSpeed
      this.gameSpeed = Math.min(this.gameSpeed * (1 + GAME_CONFIG.SPEED_INCREASE_AMOUNT), GAME_CONFIG.MAX_SPEED)
      this.lastSpeedIncrease = timeSinceStart
      
      // Visual feedback when speed increases
      if (this.gameSpeed > oldSpeed) {
        console.log(`Speed increased! New speed: ${this.gameSpeed.toFixed(0)}`)
        
        // Flash the screen briefly to indicate speed increase
        const flash = this.add.rectangle(GAME_CONFIG.GAME_WIDTH / 2, GAME_CONFIG.GAME_HEIGHT / 2, GAME_CONFIG.GAME_WIDTH, GAME_CONFIG.GAME_HEIGHT, 0xFFFFFF, 0.3)
        this.tweens.add({
          targets: flash,
          alpha: 0,
          duration: 200,
          onComplete: () => flash.destroy()
        })
        
        // Show speed up text
        const speedText = this.add.text(GAME_CONFIG.GAME_WIDTH / 2, GAME_CONFIG.GAME_HEIGHT / 2, 'SPEED UP!', {
          fontSize: '32px',
          color: '#ff0000',
          fontStyle: 'bold'
        }).setOrigin(0.5)
        
        this.tweens.add({
          targets: speedText,
          y: speedText.y - 50,
          alpha: 0,
          duration: 1500,
          onComplete: () => speedText.destroy()
        })
      }
    }
  }

  private updateScore() {
    // Distance-based scoring
    this.distance += (this.gameSpeed * (1/60)) / 10 // Convert to meters
    this.score = Math.floor(this.distance * GAME_CONFIG.DISTANCE_MULTIPLIER)

    // Combo bonus for surviving
    const currentTime = this.time.now
    if (currentTime - this.lastComboTime > GAME_CONFIG.COMBO_INTERVAL) {
      this.score += GAME_CONFIG.COMBO_BONUS
      this.lastComboTime = currentTime
    }
  }

  private updateBackground() {
    // Scroll background elements downward
    this.backgroundTiles.forEach((tile) => {
      tile.y += (this.gameSpeed * (1/60)) * 0.3 // Slower parallax for background
      if (tile.y > GAME_CONFIG.GAME_HEIGHT + 50) {
        // Reset to top with new random position
        tile.y = -50
        if (tile.width === 20) { // If it's a tree, randomize X position
          tile.x = Phaser.Math.Between(50, GAME_CONFIG.GAME_WIDTH - 50)
        }
      }
    })
  }

  private updateUI() {
    this.scoreText.setText(`Score: ${this.score}`)
    this.distanceText.setText(`Distance: ${Math.floor(this.distance)}m`)
    this.collectibleText.setText(`Items: ${this.collectibleCount}`)
    this.speedText.setText(`Speed: ${(this.gameSpeed / GAME_CONFIG.INITIAL_SPEED).toFixed(1)}x`)
    
    // DEBUG: Show player position and nearby collectibles every second
    if (Math.floor(this.time.now / 1000) !== Math.floor((this.time.now - 16) / 1000)) {
      console.log(`🐻 Player position: x=${this.player.x.toFixed(0)}, y=${this.player.y.toFixed(0)}, lane=${this.player.getCurrentLane()}`)
      
      // Check for nearby collectibles
      this.collectibles.children.entries.forEach((collectible, index) => {
        const sprite = collectible as Phaser.Physics.Arcade.Sprite
        const distance = Phaser.Math.Distance.Between(this.player.x, this.player.y, sprite.x, sprite.y)
        if (distance < 100) {
          console.log(`🔍 Nearby collectible ${index}: x=${sprite.x.toFixed(0)}, y=${sprite.y.toFixed(0)}, distance=${distance.toFixed(0)}`)
        }
      })
    }
  }

  private getLaneX(lane: number): number {
    // Calculate X position for each lane (0, 1, 2)
    const gameWidth = GAME_CONFIG.GAME_WIDTH
    const laneWidth = gameWidth / GAME_CONFIG.LANE_COUNT
    return laneWidth * lane + laneWidth / 2
  }

  public getGameStats(): GameStats {
    return {
      score: Math.min(this.score, GAME_CONFIG.SCORE_CAP_PER_RUN),
      distance: this.distance,
      collectibles: this.collectibleCount,
      durationMs: this.time.now - this.startTime
    }
  }
}
