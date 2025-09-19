# Bear Game - Crowd Unlock Speakeasy Challenge

A browser-based, mobile-first endless runner featuring a mischievous bear racing through a forest speakeasy path. Community gameplay adds points to a shared progress bar that unlocks tiered site-wide discounts and freebies on specific calendar dates.

## 🎮 Game Features

- **3-lane endless runner** with bear character
- **Mobile-first design** with swipe controls
- **Community progress system** - every run contributes to shared goals
- **Tier-based rewards** that unlock for all players
- **Email verification** for score posting and reward claiming
- **Real-time leaderboard** and progress tracking
- **Anti-cheat validation** with score caps and session verification

## 🏗️ Tech Stack

- **Frontend**: Next.js 14 with App Router, TypeScript, Tailwind CSS
- **Game Engine**: Phaser 3 for the endless runner
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth with passwordless email
- **Real-time**: Socket.IO for live progress updates
- **Email**: AWS SES or Klaviyo integration
- **Rewards**: Shopify Admin API for discount codes

## 📁 Project Structure

```
bear-game/
├── apps/
│   ├── web/           # Next.js web application
│   └── game/          # Phaser 3 game engine
├── packages/
│   ├── ui/            # Shared UI components
│   ├── types/         # TypeScript type definitions
│   └── config/        # Shared configuration
└── todo.txt          # Original specification document
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm
- PostgreSQL database

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd bear-game
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   # Copy example environment file
   cp apps/web/.env.example apps/web/.env.local
   
   # Edit the file with your actual values
   # At minimum, set DATABASE_URL and NEXTAUTH_SECRET
   ```

4. **Set up the database**
   ```bash
   cd apps/web
   npx prisma generate
   npx prisma db push
   npx prisma db seed
   ```

5. **Start development servers**
   ```bash
   # From root directory
   pnpm dev
   ```

The application will be available at `http://localhost:3000`

## 🎯 Core Game Mechanics

### Scoring System
- **Distance**: 1 point per meter traveled
- **Collectibles**: 250 points per item (socks, underwear, keys)
- **Combo Bonus**: 50 points every 10 seconds survived
- **Score Cap**: 50,000 points per run (anti-farming measure)

### Community Progress
- Each valid game session contributes to global progress
- Only verified email addresses can post scores
- Progress unlocks reward tiers for all players

### Reward Tiers
1. **Tier 1 (100k pts)**: 15% off + free socks
2. **Tier 2 (300k pts)**: 20% off + free underwear  
3. **Tier 3 (500k pts)**: 30% off sitewide
4. **Tier 4 (1M pts)**: 40% off sitewide

## 🎮 Controls

### Desktop
- **A/D** or **←/→**: Change lanes
- **W** or **↑**: Jump
- **S** or **↓**: Slide

### Mobile
- **Swipe left/right**: Change lanes
- **Swipe up**: Jump
- **Swipe down**: Slide
- **Tap**: Quick jump

## 🛠️ Development

### Available Scripts

```bash
# Development
pnpm dev          # Start all apps in development mode
pnpm build        # Build all apps for production
pnpm lint         # Run linting across all packages
pnpm type-check   # Run TypeScript checks

# Database
pnpm db:generate  # Generate Prisma client
pnpm db:push      # Push schema changes to database
pnpm db:seed      # Seed database with initial data
```

### Architecture

- **Monorepo**: Turborepo for efficient builds and caching
- **Game Integration**: Phaser 3 game wrapped in React component
- **Real-time Updates**: WebSocket connections for live progress
- **Anti-cheat**: Server-side validation with session tokens

## 🔧 Configuration

Key configuration files:
- `apps/game/src/config.ts` - Game mechanics and balance
- `apps/web/prisma/schema.prisma` - Database schema
- `turbo.json` - Build pipeline configuration

## 📊 Analytics Events

Core events tracked:
- `page_view`, `email_request`, `email_verify_success`
- `game_start`, `game_end`, `score_submit_success`
- `reward_claim`, `leaderboard_view`

## 🚀 Deployment

### Environment Variables Required

```env
DATABASE_URL=          # PostgreSQL connection string
NEXTAUTH_SECRET=       # Random string for session encryption
AWS_ACCESS_KEY_ID=     # For SES email sending
AWS_SECRET_ACCESS_KEY= # For SES email sending
SHOPIFY_ADMIN_ACCESS_TOKEN= # For discount code generation
```

### Build & Deploy

```bash
# Build all applications
pnpm build

# The web app builds to apps/web/.next/
# Deploy to your preferred hosting platform
```

## 🎨 Customization

### Game Balance
Edit `apps/game/src/config.ts` to adjust:
- Speed curves and difficulty
- Scoring multipliers
- Obstacle spawn rates
- Collectible values

### Visual Theme
The game uses a forest speakeasy theme with:
- Forest greens (`#1e421e` to `#2d7d2d`)
- Warm ambers (`#f59e0b` to `#fbbf24`) 
- Neon accents (`#0ea5e9`)

## 🐛 Troubleshooting

### Common Issues

1. **Game not loading**: Check browser console for Phaser errors
2. **Database connection**: Verify DATABASE_URL format
3. **Email not sending**: Check AWS SES configuration and sender verification

### Debug Mode

Set `NODE_ENV=development` to enable:
- Phaser debug physics rendering
- Detailed error logging
- Hot reload for game assets

## 📄 License

This project is private and proprietary. See the original specification in `todo.txt` for full requirements and implementation details.

---

Built with ❤️ for the crowd unlock speakeasy challenge!
