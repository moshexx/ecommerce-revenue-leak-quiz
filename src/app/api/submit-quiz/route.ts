import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const body = await request.json();

        const response = await fetch('https://n8n.simpliflow.me/webhook/fc476df0-4efa-4675-87e9-da40b68da9ba', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
        });

        if (!response.ok) {
            throw new Error(`n8n webhook failed: ${response.statusText}`);
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Error proxying to n8n:', error);
        return NextResponse.json(
            { error: 'Failed to submit quiz data' },
            { status: 500 }
        );
    }
}
