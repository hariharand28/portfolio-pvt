import { NextResponse } from 'next/server';
import { fetchGitHubContributions } from '@/lib/github';
import { profile } from '@/data/profile';

export const revalidate = 3600;

export async function GET() {
  try {
    const data = await fetchGitHubContributions(profile.githubUsername);
    return NextResponse.json(data, {
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      },
    });
  } catch {
    return NextResponse.json(
      { totalContributions: 0, weeks: [], longestStreak: 0, currentStreak: 0, isFallback: true },
      { status: 200 }
    );
  }
}
