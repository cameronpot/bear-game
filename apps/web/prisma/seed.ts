import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Seed reward tiers
  const tiers = [
    {
      id: 1,
      threshold: BigInt(100000),
      label: '15% off + free socks',
      discountPct: 15,
      freebies: 'free socks',
    },
    {
      id: 2,
      threshold: BigInt(300000),
      label: '20% off + free underwear',
      discountPct: 20,
      freebies: 'free underwear',
    },
    {
      id: 3,
      threshold: BigInt(500000),
      label: '30% off sitewide',
      discountPct: 30,
      freebies: '',
    },
    {
      id: 4,
      threshold: BigInt(1000000),
      label: '40% off sitewide',
      discountPct: 40,
      freebies: '',
    },
  ]

  for (const tier of tiers) {
    await prisma.rewardTier.upsert({
      where: { id: tier.id },
      update: tier,
      create: tier,
    })
  }

  // Initialize crowd progress
  await prisma.crowdProgress.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      total: BigInt(0),
      tier: 0,
    },
  })

  console.log('Database seeded successfully')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
