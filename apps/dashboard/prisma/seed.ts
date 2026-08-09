import { PrismaClient } from '../src/generated/client/index.js'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
    console.log('Start seeding...')

    // Clean up existing data
    await prisma.review.deleteMany()
    await prisma.message.deleteMany()
    await prisma.booking.deleteMany()
    await prisma.trip.deleteMany()
    await prisma.circleMember.deleteMany()
    await prisma.circle.deleteMany()
    await prisma.user.deleteMany()
    await prisma.organizer.deleteMany()

    // Create Organizer
    const organizerPassword = await bcrypt.hash('password123', 10)
    const organizer = await prisma.organizer.create({
        data: {
            name: 'Spandan Admin',
            email: 'admin@adventra.com',
            password: organizerPassword,
            image: 'https://ui-avatars.com/api/?name=Spandan+Admin&background=random',
            bio: 'Passionate travel organizer.',
            phone: '+1 (555) 000-0000',
        }
    })

    // Create Customers
    const customersData = [
        {
            name: 'Alice Freeman',
            email: 'alice@example.com',
            phone: '+1 (555) 123-4567',
            location: 'New York, USA',
            image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        },
        {
            name: 'Bob Smith',
            email: 'bob@example.com',
            phone: '+1 (555) 987-6543',
            location: 'London, UK',
            image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        },
        {
            name: 'Charlie Brown',
            email: 'charlie@example.com',
            phone: '+1 (555) 456-7890',
            location: 'Toronto, Canada',
            image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        },
        {
            name: 'Diana Prince',
            email: 'diana@example.com',
            phone: '+1 (555) 234-5678',
            location: 'Sydney, Australia',
            image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        },
        {
            name: 'Evan Wright',
            email: 'evan@example.com',
            phone: '+1 (555) 876-5432',
            location: 'Berlin, Germany',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        },
    ]

    const customers = []
    for (const customer of customersData) {
        const hashedPassword = await bcrypt.hash('password123', 10)
        const user = await prisma.user.create({
            data: {
                ...customer,
                password: hashedPassword,
            },
        })
        customers.push(user)
    }

    // Create Trips
    const tripsData = [
        {
            title: 'Everest Base Camp Trek',
            description: 'A classic trek to the base of the world\'s highest mountain.',
            location: 'Nepal',
            price: 1499,
            duration: '14 Days',
            image: 'https://images.unsplash.com/photo-1533130061792-649d45df8c2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
            startDate: new Date('2025-08-01'),
            endDate: new Date('2025-08-14'),
            views: 1200,
            status: 'active',
            rating: 4.9,
            reviewCount: 124,
        },
        {
            title: 'Inca Trail to Machu Picchu',
            description: 'The famous trek to the lost city of the Incas.',
            location: 'Peru',
            price: 899,
            duration: '4 Days',
            image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
            startDate: new Date('2025-09-10'),
            endDate: new Date('2025-09-14'),
            views: 850,
            status: 'active',
            rating: 4.8,
            reviewCount: 89,
        },
        {
            title: 'Kilimanjaro Summit Climb',
            description: 'Climb the highest peak in Africa.',
            location: 'Tanzania',
            price: 2200,
            duration: '7 Days',
            image: 'https://images.unsplash.com/photo-1650668302197-7f556c34cb91?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
            startDate: new Date('2025-07-05'),
            endDate: new Date('2025-07-12'),
            views: 600,
            status: 'active',
            rating: 4.7,
            reviewCount: 210,
        },
        {
            title: 'Patagonia W Trek',
            description: 'Trek through the stunning landscapes of Patagonia.',
            location: 'Chile',
            price: 1200,
            duration: '5 Days',
            image: 'https://images.unsplash.com/photo-1518182170546-0766ba6f6a56?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
            startDate: new Date('2025-11-20'),
            endDate: new Date('2025-11-25'),
            views: 950,
            status: 'active',
            rating: 4.6,
            reviewCount: 45,
        },
        {
            title: 'Tour du Mont Blanc',
            description: 'A spectacular trek around the Mont Blanc massif.',
            location: 'France/Italy/Switzerland',
            price: 1899,
            duration: '10 Days',
            image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
            startDate: new Date('2025-06-15'),
            endDate: new Date('2025-06-25'),
            views: 1500,
            status: 'active',
            rating: 5.0,
            reviewCount: 56,
        },
    ]

    const trips = []
    for (const trip of tripsData) {
        const newTrip = await prisma.trip.create({
            data: trip,
        })
        trips.push(newTrip)
    }

    // Create Bookings
    const bookingsData = [
        {
            userId: customers[0].id, // Alice
            tripId: trips[0].id, // Everest
            date: new Date('2025-12-12'),
            guests: 1,
            totalPrice: 1499,
            status: 'confirmed',
            paymentStatus: 'paid',
        },
        {
            userId: customers[0].id, // Alice
            tripId: trips[2].id, // Kilimanjaro
            date: new Date('2025-06-15'),
            guests: 2,
            totalPrice: 4400,
            status: 'confirmed',
            paymentStatus: 'paid',
        },
        {
            userId: customers[0].id, // Alice
            tripId: trips[4].id, // Mont Blanc
            date: new Date('2024-09-10'),
            guests: 1,
            totalPrice: 1899,
            status: 'confirmed',
            paymentStatus: 'paid',
        },
        {
            userId: customers[1].id, // Bob
            tripId: trips[1].id, // Inca
            date: new Date('2025-12-10'),
            guests: 1,
            totalPrice: 899,
            status: 'pending',
            paymentStatus: 'unpaid',
        },
        {
            userId: customers[2].id, // Charlie
            tripId: trips[2].id, // Kilimanjaro
            date: new Date('2025-12-09'),
            guests: 1,
            totalPrice: 2200,
            status: 'cancelled',
            paymentStatus: 'refunded',
        },
        {
            userId: customers[2].id, // Charlie
            tripId: trips[3].id, // Patagonia
            date: new Date('2025-01-20'),
            guests: 2,
            totalPrice: 2400,
            status: 'confirmed',
            paymentStatus: 'paid',
        },
        {
            userId: customers[3].id, // Diana
            tripId: trips[3].id, // Patagonia
            date: new Date('2025-12-08'),
            guests: 1,
            totalPrice: 1200,
            status: 'confirmed',
            paymentStatus: 'paid',
        },
        {
            userId: customers[4].id, // Evan
            tripId: trips[4].id, // Mont Blanc
            date: new Date('2025-12-07'),
            guests: 1,
            totalPrice: 1899,
            status: 'confirmed',
            paymentStatus: 'paid',
        },
        {
            userId: customers[4].id, // Evan
            tripId: trips[0].id, // Everest
            date: new Date('2026-03-10'),
            guests: 1,
            totalPrice: 1499,
            status: 'pending',
            paymentStatus: 'unpaid',
        },
    ]

    for (const booking of bookingsData) {
        await prisma.booking.create({
            data: booking,
        })
    }

    // Create Messages (DMs)
    const messagesData = [
        {
            content: 'Hi, I have a question about the Everest trek.',
            sender: 'USER',
            userId: customers[0].id,
            organizerId: organizer.id,
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
        },
        {
            content: 'Sure, Alice! What would you like to know?',
            sender: 'ORGANIZER',
            userId: customers[0].id,
            organizerId: organizer.id,
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 1.9),
        },
    ]

    for (const msg of messagesData) {
        await prisma.message.create({
            data: msg,
        })
    }

    // Create Circles (Communities)
    const circlesData = [
        {
            name: "Global Trekkers",
            description: "A community for those who love to hike high altitudes.",
            image: "https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            ownerId: customers[0].id,
        },
        {
            name: "Nomad Photographers",
            description: "Sharing the best travel photography spots.",
            image: "https://images.unsplash.com/photo-1520697830682-bbb6e85e2b0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            ownerId: customers[1].id,
        },
        {
            name: "Weekend Warriors",
            description: "Short trips for busy professionals.",
            image: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
            ownerId: customers[2].id,
        }
    ]

    const circles = []
    for (const circle of circlesData) {
        const newCircle = await prisma.circle.create({
            data: circle,
        })
        circles.push(newCircle)
    }

    // Create Community Messages (Group Chat for Trip 1)
    const communityMessages = [
        {
            content: 'Welcome everyone to the Everest Base Camp Trek group!',
            sender: 'ORGANIZER',
            organizerId: organizer.id,
            tripId: trips[0].id,
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
        },
        {
            content: 'Hi! Really excited for this trip.',
            sender: 'USER',
            organizerId: organizer.id,
            userId: customers[0].id,
            tripId: trips[0].id,
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 23), // 23 hours ago
        },
        {
            content: 'Me too! Is anyone bringing a camera?',
            sender: 'USER',
            organizerId: organizer.id,
            userId: customers[4].id, // Evan
            tripId: trips[0].id,
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 22), // 22 hours ago
        }
    ]

    for (const msg of communityMessages) {
        await prisma.message.create({
            data: msg,
        })
    }

    // Create Reviews (Testimonials)
    const reviewsData = [
        {
            userId: customers[0].id, // Alice
            tripId: trips[0].id, // Everest
            rating: 5,
            content: "The Everest Base Camp trek was a life-changing experience. Adventra's guides were incredibly professional and supportive throughout the journey.",
            isFeatured: true,
        },
        {
            userId: customers[1].id, // Bob
            tripId: trips[1].id, // Inca (though image is Iceland in layout, sticking to db link)
            rating: 5,
            content: "I've been on many trips, but the curated itinerary was unmatched. Every spot was a masterpiece waiting to be captured.",
            isFeatured: true,
        },
        {
            userId: customers[2].id, // Charlie
            tripId: trips[3].id, // Patagonia
            rating: 4,
            content: "I was nervous about traveling solo, but the group dynamic was amazing. I made lifelong friends and felt safe every step of the way.",
            isFeatured: true,
        }
    ]

    for (const review of reviewsData) {
        await prisma.review.create({
            data: review
        })
    }

    console.log('Seeding finished.')
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
