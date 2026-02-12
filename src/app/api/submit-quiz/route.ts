import { NextRequest, NextResponse } from 'next/server';

const N8N_WEBHOOK_URL = process.env.N8N_WEBHOOK_URL || 'https://n8n.simpliflow.me/webhook/fc476df0-4efa-4675-87e9-da40b68da9ba';

export async function POST(request: NextRequest) {
  try {

    // Get quiz data from frontend
    const quizData = await request.json();
    console.log('Received quiz submission:', {
      email: quizData.email,
      marketingConsent: quizData.marketingConsent
    });

    // Forward to n8n webhook
    const response = await fetch(N8N_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(quizData),
    });

    if (!response.ok) {
      console.error('n8n webhook error:', response.statusText);
      // Don't fail the request if webhook fails
      return NextResponse.json(
        { success: true, message: 'Quiz submitted successfully' },
        { status: 200 }
      );
    }

    const result = await response.json();

    return NextResponse.json(
      { success: true, data: result },
      { status: 200 }
    );

  } catch (error) {
    console.error('Quiz submission error:', error);

    // Return success even on error (graceful degradation)
    // User should still see results, even if webhook fails
    return NextResponse.json(
      { success: true, message: 'Quiz submitted' },
      { status: 200 }
    );
  }
}
