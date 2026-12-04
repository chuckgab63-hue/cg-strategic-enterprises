// Which file in src/pages renders each English path. App.tsx loads each page
// as its own chunk from this list, and the build (vite.config.ts) uses it to
// preload the right chunk in every pre-rendered page. Plain TypeScript with
// no React, so vite.config.ts can import it.
//
// Aliases render the same page; SeoHead points their canonical at the main
// path (src/i18n/meta.ts).
export const PAGE_FILES: [path: string, file: string][] = [
  ['', 'Home'],
  ['/automations', 'Automations'],
  ['/work/one-source-total-pest-control', 'OneSourceCaseStudy'],
  ['/cinematic', 'CinematicSequences'],
  ['/fluid', 'FluidDynamics'],
  ['/fluid-dynamics', 'FluidDynamics'],
  ['/ui-polish', 'UIPolish'],
  ['/skunkworks', 'Skunkworks'],
  ['/privacy', 'Privacy'],
  ['/terms', 'Terms'],
  ['/contact', 'Contact'],
  ['/meal-prep-calculator', 'MealPrepCalculator'],
  ['/website-check', 'WebsiteCheck'],
  ['/missed-call-calculator', 'MissedCallCalculator'],
  ['/missed-call-check', 'MissedCallCheck'],
  ['/faq', 'Faq'],
  ['/answering-service', 'AnsweringService'],
  ['/missed-call-rescue', 'MissedCallRescue'],
  ['/dm-rescue', 'DmRescue'],
  ['/pest-control', 'PestControl'],
  ['/lawn-care', 'LawnCare'],
  ['/meal-prep-ordering', 'MealPrepOrdering'],
  ['/meal-prep-ordering/features', 'MealPrepFeatures'],
  ['/meal-prep-ordering/features/subscriptions', 'MealPrepFeature'],
  ['/meal-prep-ordering/features/bigger-orders', 'MealPrepFeature'],
  ['/meal-prep-ordering/features/delivery-and-pickup', 'MealPrepFeature'],
  ['/meal-prep-ordering/features/kitchen-operations', 'MealPrepFeature'],
  ['/meal-prep-ordering/features/labels', 'MealPrepFeature'],
  ['/meal-prep-ordering/features/loyalty-and-referrals', 'MealPrepFeature'],
  ['/meal-prep-ordering/features/reviews-and-surveys', 'MealPrepFeature'],
  ['/meal-prep-ordering/features/reports-and-insights', 'MealPrepFeature'],
  ['/meal-prep-ordering/features/ai-tools', 'MealPrepFeature'],
  ['/meal-prep-ordering/features/bilingual-and-app', 'MealPrepFeature'],
  ['/meal-prep-ordering/features/getting-started', 'MealPrepFeature'],
  ['/demo-guide', 'DemoGuide'],
  ['/search-ai-visibility', 'SearchAiVisibility'],
  ['/videos', 'Videos'],
  ['/videos/missed-call-rescue-demo', 'VideoWatch'],
  ['/videos/dm-rescue-demo', 'VideoWatch'],
  ['/videos/meal-prep-ordering-tour', 'VideoWatch'],
  ['/videos/lawn-care-site-tour', 'VideoWatch'],
  ['/videos/pest-control-site-tour', 'VideoWatch'],
  // The QR landing page on the business cards. Pre-rendered like any other
  // page, but noindex and out of the sitemap (SiteRoute.unlisted in meta.ts).
  ['/start', 'Start'],
];

/** The page file for an English path ("/" for the home page), if it has one. */
export function pageFileFor(englishPath: string): string | undefined {
  const path = englishPath === '/' ? '' : englishPath;
  return PAGE_FILES.find(([p]) => p === path)?.[1];
}
