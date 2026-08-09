
import { PrismaClient } from './src/generated/client_v2'

const prisma = new PrismaClient()

async function main() {
    try {
        // Find trips with 'unsplash.com/photos' which is the page URL, not image URL
        const trips = await prisma.trip.findMany({
            where: {
                image: {
                    contains: 'unsplash.com/photos'
                }
            }
        })

        console.log('Found trips with page URLs:', trips.length)

        for (const trip of trips) {
            if (trip.image) {
                // Extract the photo ID. 
                // Pattern: .../photo-[ID]...
                const match = trip.image.match(/photo-([0-9a-f-]+)/)

                if (match) {
                    // Reconstruct the valid CDN URL
                    // Keep the query params if they exist
                    const queryParams = trip.image.split('?')[1] || 'ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                    const newImage = `https://images.unsplash.com/photo-${match[1]}?${queryParams}`

                    console.log(`Refixing trip ${trip.id}:`)
                    console.log(`  Old: ${trip.image}`)
                    console.log(`  New: ${newImage}`)

                    await prisma.trip.update({
                        where: { id: trip.id },
                        data: { image: newImage }
                    })
                } else {
                    console.log(`Could not extract photo ID from: ${trip.image}`)
                }
            }
        }
    } catch (e) {
        console.error(e)
    } finally {
        await prisma.$disconnect()
    }
}

main()
