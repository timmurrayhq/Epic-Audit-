import { Platform, FeeTier, CurrencyConfig, DurationPreset, FAQItem } from "./types";

export const PLATFORMS: Platform[] = [
  { id: "google-search", name: "Google Search Ads", icon: "Search", minDailyBudget: 10 },
  { id: "google-display", name: "Google Display Ads", icon: "Monitor", minDailyBudget: 10 },
  { id: "youtube", name: "YouTube Ads", icon: "Youtube", minDailyBudget: 10 },
  { id: "facebook", name: "Facebook Ads", icon: "Facebook", minDailyBudget: 10 },
  { id: "instagram", name: "Instagram Ads", icon: "Instagram", minDailyBudget: 10 },
  { id: "facebook-instagram", name: "Facebook + Instagram", icon: "Users", minDailyBudget: 10 },
  { id: "snapchat", name: "Snapchat Ads", icon: "Camera", minDailyBudget: 10 },
  { id: "tiktok", name: "TikTok Ads", icon: "Music", minDailyBudget: 10 },
];

export const FEE_TIERS: FeeTier[] = [
  { minDaily: 10, maxDaily: 50, rate: 0.10 },
  { minDaily: 51, maxDaily: 100, rate: 0.125 },
  { minDaily: 101, maxDaily: 250, rate: 0.15 },
  { minDaily: 251, maxDaily: 500, rate: 0.175 },
  { minDaily: 501, maxDaily: Infinity, rate: 0.20 },
];

export const ONBOARDING = {
  firstPlatform: 197,
  additionalPlatform: 27,
};

export const TRANSFER_FEE_RATE = 0.07;

export const DURATION_PRESETS: DurationPreset[] = [
  { label: "7 days", days: 7 },
  { label: "14 days", days: 14 },
  { label: "30 days", days: 30 },
  { label: "60 days", days: 60 },
  { label: "90 days", days: 90 },
];

export const MIN_CUSTOM_DURATION = 7;
export const MAX_CUSTOM_DURATION = 365;

export const CURRENCIES: CurrencyConfig[] = [
  { code: "USD", symbol: "$", name: "US Dollar", rate: 1 },
  { code: "GBP", symbol: "£", name: "British Pound", rate: 0.79 },
  { code: "EUR", symbol: "€", name: "Euro", rate: 0.92 },
  { code: "AED", symbol: "د.إ", name: "UAE Dirham", rate: 3.67 },
  { code: "SAR", symbol: "﷼", name: "Saudi Riyal", rate: 3.75 },
  { code: "BHD", symbol: "BD", name: "Bahraini Dinar", rate: 0.38, decimals: 3 },
];

export const WHATS_INCLUDED = [
  "Campaign strategy & setup",
  "Ad creation & copywriting",
  "Audience targeting & segmentation",
  "Bid management & optimization",
  "A/B testing of ad variations",
  "Weekly performance reports",
  "Monthly strategy review calls",
  "Up to 3 campaign groups per platform",
  "Up to 6 ad variations per platform",
  "Conversion tracking setup",
];

export const WHATS_NOT_INCLUDED = [
  "Creative asset production (images, videos)",
  "Landing page design & development",
  "Unlimited campaign groups or ads",
  "Real-time live reporting dashboard",
  "Ad spend budget (paid directly to platforms)",
  "Third-party tool subscriptions",
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "How does the pricing work?",
    answer: "Your daily budget covers both the ad spend and our management fee. The management fee percentage varies based on your daily budget tier — lower budgets have a lower fee rate, and higher budgets have a higher rate to reflect the increased optimization work. If you use an Epic Ads managed account, a 7% handling fee also applies.",
  },
  {
    question: "What is the onboarding fee?",
    answer: "The onboarding fee covers initial campaign strategy, account setup, audience research, and ad creation. It's $197 for the first platform and $27 for each additional platform. This is a one-time fee charged at the start of your campaign.",
  },
  {
    question: "Can I use my own ad accounts?",
    answer: "Yes! You can use your own ad platform accounts (Google Ads, Meta Business, etc.). If you don't have accounts or prefer us to manage them, we offer Epic Ads managed accounts with a 7% handling fee on the ad spend.",
  },
  {
    question: "What's the minimum daily budget?",
    answer: "The minimum daily budget is $10 per platform. We recommend at least $30-50/day per platform for meaningful results, especially on competitive platforms like Google Search.",
  },
  {
    question: "How long should I run my campaign?",
    answer: "We recommend a minimum of 30 days to allow the platform algorithms to optimize and gather enough data. Shorter campaigns (7-14 days) work well for testing or event-based promotions.",
  },
  {
    question: "What platforms do you support?",
    answer: "We manage campaigns across Google (Search, Display, YouTube), Meta (Facebook, Instagram, or both), Snapchat, and TikTok. You can run campaigns on multiple platforms simultaneously.",
  },
  {
    question: "How do I get started?",
    answer: "Use the calculator above to estimate your costs, then book a free 15-minute discovery call. We'll discuss your goals, recommend a strategy, and get your campaigns launched within 5-7 business days of approval.",
  },
  {
    question: "Can I change my budget mid-campaign?",
    answer: "Yes, you can adjust your daily budget at any time. Changes in budget tier may affect the management fee percentage. We'll notify you of any fee changes before applying them.",
  },
];

export const BOOKING_URL = ""; // Go High Level embed URL — to be provided
