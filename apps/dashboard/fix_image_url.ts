
import { PrismaClient } from './src/generated/client_v2'

const prisma = new PrismaClient()

async function main() {
    try {
        const trips = await prisma.trip.findMany({
            where: {
                image: {
                    contains: 'chttps'
                }
            }
        })

        console.log('Found malformed trips:', trips.length)

        for (const trip of trips) {
            if (trip.image) {
                // Fix the URL by removing the duplicate protocol/domain part
                // Assuming it looks like https://images.unsplash.chttps://unsplash.com/...
                // We want to keep the last valid part or just clean it up.
                // Let's try to extract the valid unsplash URL.
                const match = trip.image.match(/(https:\/\/images\.unsplash\.com\/photo-[^?]+)/)
                let newImage = trip.image;

                if (match) {
                    // If we find a valid unsplash pattern, use it + params
                    const parts = trip.image.split('?');
                    if (parts.length > 1) {
                        newImage = `${match[1]}?${parts[1]}`
                    } else {
                        newImage = match[1]
                    }
                } else {
                    // Fallback: simple replace if it's just a double paste prefix
                    newImage = trip.image.replace('https://images.unsplash.chttps://', 'https://')
                }

                console.log(`Fixing trip ${trip.id}:`)
                console.log(`  Old: ${trip.image}`)
                console.log(`  New: ${newImage}`)

                await prisma.trip.update({
                    where: { id: trip.id },
                    data: { image: newImage }
                })
            }
        }
    } catch (e) {
        console.error(e)
    } finally {
        await prisma.$disconnect()
    }
}

main()
