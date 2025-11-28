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
    language: "Italiano",
    tagline: "I migliori tour audio del mondo sono qui.",
    searchPlaceholder: "Cerca luoghi e attività",
    featuredDestinations: "Destinazioni in evidenza",
    mostPopularTours: "Tour più popolari",
    faqTitle: "Domande frequenti",
    cities: "Città",
    tours: "Tour",
    noResults: "Nessun risultato trovato",
    nResultsFound: "{{count}} risultati trovati",
    faq: {
      question1: "Come funzionano i tour audio?",
      answer1:
        "I tour audio di Roamway ti guidano attraverso le destinazioni utilizzando la navigazione basata su GPS. Ogni tour include più punti di interesse con commenti audio che si riproducono automaticamente quando arrivi in ogni posizione.",
      question2: "Ho bisogno di una connessione Internet?",
      answer2:
        "Puoi scaricare i tour per l'uso offline. Una volta scaricati, i tour funzionano completamente offline, perfetti per viaggiare senza piani dati.",
      question3: "I tour sono disponibili in più lingue?",
      answer3:
        "Sì! La maggior parte dei tour supporta più lingue. Seleziona la tua lingua preferita quando inizi un tour. Le lingue disponibili variano a seconda del tour.",
      question4: "Qual è la differenza tra tour gratuiti e premium?",
      answer4:
        "I tour gratuiti sono disponibili per tutti. I tour premium richiedono un abbonamento e includono contenuti esclusivi, contesto storico dettagliato e punti di interesse aggiuntivi. Abbonati per accedere a tutti i contenuti premium.",
      question5: "Posso mettere in pausa e riprendere un tour?",
      answer5:
        "Assolutamente! Puoi mettere in pausa in qualsiasi momento e riprendere più tardi. I tuoi progressi vengono salvati automaticamente, quindi puoi continuare da dove ti sei fermato.",
    },
  },
  profileScreen: {
    title: "Impostazioni",
    audio: "Audio",
    language: "Lingua",
    defaultSpeed: "Velocità predefinita",
    playback: "Riproduzione",
    autoAdvance: "Avanzamento automatico al successivo",
    data: "Dati",
    resetProgress: "Reimposta tutto il progresso",
    resetConfirm: "Tocca di nuovo per confermare",
    appVersion: "Roamway MVP v0.1.0",
    appTagline: "Tour cittadini incentrati sull'audio",
    alerts: {
      resetSuccess: "Progresso reimpostato con successo",
      failedToStartPlayback: "Impossibile avviare la riproduzione",
    },
  },
  tourDetailScreen: {
    tourNotFound: "Tour non trovato",
    directions: "Indicazioni",
    minutes: "minuti",
    stops: "fermate",
    visited: "visitato",
    playTour: "Riproduci Tour",
    subscribe: "Abbonati",
    premiumContent: "Contenuto Premium",
    pointsOfInterest: "Punti di interesse",
    tourRoute: "Percorso del tour",
    back: "Indietro",
    otherToursInCity: "Altri tour a {{city}}",
    alerts: {
      started: "{{tourTitle}} avviato",
      failedToStartPlayback: "Impossibile avviare la riproduzione",
      premiumSubscriptionRequired: "Questo tour richiede un abbonamento premium",
      noLocationData: "Nessun dato di posizione per questo POI",
    },
  },
  favoritesScreen: {
    title: "Preferiti",
    premium: "Premium",
    noFavorites: "Nessun preferito ancora",
    emptyState: "Tocca l'icona del cuore su qualsiasi tour per aggiungerlo ai tuoi preferiti",
  },
  purchasedScreen: {
    title: "Premium",
    noPremium: "Nessun tour premium disponibile",
    emptyState:
      "Abbonati per accedere ai tour premium con contenuti esclusivi. Inizia a esplorare per scoprire contenuti premium!",
  },
  cityDetailScreen: {
    cityNotFound: "Città non trovata",
    cities: "Città",
    tours: "{{count}} tour disponibili a {{cityName}}",
  },
  tourCard: {
    free: "Gratis",
    premium: "Premium",
    requiresSubscription: "Richiede Abbonamento",
  },
  tabs: {
    explore: "Esplora",
    favorites: "Preferiti",
    premium: "Premium",
    profile: "Profilo",
  },
}

export default it
