import { PrismaClient } from './src/generated/client_v2'
import * as bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
    console.log('Start seeding...')

    // 1. Create or get Organizer (Admin)
    const organizerEmail = 'admin@adventra.com'
    const organizerPassword = await bcrypt.hash('password123', 10)

    const organizer = await prisma.organizer.upsert({
        where: { email: organizerEmail },
        update: {},
        create: {
            email: organizerEmail,
            name: 'Adventra Admin',
            password: organizerPassword,
            image: 'https://ui-avatars.com/api/?name=Admin&background=0D8ABC&color=fff',
            bio: 'Official Adventra Organizer',
        },
    })
    console.log(`Created/Found Organizer: ${organizer.email}`)

    // 2. Create or get Users
    const usersData = [
        { email: 'user@example.com', name: 'John Doe', image: 'https://ui-avatars.com/api/?name=John+Doe&background=random' },
        { email: 'alice@example.com', name: 'Alice Freeman', image: 'https://ui-avatars.com/api/?name=Alice+Freeman&background=random' },
        { email: 'evan@example.com', name: 'Evan Wright', image: 'https://ui-avatars.com/api/?name=Evan+Wright&background=random' },
        { email: 'bob@example.com', name: 'Bob Smith', image: 'https://ui-avatars.com/api/?name=Bob+Smith&background=random' },
    ]

    const users = []
    for (const u of usersData) {
        const password = await bcrypt.hash('password123', 10)
        const user = await prisma.user.upsert({
            where: { email: u.email },
            update: {},
            create: {
                email: u.email,
                name: u.name,
                password: password,
                image: u.image,
            },
        })
        users.push(user)
        console.log(`Created/Found User: ${user.email}`)
    }

    const mainUser = users[0] // John Doe
    const alice = users[1]

    // 3. Create a Trip (for Community)
    const trip = await prisma.trip.create({
        data: {
            title: 'Everest Base Camp Trek',
            description: 'A thrilling journey to the base of the world\'s highest mountain.',
            location: 'Nepal',
            price: 1500,
            duration: '14 Days',
            image: 'https://images.unsplash.com/photo-1533130061792-649d45df8dd5?auto=format&fit=crop&q=80',
            status: 'active',
            startDate: new Date('2024-04-01'),
            endDate: new Date('2024-04-14'),
            creator: {
                connect: { id: mainUser.id }
            }
        }
    })
    console.log(`Created Trip: ${trip.title}`)

    // 4. Create Direct Messages (Organizer <-> User)
    const directMessages = [
        {
            content: 'Hi, I have a question about the Everest trek.',
            sender: 'USER',
            userId: mainUser.id,
            organizerId: organizer.id,
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
        },
        {
            content: 'Sure, John! What would you like to know?',
            sender: 'ORGANIZER',
            userId: mainUser.id,
            organizerId: organizer.id,
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 1.9), // 1.9 hours ago
        },
        {
            content: 'Is the gear provided?',
            sender: 'USER',
            userId: mainUser.id,
            organizerId: organizer.id,
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 1.8), // 1.8 hours ago
        }
    ]

    for (const msg of directMessages) {
        await prisma.message.create({ data: msg })
    }
    console.log('Created Direct Messages (Organizer <-> User)')

    // 5. Create User-to-User Messages (John <-> Alice)
    const userMessages = [
        {
            content: 'Hey Alice, are you going on the Everest trip?',
            sender: 'USER',
            userId: mainUser.id, // Sender
            recipientId: alice.id, // Recipient
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5),
        },
        {
            content: 'Yes, I am! Super excited.',
            sender: 'USER',
            userId: alice.id, // Sender
            recipientId: mainUser.id, // Recipient
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 4.9),
        }
    ]

    for (const msg of userMessages) {
        await prisma.message.create({ data: msg })
    }
    console.log('Created User-to-User Messages')

    // 6. Create Community Messages (Trip Channel)
    const communityMessages = [
        {
            content: 'Hey everyone! Who is excited for the trip?',
            sender: 'ORGANIZER',
            organizerId: organizer.id,
            tripId: trip.id,
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
        },
        {
            content: 'I can\'t wait! Just bought my boots.',
            sender: 'USER',
            userId: mainUser.id,
            organizerId: organizer.id,
            tripId: trip.id,
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 23), // 23 hours ago
        }
    ]

    for (const msg of communityMessages) {
        await prisma.message.create({ data: msg })
    }
    console.log('Created Community Messages')

    // 7. Create Circles (Communities)
    const circlesData = [
        {
            name: 'Hiking Enthusiasts',
            description: 'A community for those who love to hike and explore nature.',
            image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&q=80',
            ownerId: mainUser.id
        },
        {
            name: 'Mountain Bikers',
            description: 'Shredding trails and conquering peaks on two wheels.',
            image: 'https://images.unsplash.com/photo-1544182381-7cbbb271f3bc?auto=format&fit=crop&q=80',
            ownerId: alice.id
        },
        {
            name: 'Photography Lovers',
            description: 'Capturing the beauty of the world, one shot at a time.',
            image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80',
            ownerId: mainUser.id
        }
    ]

    for (const c of circlesData) {
        const circle = await prisma.circle.create({
            data: {
                name: c.name,
                description: c.description,
                image: c.image,
                ownerId: c.ownerId,
                members: {
                    create: {
                        userId: c.ownerId
                    }
                }
            }
        })
        console.log(`Created Circle: ${circle.name}`)
    }

    console.log('Seeding finished.')
}

main()
    .catch((e: any) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
