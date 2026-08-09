
import { PrismaClient } from './src/generated/client_v2'

const prisma = new PrismaClient()

async function main() {
    try {
        const trips = await prisma.trip.findMany()
        console.log('Current trips:', trips.map((t: any) => ({ id: t.id, title: t.title })))
    } catch (e) {
        console.error(e)
    } finally {
        await prisma.$disconnect()
    }
}

main()
