import { Translations } from "./en"

const it: Translations = {
  common: {
    ok: "OK!",
    cancel: "Annulla",
    back: "Indietro",
    success: "Successo",
    error: "Errore",
    playing: "Riproduzione",
    premiumContent: "Contenuto Premium",
    locationUnavailable: "Posizione non disponibile",
    maybeLater: "Forse più tardi",
    viewPlans: "Visualizza Piani",
  },
  welcomeScreen: {
    postscript:
      "psst  — Questo probabilmente non è il modo in cui apparirà la tua app. (A meno che il tuo designer non ti abbia consegnato questi schermi, e in quel caso, spediscilo!)",
    readyForLaunch: "La tua app, quasi pronta per il lancio!",
    exciting: "(ohh, questo è eccitante!)",
  },
  errorScreen: {
    title: "Qualcosa è andato storto!",
    friendlySubtitle:
      "Questa è la schermata che i tuoi utenti vedranno in produzione quando viene generato un errore. Vorrai personalizzare questo messaggio (situato in `app/i18n/it.ts`) e probabilmente anche il layout (`app/screens/ErrorScreen`). Se vuoi rimuoverlo completamente, controlla `app/app.tsx` per il componente <ErrorBoundary>.",
    reset: "REIMPOSTA APP",
  },
  emptyStateComponent: {
    generic: {
      heading: "Così vuoto... così triste",
      content:
        "Nessun dato trovato ancora. Prova a fare clic sul pulsante per aggiornare o ricaricare l'app.",
      button: "Proviamo di nuovo",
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
    buyNow: "Buy now",
    pointsOfInterest: "Points of Interest",
    tourRoute: "Percorso del tour",
    back: "Back",
    otherToursInCity: "Altri tour a {{city}}",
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
    explore: "Esplora",
    favorites: "Preferiti",
    purchased: "Acquistati",
    profile: "Profilo",
  },
}

export default it
