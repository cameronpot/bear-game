import { NextRequest, NextResponse } from 'next/server'

interface GameSubmission {
  sessionNonce: string
  score: number
  distance: number
  collectibles: number
  durationMs: number
  clientHash?: string
}

export async function POST(request: NextRequest) {
  try {
    const body: GameSubmission = await request.json()
    
    // Validate required fields
    if (!body.sessionNonce || typeof body.score !== 'number') {
      return NextResponse.json(
        { success: false, error: 'Invalid submission data' },
        { status: 400 }
      )
    }
    
    // TODO: Validate session nonce
    // const session = await redis.get(`game_session:${body.sessionNonce}`)
    // if (!session) {
    //   return NextResponse.json(
    //     { success: false, error: 'Invalid or expired session' },
    //     { status: 401 }
    //   )
    // }
    
    // Anti-cheat validation
    const validationResult = validateGameStats(body)
    if (!validationResult.valid) {
      console.warn('Suspicious game submission:', validationResult.reason, body)
      return NextResponse.json(
        { success: false, error: 'Submission failed validation' },
        { status: 422 }
      )
    }
    
    // Cap the score
    const cappedScore = Math.min(body.score, 50000)
    
    // TODO: Save to database and update progress
    // await prisma.score.create({
    //   data: {
    //     userId: session.userId,
    //     value: cappedScore,
    //     distance: body.distance,
    //     collectibles: body.collectibles,
    //     durationMs: body.durationMs
    //   }
    // })
    
    // TODO: Update crowd progress
    // await updateCrowdProgress(cappedScore)
    
    console.log('Game submission accepted:', {
      score: cappedScore,
      distance: body.distance,
      collectibles: body.collectibles,
      duration: body.durationMs
    })
    
    return NextResponse.json({
      success: true,
      data: {
        scoreAccepted: cappedScore,
        contributedPoints: cappedScore,
        message: 'Score submitted successfully!'
      }
    })
  } catch (error) {
    console.error('Error submitting game score:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to submit score' },
      { status: 500 }
    )
  }
}

function validateGameStats(stats: GameSubmission): { valid: boolean; reason?: string } {
  const { score, distance, collectibles, durationMs } = stats
  
  // Basic sanity checks
  if (score < 0 || distance < 0 || collectibles < 0 || durationMs < 1000) {
    return { valid: false, reason: 'Invalid negative values or too short duration' }
  }
  
  // Check if score is reasonable based on distance and collectibles
  const expectedMinScore = Math.floor(distance * 0.8) // Allow some variance
  const expectedMaxScore = Math.floor(distance * 1.5) + (collectibles * 300) // With bonus
  
  if (score < expectedMinScore || score > expectedMaxScore) {
    return { valid: false, reason: 'Score doesn\'t match distance/collectibles' }
  }
  
  // Check duration vs distance (rough speed check)
  const averageSpeed = distance / (durationMs / 1000) // meters per second
  if (averageSpeed < 3 || averageSpeed > 15) { // Reasonable speed range
    return { valid: false, reason: 'Unrealistic average speed' }
  }
  
  // Check collectibles vs distance ratio
  const collectibleRate = collectibles / Math.max(distance, 1)
  if (collectibleRate > 0.1) { // Max 1 collectible per 10 meters
    return { valid: false, reason: 'Too many collectibles for distance' }
  }
  
  return { valid: true }
}
