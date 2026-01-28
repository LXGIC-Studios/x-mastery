/**
 * x-mastery - X (Twitter) Algorithm Mastery
 * Programmatic access to X algorithm best practices
 */

import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const skillPath = join(__dirname, 'SKILL.md');

/**
 * Get the full SKILL.md content
 */
export function getFullGuide() {
  return readFileSync(skillPath, 'utf-8');
}

/**
 * Get engagement weight multipliers
 */
export const engagementWeights = {
  reply: 27,
  retweet: 20,
  quoteTweet: 24,
  like: 1,
  bookmark: 4,
  profileClick: 12,
  dwellTime2min: 11,
  videoWatch50: 16,
  report: -738,
  block: -74,
  mute: -369,
  showLessOften: -73
};

/**
 * Content type multipliers
 */
export const contentMultipliers = {
  nativeVideo: 10,
  gif: 6,
  images: 2.5,
  polls: 4,
  threads: 3,
  textOnly: 1,
  textWithLink: 0.3
};

/**
 * Optimal posting times (ET timezone)
 */
export const optimalTimes = {
  best: ['8-10 AM ET', '12-1 PM ET'],
  good: ['4-6 PM ET'],
  decent: ['8-10 PM ET'],
  worst: ['11 PM - 7 AM ET']
};

/**
 * Posting frequency guidelines
 */
export const postingFrequency = {
  maintenance: { posts: '1-2/day', replies: '5-10/day' },
  growth: { posts: '3-5/day', replies: '20-50/day' },
  aggressive: { posts: '5-10/day', replies: '50-100/day' },
  maximum: { posts: '15-20/day', replies: '100+/day' }
};

/**
 * The 10 Commandments
 */
export const tenCommandments = [
  'First 30 minutes are everything - engagement velocity determines 90% of reach',
  'Replies > Retweets > Likes - reply weight is 27x higher than likes',
  'No links in main post - X actively suppresses external URLs',
  'Video = 10x, Images = 2x - media multipliers are significant',
  'Reply to every comment - especially in first 2 hours',
  'Post 3-5x daily minimum - consistency compounds',
  'Premium = algorithmic boost - verified accounts get priority',
  'Low following ratio - keep followers > following',
  'Niche down hard - algorithm rewards topical authority',
  'Never delete flopped tweets - deletion rate is tracked negatively'
];

/**
 * Hook patterns for viral content
 */
export const hookPatterns = {
  insecurity: 'Everyone\'s talking about [X] and you\'re still wondering if you missed the window...',
  rip: 'RIP [profession]. This AI tool will [action] in [time].',
  secret: 'I spent [time] studying [X]. Here\'s what nobody tells you...',
  opportunity: 'This is the biggest opportunity since [comparison].',
  mistake: 'I wasted [time/money] making these [N] mistakes. Don\'t repeat them.'
};

export default {
  getFullGuide,
  engagementWeights,
  contentMultipliers,
  optimalTimes,
  postingFrequency,
  tenCommandments,
  hookPatterns
};
