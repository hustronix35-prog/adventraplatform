
import { PrismaClient } from './src/generated/client_v2'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
    console.log("Checking for user: admin@adventra.com");
    const organizer = await prisma.organizer.findUnique({
        where: {
            email: 'admin@adventra.com'
        }
    })

    if (!organizer) {
        console.log("Organizer NOT FOUND in database.");
        return;
    }

    console.log("Organizer FOUND:", organizer.email);
    console.log("Stored Password Hash:", organizer.password);

    const isMatch = await bcrypt.compare('password123', organizer.password);
    console.log("Password 'password123' match result:", isMatch);
}

main()
    .catch((e: any) => console.error(e))
    .finally(async () => await prisma.$disconnect())
