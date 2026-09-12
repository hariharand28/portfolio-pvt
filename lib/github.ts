// lib/github.ts — Server-side GitHub contribution data fetching

export interface GitHubContribution {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GitHubStats {
  totalContributions: number;
  weeks: { contributionDays: GitHubContribution[] }[];
  longestStreak: number;
  currentStreak: number;
  isFallback?: boolean;
}

const GITHUB_CACHE_DURATION = 3600 * 1000; // 1 hour
let githubCache: { data: GitHubStats; timestamp: number } | null = null;

export async function fetchGitHubContributions(username: string): Promise<GitHubStats> {
  if (githubCache && Date.now() - githubCache.timestamp < GITHUB_CACHE_DURATION) {
    return githubCache.data;
  }

  try {
    // Use GitHub's public contribution API via github-contributions-api
    const response = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${username}?y=last`,
      {
        next: { revalidate: 3600 },
        headers: { Accept: 'application/json' },
      }
    );

    if (!response.ok) throw new Error(`GitHub API error: ${response.status}`);

    const json = await response.json();

    // Normalize the response
    const contributions: GitHubContribution[] = json.contributions || [];
    const totalContributions = json.total?.lastYear || contributions.reduce((sum: number, c: GitHubContribution) => sum + c.count, 0);

    // Group into weeks
    const weeks: { contributionDays: GitHubContribution[] }[] = [];
    for (let i = 0; i < contributions.length; i += 7) {
      weeks.push({ contributionDays: contributions.slice(i, i + 7) });
    }

    // Calculate streaks
    let longestStreak = 0;
    let currentStreak = 0;
    let tempStreak = 0;

    const sortedDays = [...contributions].sort((a: GitHubContribution, b: GitHubContribution) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    for (const day of sortedDays) {
      if (day.count > 0) {
        tempStreak++;
        longestStreak = Math.max(longestStreak, tempStreak);
      } else {
        tempStreak = 0;
      }
    }

    // Current streak (from end)
    for (let i = sortedDays.length - 1; i >= 0; i--) {
      if (sortedDays[i].count > 0) currentStreak++;
      else break;
    }

    const stats: GitHubStats = {
      totalContributions,
      weeks,
      longestStreak,
      currentStreak,
    };

    githubCache = { data: stats, timestamp: Date.now() };
    return stats;
  } catch (error) {
    console.error('GitHub contributions fetch failed:', error);
    return {
      totalContributions: 0,
      weeks: [],
      longestStreak: 0,
      currentStreak: 0,
      isFallback: true,
    };
  }
}
