import { NextRequest, NextResponse } from 'next/server';
import { OpenAI } from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { description } = body;

    if (!description) {
      return NextResponse.json(
        { success: false, error: 'Description is required' },
        { status: 400 }
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        {
          success: true,
          data: {
            enhanced: description, // Fallback if no API key
          },
        },
        { status: 200 }
      );
    }

    const message = await openai.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1024,
      messages: [
        {
          role: 'user',
          content: `You are a professional real estate listing writer. Improve and enhance this property description to make it more attractive and professional. Keep it concise but compelling (2-3 sentences). Return ONLY the enhanced description, nothing else.\n\nOriginal: ${description}`,
        },
      ],
    });

    const enhanced =
      message.content[0].type === 'text'
        ? message.content[0].text
        : description;

    return NextResponse.json(
      {
        success: true,
        data: {
          original: description,
          enhanced,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('AI enhance error:', error);

    return NextResponse.json(
      { success: false, error: 'Failed to enhance description' },
      { status: 500 }
    );
  }
}
