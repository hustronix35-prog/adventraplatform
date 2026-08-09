import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        await prisma.$connect();
        const userCount = await prisma.user.count();
        return NextResponse.json({ status: 'ok', database: 'connected', userCount });
    } catch (error: any) {
        console.error('Health check failed:', error);
        return NextResponse.json(
            { status: 'error', database: 'disconnected', message: error.message },
            { status: 500 }
        );
    }
}
