import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const query = new URLSearchParams({
    page: searchParams.get('page') ?? '1',
    limit: searchParams.get('limit') ?? '20',
    sort: searchParams.get('sort') ?? 'created_at:desc',
    status: searchParams.get('status') ?? 'SEARCHING_ALL',
  });

  const apiBase = process.env.API_BASE ?? 'https://api.sarbon.me/v1';

  const headers: HeadersInit = {
    accept: '*/*',
    'X-Device-Type': 'web',
    'X-Language': 'uz',
    'X-Client-Token': process.env.CLIENT_TOKEN ?? '',
    'X-User-Token': process.env.USER_TOKEN ?? '',
  };

  try {
    const upstream = await fetch(`${apiBase}/dispatchers/cargo/all?${query}`, {
      headers,
      signal: AbortSignal.timeout(10_000),
    });
    const data = await upstream.json();
    return NextResponse.json(data, { status: upstream.status });
  } catch (err) {
    console.error('[/api/cargo]', err);
    return NextResponse.json(
      { status: 'error', code: 503, description: 'Upstream service unavailable' },
      { status: 503 },
    );
  }
}
