import { Translations } from "./en"

const es: Translations = {
  common: {
    ok: "¡OK!",
    cancel: "Cancelar",
    back: "Volver",
    success: "Éxito",
    error: "Error",
    playing: "Reproduciendo",
    premiumContent: "Contenido Premium",
    locationUnavailable: "Ubicación no disponible",
    maybeLater: "Quizás más tarde",
    viewPlans: "Ver Planes",
  },
  welcomeScreen: {
    postscript:
      "psst — Esto probablemente no es cómo se va a ver tu app. (A menos que tu diseñador te haya enviado estas pantallas, y en ese caso, ¡lánzalas en producción!)",
    readyForLaunch: "Tu app, casi lista para su lanzamiento",
    exciting: "(¡ohh, esto es emocionante!)",
  },
  errorScreen: {
    title: "¡Algo salió mal!",
    friendlySubtitle:
      "Esta es la pantalla que verán tus usuarios en producción cuando haya un error. Vas a querer personalizar este mensaje (que está ubicado en `app/i18n/es.ts`) y probablemente también su diseño (`app/screens/ErrorScreen`). Si quieres eliminarlo completamente, revisa `app/app.tsx` y el componente <ErrorBoundary>.",
    reset: "REINICIA LA APP",
  },
  emptyStateComponent: {
    generic: {
      heading: "Muy vacío... muy triste",
      content:
        "No se han encontrado datos por el momento. Intenta darle clic en el botón para refrescar o recargar la app.",
      button: "Intentemos de nuevo",
    },
  },
  exploreScreen: {
    brandName: "Roamway",
    language: "Español",
    tagline: "Las mejores audioguías del mundo están aquí.",
    searchPlaceholder: "Buscar lugares y actividades",
    featuredDestinations: "Destinos destacados",
    mostPopularTours: "Tours más populares",
    faqTitle: "Preguntas Frecuentes",
    cities: "Ciudades",
    tours: "Tours",
    noResults: "No se encontraron resultados",
    nResultsFound: "{{count}} resultados encontrados",
    faq: {
      question1: "¿Cómo funcionan las audioguías?",
      answer1:
        "Las audioguías de Roamway te guían por destinos. Cada tour incluye múltiples puntos de interés con comentarios de audio.",
      question2: "¿Necesito conexión a internet?",
      answer2:
        "Sí, se requiere una conexión a internet para usar los tours.",
      question3: "¿Están los tours disponibles en múltiples idiomas?",
      answer3:
        "¡Sí! La mayoría de los tours soportan múltiples idiomas. Selecciona tu idioma preferido al iniciar un tour. Los idiomas disponibles varían según el tour.",
      question5: "¿Puedo pausar y reanudar un tour?",
      answer5:
        "¡Absolutamente! Puedes pausar en cualquier momento y reanudar más tarde. Tu progreso se guarda automáticamente, así que puedes continuar desde donde lo dejaste.",
    },
  },
  profileScreen: {
    title: "Configuración",
    audio: "Audio",
    language: "Idioma",
    defaultSpeed: "Velocidad por defecto",
    playback: "Reproducción",
    autoAdvance: "Avanzar automáticamente al siguiente",
    data: "Datos",
    resetProgress: "Restablecer todo el progreso",
    resetConfirm: "Toca de nuevo para confirmar",
    appVersion: "Roamway MVP v0.1.0",
    appTagline: "Tours urbanos centrados en audio",
    alerts: {
      resetSuccess: "Progreso restablecido exitosamente",
      failedToStartPlayback: "Error al iniciar la reproducción",
    },
  },
  tourDetailScreen: {
    tourNotFound: "Tour no encontrado",
    directions: "Direcciones",
    minutes: "minutos",
    stops: "paradas",
    visited: "visitado",
    playTour: "Reproducir Tour",
    subscribe: "Suscribirse",
    premiumContent: "Contenido Premium",
    pointsOfInterest: "Puntos de Interés",
    tourRoute: "Ruta del tour",
    back: "Volver",
    otherToursInCity: "Otros tours en {{city}}",
    alerts: {
      started: "Iniciado {{tourTitle}}",
      failedToStartPlayback: "Error al iniciar la reproducción",
      premiumSubscriptionRequired: "Este tour requiere una suscripción premium",
      noLocationData: "No hay datos de ubicación para este POI",
    },
  },
  favoritesScreen: {
    title: "Favoritos",
    premium: "Premium",
    noFavorites: "Aún no hay favoritos",
    emptyState: "Toca el icono de corazón en cualquier tour para agregarlo a tus favoritos",
  },
  purchasedScreen: {
    title: "Premium",
    noPremium: "No hay tours premium disponibles",
    emptyState:
      "Suscríbete para acceder a tours premium con contenido exclusivo. ¡Comienza a explorar para descubrir contenido premium!",
  },
  cityDetailScreen: {
    cityNotFound: "Ciudad no encontrada",
    cities: "Ciudades",
    tours: "{{count}} tours disponibles en {{cityName}}",
  },
  tourCard: {
    free: "Gratis",
    premium: "Premium",
    requiresSubscription: "Requiere Suscripción",
  },
  tabs: {
    explore: "Explorar",
    favorites: "Favoritos",
    premium: "Premium",
    profile: "Perfil",
  },
  viewingHintSheet: {
    positionYourself: "Posiciónate",
    standAt: "Párate en",
    startListening: "Empezar a escuchar",
    continueToNext: "Continuar a la siguiente parada",
    coordinatesDisclaimer: "Las coordenadas son aproximadas y pueden variar ligeramente",
    getDirections: "Cómo llegar",
    whenReadyPressPlay: "Cuando estés listo, pulsa play",
  },
}

export default es
