import { NextResponse } from 'next/server';
import TelegramBot from 'node-telegram-bot-api';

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
    const bot = new TelegramBot(token, { polling: false });
    await bot.sendMessage(chatId, text);
    return NextResponse.json({ message: 'Message sent successfully' });
  } catch {
    // Provider exceptions can contain the bot token in the request URL.
    return NextResponse.json({ error: 'Failed to send message' }, { status: 502 });
  }
}
