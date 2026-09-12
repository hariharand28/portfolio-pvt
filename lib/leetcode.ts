// lib/leetcode.ts — Server-side LeetCode data fetching

export interface LeetCodeStats {
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  ranking: number;
  contributionPoint: number;
  reputation: number;
  badges: LeetCodeBadge[];
  activeBadge?: LeetCodeBadge;
  contestRating?: number;
  contestRank?: string;
}

export interface LeetCodeBadge {
  id: string;
  displayName: string;
  icon: string;
  creationDate?: string;
}

export interface LeetCodeFallback {
  totalSolved: number;
  rank: string;
  isFallback: true;
}

const CACHE_DURATION = 3600 * 1000; // 1 hour
let cache: { data: LeetCodeStats | LeetCodeFallback; timestamp: number } | null = null;

export async function fetchLeetCodeStats(username: string): Promise<LeetCodeStats | LeetCodeFallback> {
  // Return cached data if fresh
  if (cache && Date.now() - cache.timestamp < CACHE_DURATION) {
    return cache.data;
  }

  try {
    const query = `
      query getUserProfile($username: String!) {
        matchedUser(username: $username) {
          username
          submitStats: submitStatsGlobal {
            acSubmissionNum {
              difficulty
              count
              submissions
            }
          }
          profile {
            ranking
            reputation
            starRating
          }
          badges {
            id
            displayName
            icon
            creationDate
          }
          activeBadge {
            id
            displayName
            icon
          }
        }
        userContestRanking(username: $username) {
          attendedContestsCount
          rating
          globalRanking
          totalParticipants
          topPercentage
          badge {
            name
          }
        }
      }
    `;

    const response = await fetch('https://leetcode.com/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Referer': 'https://leetcode.com',
      },
      body: JSON.stringify({ query, variables: { username } }),
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      throw new Error(`LeetCode API error: ${response.status}`);
    }

    const json = await response.json();

    if (!json?.data?.matchedUser) {
      throw new Error('No user data returned');
    }

    const user = json.data.matchedUser;
    const contestData = json.data.userContestRanking;
    const acSubmissions = user.submitStats?.acSubmissionNum || [];

    const totalSolved = acSubmissions.find((s: { difficulty: string; count: number }) => s.difficulty === 'All')?.count || 0;
    const easySolved = acSubmissions.find((s: { difficulty: string; count: number }) => s.difficulty === 'Easy')?.count || 0;
    const mediumSolved = acSubmissions.find((s: { difficulty: string; count: number }) => s.difficulty === 'Medium')?.count || 0;
    const hardSolved = acSubmissions.find((s: { difficulty: string; count: number }) => s.difficulty === 'Hard')?.count || 0;

    const stats: LeetCodeStats = {
      totalSolved,
      easySolved,
      mediumSolved,
      hardSolved,
      ranking: user.profile?.ranking || 0,
      contributionPoint: 0,
      reputation: user.profile?.reputation || 0,
      badges: user.badges || [],
      activeBadge: user.activeBadge,
      contestRating: contestData?.rating ? Math.round(contestData.rating) : undefined,
      contestRank: contestData?.badge?.name,
    };

    cache = { data: stats, timestamp: Date.now() };
    return stats;
  } catch (error) {
    console.error('LeetCode API fetch failed:', error);

    // Return graceful fallback
    const fallback: LeetCodeFallback = {
      totalSolved: 600,
      rank: 'Knight',
      isFallback: true,
    };

    cache = { data: fallback, timestamp: Date.now() };
    return fallback;
  }
}

export function isLeetCodeFallback(data: LeetCodeStats | LeetCodeFallback): data is LeetCodeFallback {
  return 'isFallback' in data && data.isFallback === true;
}
