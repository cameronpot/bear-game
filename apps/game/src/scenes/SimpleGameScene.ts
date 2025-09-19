import * as Phaser from 'phaser'

export class SimpleGameScene extends Phaser.Scene {
  private player!: Phaser.GameObjects.Rectangle
  private score: number = 0
  private scoreText!: Phaser.GameObjects.Text

  constructor() {
    super({ key: 'SimpleGameScene' })
  }

  create() {
    console.log('SimpleGameScene created!')
    
    // Create background
    this.add.rectangle(400, 300, 800, 600, 0x87CEEB)
    
    // Create ground
    this.add.rectangle(400, 550, 800, 100, 0x228B22)
    
    // Create simple player (brown rectangle)
    this.player = this.add.rectangle(150, 500, 64, 64, 0x8B4513)
    
    // Create score text
    this.scoreText = this.add.text(20, 20, 'Score: 0', {
      fontSize: '24px',
      color: '#ffffff'
    })
    
    // Create simple instructions
    this.add.text(400, 100, 'Simple Bear Game Working!', {
      fontSize: '32px',
      color: '#ffffff'
    }).setOrigin(0.5)
    
    this.add.text(400, 150, 'Use WASD or Arrow Keys', {
      fontSize: '18px',
      color: '#ffffff'
    }).setOrigin(0.5)
    
    // Set up input
    this.setupInput()
    
    // Start simple gameplay
    this.time.addEvent({
      delay: 100,
      callback: this.updateScore,
      callbackScope: this,
      loop: true
    })
    
    console.log('SimpleGameScene setup complete!')
  }

  private setupInput() {
    const cursors = this.input.keyboard!.createCursorKeys()
    const wasdKeys = this.input.keyboard!.addKeys('W,S,A,D')
    
    // Simple movement
    this.input.keyboard!.on('keydown-LEFT', () => {
      this.player.x = Math.max(64, this.player.x - 50)
    })
    
    this.input.keyboard!.on('keydown-RIGHT', () => {
      this.player.x = Math.min(736, this.player.x + 50)
    })
    
    this.input.keyboard!.on('keydown-A', () => {
      this.player.x = Math.max(64, this.player.x - 50)
    })
    
    this.input.keyboard!.on('keydown-D', () => {
      this.player.x = Math.min(736, this.player.x + 50)
    })
  }

  private updateScore() {
    this.score += 1
    this.scoreText.setText(`Score: ${this.score}`)
  }
}
