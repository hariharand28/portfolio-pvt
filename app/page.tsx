import { fetchLeetCodeStats, isLeetCodeFallback } from '@/lib/leetcode';
import { fetchGitHubContributions } from '@/lib/github';
import { profile } from '@/data/profile';
import { ClientPage } from '@/components/ClientPage';

// Server-side data fetching with graceful fallbacks
async function getLeetCodeData() {
  try {
    return await fetchLeetCodeStats(profile.leetcodeUsername);
  } catch {
    return { totalSolved: 600, rank: 'Knight', isFallback: true as const };
  }
}

async function getGitHubData() {
  try {
    return await fetchGitHubContributions(profile.githubUsername);
  } catch {
    return { totalContributions: 0, weeks: [], longestStreak: 0, currentStreak: 0, isFallback: true };
  }
}

export default async function Page() {
  const [leetcodeData, githubData] = await Promise.allSettled([
    getLeetCodeData(),
    getGitHubData(),
  ]);

  const leetcode = leetcodeData.status === 'fulfilled' ? leetcodeData.value : { totalSolved: 600, rank: 'Knight', isFallback: true as const };
  const github = githubData.status === 'fulfilled' ? githubData.value : { totalContributions: 0, weeks: [], longestStreak: 0, currentStreak: 0, isFallback: true };

  const isFallback = isLeetCodeFallback(leetcode);

  return (
    <ClientPage
      leetcode={{
        totalSolved: leetcode.totalSolved,
        rank: isFallback ? (leetcode as { rank: string }).rank : (leetcode as { contestRank?: string }).contestRank || 'Knight',
        contestRating: isFallback ? undefined : (leetcode as { contestRating?: number }).contestRating,
        isFallback,
      }}
      github={github as Parameters<typeof ClientPage>[0]['github']}
    />
  );
}
