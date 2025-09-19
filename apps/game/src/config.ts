export const GAME_CONFIG = {
  // Game dimensions
  GAME_WIDTH: 800,
  GAME_HEIGHT: 600,
  
  // Lane configuration
  LANE_COUNT: 3,
  LANE_WIDTH: 200,
  LANE_Y: 450,
  
  // Player settings
  PLAYER_SPEED: 300,
  PLAYER_JUMP_VELOCITY: -500,
  PLAYER_SIZE: 64,
  
  // Game mechanics
  INITIAL_SPEED: 200,
  MAX_SPEED: 800,
  SPEED_INCREASE_INTERVAL: 5000, // 5 seconds (much faster)
  SPEED_INCREASE_AMOUNT: 0.15, // 15% increase (much more aggressive)
  
  // Scoring
  DISTANCE_MULTIPLIER: 1.0,
  COLLECTIBLE_POINTS: 250,
  COMBO_BONUS: 50,
  COMBO_INTERVAL: 10000, // 10 seconds
  SCORE_CAP_PER_RUN: 50000,
  
  // Obstacles
  OBSTACLE_SPAWN_DISTANCE: 300,
  MIN_OBSTACLE_GAP: 200,
  
  // Collectibles
  COLLECTIBLE_SPAWN_CHANCE: 0.3,
  
  // Physics
  GRAVITY: 800,
  GROUND_Y: 500,
}
