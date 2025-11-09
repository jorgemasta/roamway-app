import { Translations } from "./en"

const de: Translations = {
  common: {
    ok: "OK!",
    cancel: "Abbrechen",
    back: "Zurück",
    success: "Erfolg",
    error: "Fehler",
    playing: "Wiedergabe",
    premiumContent: "Premium-Inhalt",
    locationUnavailable: "Standort nicht verfügbar",
    maybeLater: "Vielleicht später",
    viewPlans: "Pläne anzeigen",
  },
  welcomeScreen: {
    postscript:
      "psst  — Das ist wahrscheinlich nicht so, wie Ihre App aussehen wird. (Es sei denn, Ihr Designer hat Ihnen diese Bildschirme übergeben, und in diesem Fall, versenden Sie sie!)",
    readyForLaunch: "Ihre App, fast bereit für den Start!",
    exciting: "(ohh, das ist aufregend!)",
  },
  errorScreen: {
    title: "Etwas ist schief gelaufen!",
    friendlySubtitle:
      "Dies ist der Bildschirm, den Ihre Benutzer in der Produktion sehen, wenn ein Fehler auftritt. Sie möchten diese Nachricht anpassen (befindet sich in `app/i18n/de.ts`) und wahrscheinlich auch das Layout (`app/screens/ErrorScreen`). Wenn Sie dies vollständig entfernen möchten, überprüfen Sie `app/app.tsx` für die <ErrorBoundary> Komponente.",
    reset: "APP ZURÜCKSETZEN",
  },
  emptyStateComponent: {
    generic: {
      heading: "So leer... so traurig",
      content:
        "Noch keine Daten gefunden. Versuchen Sie, auf die Schaltfläche zu klicken, um die App zu aktualisieren oder neu zu laden.",
      button: "Lassen Sie uns das noch einmal versuchen",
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
        "Free tours give you access to basic content. Premium tours include exclusive content, detailed historical context, and additional points of interest. You can upgrade to premium within the app.",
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
    buyNow: "Buy Now",
    pointsOfInterest: "Points of Interest",
    tourRoute: "Tour-Route",
    back: "Back",
    otherToursInCity: "Weitere Touren in {{city}}",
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
    title: "Purchased",
    noPurchased: "No purchased tours",
    emptyState:
      "Premium tours you purchase will appear here. Start exploring to discover premium content!",
  },
  cityDetailScreen: {
    cityNotFound: "City not found",
    cities: "Cities",
    tours: "{{count}} tours available in {{cityName}}",
  },
  tourCard: {
    free: "Free",
    purchasedOn: "Purchased on {{date}}",
  },
  tabs: {
    explore: "Erkunden",
    favorites: "Favoriten",
    purchased: "Gekauft",
    profile: "Profil",
  },
}

export default de
