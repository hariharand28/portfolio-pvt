import { NextResponse } from 'next/server';
import { fetchLeetCodeStats } from '@/lib/leetcode';
import { profile } from '@/data/profile';

export const revalidate = 3600; // Cache for 1 hour

export async function GET() {
  try {
    const data = await fetchLeetCodeStats(profile.leetcodeUsername);
    return NextResponse.json(data, {
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      },
    });
  } catch {
    return NextResponse.json(
      { totalSolved: 600, rank: 'Knight', isFallback: true },
      { status: 200 }
    );
  }
}
