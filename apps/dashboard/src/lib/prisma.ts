import { PrismaClient } from '../generated/client_v2/index.js'
import * as dotenv from 'dotenv'

dotenv.config()

const prismaClientSingleton = () => {
    return new PrismaClient()
}

declare global {
    var prisma_dashboard_v2: undefined | ReturnType<typeof prismaClientSingleton>
}

const prisma = globalThis.prisma_dashboard_v2 ?? prismaClientSingleton()

export default prisma

if (process.env.NODE_ENV !== 'production') globalThis.prisma_dashboard_v2 = prisma
