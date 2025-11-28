const en = {
  common: {
    ok: "OK!",
    cancel: "Cancel",
    back: "Back",
    success: "Success",
    error: "Error",
    playing: "Playing",
    premiumContent: "Premium Content",
    locationUnavailable: "Location unavailable",
    maybeLater: "Maybe Later",
    viewPlans: "View Plans",
  },
  welcomeScreen: {
    postscript:
      "psst  — This probably isn't what your app looks like. (Unless your designer handed you these screens, and in that case, ship it!)",
    readyForLaunch: "Your app, almost ready for launch!",
    exciting: "(ohh, this is exciting!)",
  },
  errorScreen: {
    title: "Something went wrong!",
    friendlySubtitle:
      "This is the screen that your users will see in production when an error is thrown. You'll want to customize this message (located in `app/i18n/en.ts`) and probably the layout as well (`app/screens/ErrorScreen`). If you want to remove this entirely, check `app/app.tsx` for the <ErrorBoundary> component.",
    reset: "RESET APP",
  },
  emptyStateComponent: {
    generic: {
      heading: "So empty... so sad",
      content: "No data found yet. Try clicking the button to refresh or reload the app.",
      button: "Let's try this again",
    },
  },
  exploreScreen: {
    brandName: "Roamway",
    language: "English",
    tagline: "The world's best audio tours are here.",
    searchPlaceholder: "Search places and activities",
    featuredDestinations: "Featured destinations",
    mostPopularTours: "Most popular tours",
    faqTitle: "Frequently Asked Questions",
    cities: "Cities",
    tours: "Tours",
    noResults: "No results found",
    nResultsFound: "{{count}} results found",
    faq: {
      question1: "How do audio tours work?",
      answer1:
        "Roamway audio tours guide you through destinations using GPS-based navigation. Each tour includes multiple points of interest with audio commentary that plays automatically as you arrive at each location.",
      question2: "Do I need an internet connection?",
      answer2:
        "You can download tours for offline use. Once downloaded, tours work completely offline, perfect for traveling without data plans.",
      question3: "Are the tours available in multiple languages?",
      answer3:
        "Yes! Most tours support multiple languages. Select your preferred language when starting a tour. Available languages vary by tour.",
      question4: "What is the difference between free and premium tours?",
      answer4:
        "Free tours are available to everyone. Premium tours require a subscription and include exclusive content, detailed historical context, and additional points of interest. Subscribe to access all premium content.",
      question5: "Can I pause and resume a tour?",
      answer5:
        "Absolutely! You can pause at any time and resume later. Your progress is automatically saved, so you can continue from where you left off.",
    },
  },
  profileScreen: {
    title: "Settings",
    audio: "Audio",
    language: "Language",
    defaultSpeed: "Default Speed",
    playback: "Playback",
    autoAdvance: "Auto-advance to next",
    data: "Data",
    resetProgress: "Reset all progress",
    resetConfirm: "Tap again to confirm",
    appVersion: "Roamway MVP v0.1.0",
    appTagline: "Audio-first city tours",
    alerts: {
      resetSuccess: "Progress reset successfully",
      failedToStartPlayback: "Failed to start playback",
    },
  },
  tourDetailScreen: {
    tourNotFound: "Tour not found",
    directions: "Directions",
    minutes: "minutes",
    stops: "stops",
    visited: "visited",
    playTour: "Play Tour",
    subscribe: "Subscribe",
    premiumContent: "Premium Content",
    pointsOfInterest: "Points of Interest",
    tourRoute: "Tour route",
    back: "Back",
    otherToursInCity: "Other tours in {{city}}",
    alerts: {
      started: "Started {{tourTitle}}",
      failedToStartPlayback: "Failed to start playback",
      premiumSubscriptionRequired: "This tour requires a premium subscription",
      noLocationData: "No location data for this POI",
    },
  },
  favoritesScreen: {
    title: "Favorites",
    premium: "Premium",
    noFavorites: "No favorites yet",
    emptyState: "Tap the heart icon on any tour to add it to your favorites",
  },
  purchasedScreen: {
    title: "Premium",
    noPremium: "No premium tours available",
    emptyState:
      "Subscribe to access premium tours with exclusive content. Start exploring to discover premium content!",
  },
  cityDetailScreen: {
    cityNotFound: "City not found",
    cities: "Cities",
    tours: "{{count}} tours available in {{cityName}}",
  },
  tourCard: {
    free: "Free",
    premium: "Premium",
    requiresSubscription: "Requires Subscription",
  },
  tabs: {
    explore: "Explore",
    favorites: "Favorites",
    premium: "Premium",
    profile: "Profile",
  },
}

export default en
export type Translations = typeof en
