import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
  if (!token || !chatId) {
    return NextResponse.json({ error: 'Contact form temporarily unavailable' }, { status: 503 });
  }

  const body = await request.json().catch(() => null);
  const { name, email, message } = body ?? {};
  if (![name, email, message].every(value => typeof value === 'string' && value.trim())) {
    return NextResponse.json({ error: 'Name, email, and message are required' }, { status: 400 });
  }

  const text = [
    'New contact form submission',
    '',
    `Name: ${name.trim()}`,
    `Email: ${email.trim()}`,
    '',
    message.trim(),
  ].join('\n');

  if (text.length > 4096) {
    return NextResponse.json({ error: 'Message is too long' }, { status: 400 });
  }

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text }),
    });
    if (!response.ok) throw new Error('Telegram rejected the message');
    return NextResponse.json({ message: 'Message sent successfully' });
  } catch {
    // Provider exceptions can contain the bot token in the request URL.
    return NextResponse.json({ error: 'Failed to send message' }, { status: 502 });
  }
}
