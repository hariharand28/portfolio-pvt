'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  BarChart3,
  CheckCircle2,
  Trophy,
} from 'lucide-react';

import { ScrollReveal } from '@/components/effects/ScrollReveal';

interface GitHubContributionsProps {
  data?: unknown;
}

interface LeetCodeStats {
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
}

interface StoredStats {
  stats: LeetCodeStats;
  savedAt: number;
}

const LEETCODE_USERNAME = 'hariharan2888';

/*
 * Static values taken from your LeetCode profile screenshot.
 * These are intentionally NOT fetched from any other API.
 */
const STATIC_LEETCODE = {
  rating: 1959,
  badges: 5,
  ranking: 134050,
};

/*
 * Only this endpoint is used for live problem-solving statistics.
 */
const SOLVED_API = `https://alfa-leetcode-api.onrender.com/${LEETCODE_USERNAME}/solved`;

/*
 * Cache successful API data for 15 minutes.
 * This prevents repeated refreshes from continuously hitting
 * the Alfa API during development.
 */
const CACHE_KEY = 'hariharan-leetcode-solved-v1';
const CACHE_DURATION = 15 * 60 * 1000;

const PROFILES = [
  {
    name: 'Codeforces',
    username: 'hariharan2888',
    href: 'https://codeforces.com/profile/hariharan2888',
    logo: '/tech/codeforces.webp',
    description: 'Competitive programming',
  },
  {
    name: 'CodeChef',
    username: 'hariharan2888',
    href: 'https://www.codechef.com/users/hariharan2888',
    logo: '/tech/codechef.png',
    description: 'Competitive programming',
  },
  {
    name: 'SkillRack',
    username: 'hariharan2888',
    href: 'https://www.skillrack.com/faces/resume.xhtml?id=551555&key=hariharan2888',
    logo: '/images/logos/skillrack.png',
    description: 'Programming practice',
  },
  {
    name: 'HackerRank',
    username: 'hariharan2888',
    href: 'https://www.hackerrank.com/profile/hariharan2888',
    logo: '/images/logos/hackerrank.jpg',
    description: 'Problem solving',
  },
];

/* =========================================================
   COMPONENT
========================================================= */

