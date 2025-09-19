import { NextRequest, NextResponse } from 'next/server'

// Mock data for now - will be replaced with actual database queries
const mockProgress = {
  total: 25000,
  tier: 0,
  nextThreshold: 100000,
  percentToNext: 25
}

export async function GET(request: NextRequest) {
  try {
    // TODO: Replace with actual Prisma query
    // const progress = await prisma.crowdProgress.findFirst({
    //   where: { id: 1 }
    // })
    
    return NextResponse.json({
      success: true,
      data: mockProgress
    })
  } catch (error) {
    console.error('Error fetching progress:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch progress' },
      { status: 500 }
    )
  }
}
