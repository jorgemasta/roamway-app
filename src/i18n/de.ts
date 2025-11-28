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
    language: "Deutsch",
    tagline: "Die besten Audioguides der Welt sind hier.",
    searchPlaceholder: "Orte und Aktivitäten suchen",
    featuredDestinations: "Ausgewählte Reiseziele",
    mostPopularTours: "Beliebteste Touren",
    faqTitle: "Häufig gestellte Fragen",
    cities: "Städte",
    tours: "Touren",
    noResults: "Keine Ergebnisse gefunden",
    nResultsFound: "{{count}} Ergebnisse gefunden",
    faq: {
      question1: "Wie funktionieren Audioguides?",
      answer1:
        "Roamway Audioguides führen Sie mit GPS-basierter Navigation durch Reiseziele. Jede Tour umfasst mehrere Sehenswürdigkeiten mit Audiokommentaren, die automatisch abgespielt werden, wenn Sie an jedem Ort ankommen.",
      question2: "Benötige ich eine Internetverbindung?",
      answer2:
        "Sie können Touren für die Offline-Nutzung herunterladen. Einmal heruntergeladen, funktionieren Touren vollständig offline, perfekt für Reisen ohne Datenpläne.",
      question3: "Sind die Touren in mehreren Sprachen verfügbar?",
      answer3:
        "Ja! Die meisten Touren unterstützen mehrere Sprachen. Wählen Sie Ihre bevorzugte Sprache beim Starten einer Tour. Die verfügbaren Sprachen variieren je nach Tour.",
      question4: "Was ist der Unterschied zwischen kostenlosen und Premium-Touren?",
      answer4:
        "Kostenlose Touren sind für alle verfügbar. Premium-Touren erfordern ein Abonnement und enthalten exklusive Inhalte, detaillierten historischen Kontext und zusätzliche Sehenswürdigkeiten. Abonnieren Sie, um Zugang zu allen Premium-Inhalten zu erhalten.",
      question5: "Kann ich eine Tour pausieren und fortsetzen?",
      answer5:
        "Absolut! Sie können jederzeit pausieren und später fortsetzen. Ihr Fortschritt wird automatisch gespeichert, sodass Sie dort weitermachen können, wo Sie aufgehört haben.",
    },
  },
  profileScreen: {
    title: "Einstellungen",
    audio: "Audio",
    language: "Sprache",
    defaultSpeed: "Standardgeschwindigkeit",
    playback: "Wiedergabe",
    autoAdvance: "Automatisch zum nächsten",
    data: "Daten",
    resetProgress: "Gesamten Fortschritt zurücksetzen",
    resetConfirm: "Erneut tippen zum Bestätigen",
    appVersion: "Roamway MVP v0.1.0",
    appTagline: "Audio-zentrierte Stadtführungen",
    alerts: {
      resetSuccess: "Fortschritt erfolgreich zurückgesetzt",
      failedToStartPlayback: "Wiedergabe konnte nicht gestartet werden",
    },
  },
  tourDetailScreen: {
    tourNotFound: "Tour nicht gefunden",
    directions: "Wegbeschreibung",
    minutes: "Minuten",
    stops: "Stopps",
    visited: "besucht",
    playTour: "Tour abspielen",
    subscribe: "Abonnieren",
    premiumContent: "Premium-Inhalt",
    pointsOfInterest: "Sehenswürdigkeiten",
    tourRoute: "Tour-Route",
    back: "Zurück",
    otherToursInCity: "Weitere Touren in {{city}}",
    alerts: {
      started: "{{tourTitle}} gestartet",
      failedToStartPlayback: "Wiedergabe konnte nicht gestartet werden",
      premiumSubscriptionRequired: "Diese Tour erfordert ein Premium-Abonnement",
      noLocationData: "Keine Standortdaten für diesen POI",
    },
  },
  favoritesScreen: {
    title: "Favoriten",
    premium: "Premium",
    noFavorites: "Noch keine Favoriten",
    emptyState:
      "Tippen Sie auf das Herzsymbol bei einer Tour, um sie zu Ihren Favoriten hinzuzufügen",
  },
  purchasedScreen: {
    title: "Premium",
    noPremium: "Keine Premium-Touren verfügbar",
    emptyState:
      "Abonnieren Sie, um Premium-Touren mit exklusiven Inhalten freizuschalten. Beginnen Sie zu erkunden, um Premium-Inhalte zu entdecken!",
  },
  cityDetailScreen: {
    cityNotFound: "Stadt nicht gefunden",
    cities: "Städte",
    tours: "{{count}} Touren verfügbar in {{cityName}}",
  },
  tourCard: {
    free: "Kostenlos",
    premium: "Premium",
    requiresSubscription: "Abonnement erforderlich",
  },
  tabs: {
    explore: "Erkunden",
    favorites: "Favoriten",
    premium: "Premium",
    profile: "Profil",
  },
}

export default de