export function GitHubContributions({
  data: _data,
}: GitHubContributionsProps) {
  const [stats, setStats] = useState<LeetCodeStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const loadLeetCodeStats = async () => {
      /*
       * -------------------------------------------------------
       * 1. Try cached successful data first.
       * -------------------------------------------------------
       */

      try {
        const cached = window.localStorage.getItem(CACHE_KEY);

        if (cached) {
          const parsed: StoredStats = JSON.parse(cached);

          if (
            parsed?.stats &&
            Date.now() - parsed.savedAt < CACHE_DURATION
          ) {
            if (!cancelled) {
              setStats(parsed.stats);
              setLoading(false);
            }

            /*
             * Cache is good enough for the current page load.
             * Do not make another request.
             */
            return;
          }
        }
      } catch (cacheError) {
        console.warn(
          'Unable to read cached LeetCode statistics:',
          cacheError
        );
      }

      /*
       * -------------------------------------------------------
       * 2. Fetch only /solved.
       * -------------------------------------------------------
       */

      try {
        setLoading(true);
        setError(false);

        const response = await fetch(SOLVED_API, {
          method: 'GET',
          cache: 'no-store',
        });

        if (!response.ok) {
          throw new Error(
            `LeetCode solved API returned ${response.status}`
          );
        }

        const json = await response.json();

        if (cancelled) return;

        const liveStats: LeetCodeStats = {
          totalSolved: Number(json?.solvedProblem ?? 0),
          easySolved: Number(json?.easySolved ?? 0),
          mediumSolved: Number(json?.mediumSolved ?? 0),
          hardSolved: Number(json?.hardSolved ?? 0),
        };

        /*
         * -------------------------------------------------------
         * 3. Save successful data locally.
         * -------------------------------------------------------
         */

        try {
          const stored: StoredStats = {
            stats: liveStats,
            savedAt: Date.now(),
          };

          window.localStorage.setItem(
            CACHE_KEY,
            JSON.stringify(stored)
          );
        } catch (cacheError) {
          console.warn(
            'Unable to cache LeetCode statistics:',
            cacheError
          );
        }

        setStats(liveStats);
      } catch (err) {
        console.error('LeetCode solved API error:', err);

        /*
         * -----------------------------------------------------
         * 4. If API fails, try stale cache.
         * -----------------------------------------------------
         */

        try {
          const cached = window.localStorage.getItem(CACHE_KEY);

          if (cached) {
            const parsed: StoredStats = JSON.parse(cached);

            if (parsed?.stats) {
              if (!cancelled) {
                setStats(parsed.stats);
                setError(true);
              }

              return;
            }
          }
        } catch (cacheError) {
          console.warn(
            'Unable to read fallback LeetCode cache:',
            cacheError
          );
        }

        if (!cancelled) {
          setError(true);
          setStats(null);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadLeetCodeStats();

    return () => {
      cancelled = true;
    };
  }, []);

  /*
   * -----------------------------------------------------------
   * LIVE VALUES
   * -----------------------------------------------------------
   */

  const totalSolved = stats?.totalSolved ?? 0;
  const easySolved = stats?.easySolved ?? 0;
  const mediumSolved = stats?.mediumSolved ?? 0;
  const hardSolved = stats?.hardSolved ?? 0;

  return (
    <section
      id="achievements"
      className="relative overflow-hidden py-24 md:py-32"
      aria-labelledby="leetcode-heading"
    >
      {/* =====================================================
          SPIDER-MAN BACKGROUND
      ====================================================== */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Base */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 95% 80% at 50% 35%, rgba(82,7,17,0.30) 0%, rgba(18,3,7,0.78) 45%, rgba(2,2,4,0.99) 88%)',
          }}
        />

        {/* Crimson atmosphere */}
        <motion.div
          className="absolute -left-[18%] top-[4%] h-[58%] w-[48%] rounded-full blur-[135px]"
          animate={{
            opacity: [0.16, 0.25, 0.16],
            x: [0, 18, 0],
            scale: [1, 1.06, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            background:
              'radial-gradient(circle, rgba(211,18,42,0.44) 0%, rgba(111,5,20,0.14) 44%, transparent 72%)',
          }}
        />

        {/* Spider-Man blue depth */}
        <motion.div
          className="absolute -right-[18%] bottom-[0] h-[62%] w-[50%] rounded-full blur-[145px]"
          animate={{
            opacity: [0.07, 0.14, 0.07],
            x: [0, -18, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            background:
              'radial-gradient(circle, rgba(31,66,140,0.24) 0%, rgba(18,30,72,0.10) 45%, transparent 74%)',
          }}
        />

        {/* Center red haze */}
        <div
          className="absolute left-1/2 top-1/2 h-[55%] w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[150px]"
          style={{
            background:
              'radial-gradient(circle, rgba(150,10,25,0.10), transparent 70%)',
          }}
        />

        {/* Web upper left */}
        <img
          src="/images/effects/click-web.png"
          alt=""
          aria-hidden="true"
          className="absolute -left-[210px] -top-[190px] h-[540px] w-[540px] object-contain opacity-[0.055]"
          style={{
            transform: 'rotate(-12deg)',
          }}
        />

        {/* Web lower right */}
        <img
          src="/images/effects/click-web.png"
          alt=""
          aria-hidden="true"
          className="absolute -bottom-[230px] -right-[180px] h-[580px] w-[580px] object-contain opacity-[0.045]"
          style={{
            transform: 'rotate(170deg)',
          }}
        />

        {/* Fine red line */}
        <div
          className="absolute left-0 right-0 top-[30%] h-px"
          style={{
            background:
              'linear-gradient(90deg, transparent, rgba(227,27,47,0.34), transparent)',
          }}
        />

        {/* Vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at center, transparent 30%, rgba(0,0,0,0.55) 100%)',
          }}
        />
      </div>

      {/* =====================================================
          CONTENT
      ====================================================== */}

      <div className="container relative z-10 mx-auto max-w-[1450px] px-6 md:px-10">
        {/* Heading */}

        <ScrollReveal direction="up">
          <div className="mb-12 max-w-4xl">
            <p
              className="mb-3 uppercase"
              style={{
                color: '#E31B2F',
                fontSize: '0.72rem',
                fontWeight: 900,
                letterSpacing: '0.22em',
              }}
            >
              Coding Achievements
            </p>

            <h2
              id="leetcode-heading"
              className="font-black tracking-[-0.04em]"
              style={{
                color: '#F5F5F5',
                fontSize: 'clamp(2.5rem, 5vw, 4.7rem)',
                lineHeight: 0.94,
              }}
            >
              LeetCode
              <span
                className="ml-3"
                style={{
                  color: '#E31B2F',
                }}
              >
                Progress.
              </span>
            </h2>

            <p
              className="mt-5 max-w-2xl"
              style={{
                color: 'rgba(235,235,235,0.58)',
                fontSize: '0.96rem',
                lineHeight: 1.75,
              }}
            >
              Live problem-solving statistics from my LeetCode profile,
              presented with a Spider-Man-inspired visual language.
            </p>
          </div>
        </ScrollReveal>

        {/* =====================================================
            MAIN LEETCODE CARD
        ====================================================== */}

        <ScrollReveal direction="up" delay={0.08}>
          <div
            className="relative overflow-hidden rounded-[28px] border"
            style={{
              borderColor: 'rgba(255,255,255,0.085)',
              background:
                'linear-gradient(145deg, rgba(17,17,20,0.96), rgba(6,6,8,0.96))',
              boxShadow:
                '0 30px 100px rgba(0,0,0,0.42), inset 0 1px 0 rgba(255,255,255,0.035)',
            }}
          >
            {/* Red top edge */}
            <div
              className="absolute left-0 right-0 top-0 h-[2px]"
              style={{
                background:
                  'linear-gradient(90deg, transparent, #A50F20 20%, #E31B2F 50%, #A50F20 80%, transparent)',
              }}
            />

            <div className="grid grid-cols-1 gap-10 p-7 sm:p-9 lg:grid-cols-[0.82fr_1.5fr] lg:gap-14 lg:p-12">
              {/* =================================================
                  SOLVED RING
              ================================================== */}

              <div className="flex items-center justify-center">
                <div className="relative flex h-[280px] w-[280px] items-center justify-center sm:h-[320px] sm:w-[320px]">
                  {/* Crimson glow */}
                  <div
                    className="absolute inset-[10%] rounded-full blur-[42px]"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(227,27,47,0.17), transparent 70%)',
                    }}
                  />

                  <svg
                    viewBox="0 0 300 300"
                    className="relative h-full w-full"
                    aria-label={`${totalSolved} LeetCode problems solved`}
                  >
                    <defs>
                      <linearGradient
                        id="leetcodeRed"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="100%"
                      >
                        <stop offset="0%" stopColor="#8E0C1B" />
                        <stop offset="48%" stopColor="#E31B2F" />
                        <stop offset="100%" stopColor="#FF5162" />
                      </linearGradient>

                      <filter
                        id="leetcodeRedGlow"
                        x="-50%"
                        y="-50%"
                        width="200%"
                        height="200%"
                      >
                        <feGaussianBlur
                          stdDeviation="3.5"
                          result="blur"
                        />

                        <feMerge>
                          <feMergeNode in="blur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>

                    {/* Base ring */}
                    <circle
                      cx="150"
                      cy="150"
                      r="112"
                      fill="none"
                      stroke="rgba(255,255,255,0.045)"
                      strokeWidth="13"
                    />

                    {/* Decorative LeetCode-style red arc */}
                    <motion.circle
                      cx="150"
                      cy="150"
                      r="112"
                      fill="none"
                      stroke="url(#leetcodeRed)"
                      strokeWidth="13"
                      strokeLinecap="round"
                      strokeDasharray="490 220"
                      transform="rotate(-115 150 150)"
                      initial={{
                        pathLength: 0,
                        opacity: 0,
                      }}
                      whileInView={{
                        pathLength: 1,
                        opacity: 1,
                      }}
                      viewport={{
                        once: true,
                      }}
                      transition={{
                        duration: 1.5,
                        ease: 'easeOut',
                      }}
                      filter="url(#leetcodeRedGlow)"
                    />

                    {/* Inner circle */}
                    <circle
                      cx="150"
                      cy="150"
                      r="86"
                      fill="rgba(3,3,5,0.94)"
                      stroke="rgba(255,255,255,0.05)"
                      strokeWidth="1.5"
                    />
                  </svg>

                  {/* Center */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <img
                      src="/tech/leetcode.png"
                      alt="LeetCode"
                      className="mb-4 h-10 w-10 object-contain"
                    />

                    {loading ? (
                      <div
                        className="h-14 w-24 animate-pulse rounded-lg"
                        style={{
                          background: 'rgba(255,255,255,0.07)',
                        }}
                      />
                    ) : (
                      <>
                        <div
                          className="font-black"
                          style={{
                            color: '#FFFFFF',
                            fontSize: '3.7rem',
                            lineHeight: 0.9,
                          }}
                        >
                          {totalSolved}
                        </div>

                        <div
                          className="mt-2 uppercase"
                          style={{
                            color: 'rgba(255,255,255,0.45)',
                            fontSize: '0.66rem',
                            fontWeight: 900,
                            letterSpacing: '0.19em',
                          }}
                        >
                          Solved
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* =================================================
                  DETAILS
              ================================================== */}

              <div className="flex flex-col justify-center">
                {/* Username */}
                <div className="mb-8 flex items-center gap-4">
                  <img
                    src="/tech/leetcode.png"
                    alt="LeetCode"
                    className="h-12 w-12 object-contain"
                  />

                  <div>
                    <h3
                      className="font-black"
                      style={{
                        color: '#F5F5F5',
                        fontSize: '1.6rem',
                        lineHeight: 1,
                      }}
                    >
                      {LEETCODE_USERNAME}
                    </h3>

                    <p
                      className="mt-2"
                      style={{
                        color: 'rgba(255,255,255,0.40)',
                        fontSize: '0.76rem',
                        fontWeight: 600,
                      }}
                    >
                      Problem Solving
                    </p>
                  </div>
                </div>

                {/* =================================================
                    ONLY LIVE DIFFICULTY COUNTS
                ================================================== */}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <DifficultyCard
                    label="Easy"
                    value={easySolved}
                    color="#22C55E"
                  />

                  <DifficultyCard
                    label="Medium"
                    value={mediumSolved}
                    color="#FACC15"
                  />

                  <DifficultyCard
                    label="Hard"
                    value={hardSolved}
                    color="#EF4444"
                  />
                </div>

                {/* =================================================
                    STATIC PROFILE INFORMATION
                ================================================== */}

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <StaticStat
                    label="Contest Rating"
                    value={STATIC_LEETCODE.rating.toLocaleString()}
                    icon={<Trophy size={16} />}
                  />

                  <StaticStat
                    label="Global Ranking"
                    value={`#${STATIC_LEETCODE.ranking.toLocaleString()}`}
                    icon={<BarChart3 size={16} />}
                  />

                  <StaticStat
                    label="Badges"
                    value={STATIC_LEETCODE.badges.toString()}
                    icon={<Award size={16} />}
                  />
                </div>

                {/* Profile button */}
                <div className="mt-8">
                  <a
                    href={`https://leetcode.com/u/${LEETCODE_USERNAME}/`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-4 rounded-xl border px-6 py-3.5 transition-all duration-300"
                    style={{
                      borderColor: 'rgba(227,27,47,0.40)',
                      background: 'rgba(227,27,47,0.065)',
                      color: '#F2F2F2',
                      textDecoration: 'none',
                    }}
                  >
                    <span
                      className="font-black uppercase"
                      style={{
                        fontSize: '0.68rem',
                        letterSpacing: '0.14em',
                      }}
                    >
                      View LeetCode Profile
                    </span>

                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                      style={{
                        color: '#E31B2F',
                      }}
                    />
                  </a>
                </div>

                {error && (
                  <div
                    className="mt-4 flex items-center gap-2"
                    style={{
                      color: 'rgba(255,255,255,0.30)',
                      fontSize: '0.64rem',
                    }}
                  >
                    <CheckCircle2 size={13} />
                    Showing the last successfully loaded statistics.
                  </div>
                )}
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* =====================================================
            KNIGHT BADGE
        ====================================================== */}

        <ScrollReveal direction="up" delay={0.15}>
          <div className="mt-12">
            <div className="mb-6">
              <p
                className="mb-2 uppercase"
                style={{
                  color: '#E31B2F',
                  fontSize: '0.66rem',
                  fontWeight: 900,
                  letterSpacing: '0.21em',
                }}
              >
                Achievement
              </p>

              <h3
                className="font-black"
                style={{
                  color: '#F2F2F2',
                  fontSize: '1.85rem',
                }}
              >
                Knight Badge
              </h3>
            </div>

            <div
              className="relative overflow-hidden rounded-[26px] border"
              style={{
                borderColor: 'rgba(255,255,255,0.075)',
                background:
                  'linear-gradient(145deg, rgba(17,17,19,0.94), rgba(7,7,9,0.97))',
              }}
            >
              {/* Red edge */}
              <div
                className="absolute left-0 top-0 h-full w-[2px]"
                style={{
                  background:
                    'linear-gradient(180deg, transparent, #E31B2F 30%, #E31B2F 70%, transparent)',
                }}
              />

              <div className="grid grid-cols-1 items-center gap-7 p-7 md:grid-cols-[230px_1fr] md:p-9">
                {/* Knight */}
                <div className="flex flex-col items-center justify-center">
                  <motion.img
                    src="/images/logos/knight.gif"
                    alt="LeetCode Knight badge"
                    className="h-48 w-48 object-contain md:h-52 md:w-52"
                    whileHover={{
                      scale: 1.05,
                      y: -3,
                    }}
                    transition={{
                      duration: 0.35,
                    }}
                  />

                  <div
                    className="mt-1 font-black"
                    style={{
                      color: '#F2F2F2',
                      fontSize: '1rem',
                    }}
                  >
                    Knight
                  </div>
                </div>

                {/* Information */}
                <div>
                  <div
                    className="font-black"
                    style={{
                      color: '#F4F4F4',
                      fontSize: '1.3rem',
                    }}
                  >
                    Competitive consistency.
                  </div>

                  <p
                    className="mt-3 max-w-2xl"
                    style={{
                      color: 'rgba(255,255,255,0.48)',
                      fontSize: '0.86rem',
                      lineHeight: 1.75,
                    }}
                  >
                    A LeetCode Knight achievement earned through
                    competitive programming and contest participation.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-4">
                    <AchievementStat
                      label="Total Badges"
                      value={STATIC_LEETCODE.badges}
                    />

                    <AchievementStat
                      label="Problems Solved"
                      value={totalSolved}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* =====================================================
            OTHER CODING PROFILES
        ====================================================== */}

        <ScrollReveal direction="up" delay={0.22}>
          <div className="mt-16">
            <div className="mb-7">
              <p
                className="mb-2 uppercase"
                style={{
                  color: '#E31B2F',
                  fontSize: '0.68rem',
                  fontWeight: 900,
                  letterSpacing: '0.22em',
                }}
              >
                Beyond LeetCode
              </p>

              <h3
                className="font-black"
                style={{
                  color: '#F2F2F2',
                  fontSize: '1.9rem',
                }}
              >
                Coding Profiles
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PROFILES.map((profile, index) => (
                <ProfileCard
                  key={profile.name}
                  profile={profile}
                  index={index}
                />
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

/* ===========================================================
   DIFFICULTY CARD
=========================================================== */

function DifficultyCard({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <motion.div
      whileHover={{
        y: -3,
      }}
      transition={{
        duration: 0.22,
      }}
      className="relative overflow-hidden rounded-2xl border p-5"
      style={{
        borderColor: `${color}45`,
        background:
          'linear-gradient(145deg, rgba(255,255,255,0.035), rgba(255,255,255,0.015))',
      }}
    >
      <div
        className="absolute left-0 top-0 h-full w-[3px]"
        style={{
          background: color,
        }}
      />

      <div
        className="uppercase"
        style={{
          color,
          fontSize: '0.74rem',
          fontWeight: 900,
          letterSpacing: '0.10em',
        }}
      >
        {label}
      </div>

      <div
        className="mt-4 font-black"
        style={{
          color: '#FFFFFF',
          fontSize: '2rem',
          lineHeight: 1,
        }}
      >
        {value}
      </div>

      <div
        className="mt-2"
        style={{
          color: 'rgba(255,255,255,0.32)',
          fontSize: '0.62rem',
          fontWeight: 700,
        }}
      >
        solved
      </div>
    </motion.div>
  );
}

/* ===========================================================
   STATIC STAT
=========================================================== */

function StaticStat({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div
      className="rounded-2xl border px-5 py-4"
      style={{
        borderColor: 'rgba(255,255,255,0.07)',
        background:
          'linear-gradient(145deg, rgba(255,255,255,0.028), rgba(255,255,255,0.012))',
      }}
    >
      <div
        className="flex items-center gap-2"
        style={{
          color: 'rgba(255,255,255,0.38)',
          fontSize: '0.61rem',
          fontWeight: 900,
          letterSpacing: '0.10em',
          textTransform: 'uppercase',
        }}
      >
        <span style={{ color: '#E31B2F' }}>
          {icon}
        </span>

        {label}
      </div>

      <div
        className="mt-2 font-black"
        style={{
          color: '#F5F5F5',
          fontSize: '1.35rem',
          lineHeight: 1,
        }}
      >
        {value}
      </div>
    </div>
  );
}



/* ===========================================================
   ACHIEVEMENT STAT
=========================================================== */

function AchievementStat({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <div
      className="min-w-[145px] border px-4 py-3"
      style={{
        borderColor: 'rgba(255,255,255,0.07)',
        background: 'rgba(255,255,255,0.018)',
      }}
    >
      <div
        style={{
          color: 'rgba(255,255,255,0.34)',
          fontSize: '0.56rem',
          fontWeight: 900,
          letterSpacing: '0.10em',
          textTransform: 'uppercase',
        }}
      >
        {label}
      </div>

      <div
        className="mt-1 font-black"
        style={{
          color: '#F4F4F4',
          fontSize: '1.15rem',
        }}
      >
        {value.toLocaleString()}
      </div>
    </div>
  );
}
/* ===========================================================
   CODING PROFILE CARD
=========================================================== */

function ProfileCard({
  profile,
  index,
}: {
  profile: {
    name: string;
    username: string;
    href: string;
    logo: string;
    description: string;
  };
  index: number;
}) {
  return (
    <motion.a
      href={profile.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative overflow-hidden rounded-2xl border p-5"
      initial={{
        opacity: 0,
        y: 18,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        margin: '-50px',
      }}
      transition={{
        duration: 0.45,
        delay: index * 0.06,
      }}
      whileHover={{
        y: -5,
      }}
      style={{
        borderColor: 'rgba(255,255,255,0.075)',
        background:
          'linear-gradient(145deg, rgba(17,17,19,0.92), rgba(7,7,9,0.97))',
        textDecoration: 'none',
      }}
    >
      {/* Red hover edge */}
      <motion.div
        className="absolute left-0 top-0 h-full w-[2px]"
        initial={{
          scaleY: 0,
        }}
        whileHover={{
          scaleY: 1,
        }}
        transition={{
          duration: 0.3,
        }}
        style={{
          background:
            'linear-gradient(180deg, transparent, #E31B2F, transparent)',
          transformOrigin: 'center',
        }}
      />

      <div className="flex items-center gap-4">
        {/* Logo */}
        <div
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border"
          style={{
            borderColor: 'rgba(255,255,255,0.07)',
            background: 'rgba(255,255,255,0.025)',
          }}
        >
          <img
            src={profile.logo}
            alt={`${profile.name} logo`}
            className="h-9 w-9 object-contain transition-transform duration-300 group-hover:scale-110"
          />
        </div>

        {/* Text */}
        <div className="min-w-0 flex-1">
          <div
            className="font-black"
            style={{
              color: '#F2F2F2',
              fontSize: '1rem',
            }}
          >
            {profile.name}
          </div>

          <div
            className="mt-1 truncate"
            style={{
              color: 'rgba(255,255,255,0.48)',
              fontSize: '0.68rem',
              fontWeight: 600,
            }}
          >
            {profile.username}
          </div>
        </div>

        <span
          className="shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          style={{
            color: '#E31B2F',
            fontSize: '1.05rem',
          }}
        >
          ↗
        </span>
      </div>

      <div
        className="mt-5"
        style={{
          color: 'rgba(255,255,255,0.34)',
          fontSize: '0.65rem',
          fontWeight: 600,
        }}
      >
        {profile.description}
      </div>
    </motion.a>
  );
}