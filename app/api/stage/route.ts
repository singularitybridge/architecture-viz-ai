import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

const STAGE_FILE = path.join(process.cwd(), 'public', 'stage.json');

export async function GET() {
  try {
    const data = await fs.readFile(STAGE_FILE, 'utf-8');
    return NextResponse.json(JSON.parse(data));
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to read stage data' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    await fs.writeFile(STAGE_FILE, JSON.stringify(data, null, 2));
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to save stage data' },
      { status: 500 }
    );
  }
}
