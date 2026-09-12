import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { ThemeProvider } from 'next-themes';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'HARIHARAN D — Computer Science Engineering Student',
  description:
    'Portfolio of Hariharan D — Computer Science Engineering student specializing in full-stack web and mobile application development, Software Engineering, AI, and Cybersecurity.',
  keywords: [
    'Hariharan D',
    'Computer Science Engineering',
    'Full Stack Developer',
    'React',
    'Next.js',
    'Software Engineering',
    'AI',
    'Cybersecurity',
    'Chennai Institute of Technology',
    'LeetCode Knight',
  ],
  authors: [{ name: 'Hariharan D', url: 'https://github.com/hariharand28' }],
  creator: 'Hariharan D',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'HARIHARAN D — Computer Science Engineering Student',
    description:
      'Full-stack developer and CS student. Building with Next.js, React Native, Node.js. LeetCode Knight. Interested in Software Engineering, AI, and Cybersecurity.',
    siteName: 'Hariharan D Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HARIHARAN D — Computer Science Engineering Student',
    description:
      'Full-stack developer and CS student. Building with Next.js, React Native, Node.js.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <head>
        <link rel="icon" href="/favicon.png" type="image/png" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#050505" />
      </head>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
