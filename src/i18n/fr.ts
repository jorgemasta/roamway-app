import { Translations } from "./en"

const fr: Translations = {
  common: {
    ok: "OK !",
    cancel: "Annuler",
    back: "Retour",
    success: "Succès",
    error: "Erreur",
    playing: "Lecture",
    premiumContent: "Contenu Premium",
    locationUnavailable: "Emplacement indisponible",
    maybeLater: "Peut-être plus tard",
    viewPlans: "Voir les Plans",
  },
  welcomeScreen: {
    postscript:
      "psst  — Ce n'est probablement pas à quoi ressemble votre application. (À moins que votre designer ne vous ait donné ces écrans, dans ce cas, mettez la en prod !)",
    readyForLaunch: "Votre application, presque prête pour le lancement !",
    exciting: "(ohh, c'est excitant !)",
  },
  errorScreen: {
    title: "Quelque chose s'est mal passé !",
    friendlySubtitle:
      "C'est l'écran que vos utilisateurs verront en production lorsqu'une erreur sera lancée. Vous voudrez personnaliser ce message (situé dans `app/i18n/fr.ts`) et probablement aussi la mise en page (`app/screens/ErrorScreen`). Si vous voulez le supprimer complètement, vérifiez `app/app.tsx` pour le composant <ErrorBoundary>.",
    reset: "RÉINITIALISER L'APPLICATION",
  },
  emptyStateComponent: {
    generic: {
      heading: "Si vide... si triste",
      content:
        "Aucune donnée trouvée pour le moment. Essayez de cliquer sur le bouton pour rafraîchir ou recharger l'application.",
      button: "Essayons à nouveau",
    },
  },
  exploreScreen: {
    brandName: "Roamway",
    language: "Français",
    tagline: "Les meilleures visites audio au monde sont ici.",
    searchPlaceholder: "Rechercher des lieux et activités",
    featuredDestinations: "Destinations en vedette",
    mostPopularTours: "Visites les plus populaires",
    faqTitle: "Questions fréquemment posées",
    cities: "Villes",
    tours: "Visites",
    noResults: "Aucun résultat trouvé",
    nResultsFound: "{{count}} résultats trouvés",
    faq: {
      question1: "Comment fonctionnent les visites audio ?",
      answer1:
        "Les visites audio Roamway vous guident à travers les destinations. Chaque visite comprend plusieurs points d'intérêt avec des commentaires audio.",
      question2: "Ai-je besoin d'une connexion Internet ?",
      answer2: "Oui, une connexion Internet est requise pour utiliser les visites.",
      question3: "Les visites sont-elles disponibles en plusieurs langues ?",
      answer3:
        "Oui ! La plupart des visites prennent en charge plusieurs langues. Sélectionnez votre langue préférée lors du démarrage d'une visite. Les langues disponibles varient selon la visite.",
      question5: "Puis-je mettre en pause et reprendre une visite ?",
      answer5:
        "Absolument ! Vous pouvez mettre en pause à tout moment et reprendre plus tard. Votre progression est automatiquement enregistrée, vous pouvez donc continuer là où vous vous êtes arrêté.",
    },
  },
  profileScreen: {
    title: "Paramètres",
    audio: "Audio",
    language: "Langue",
    defaultSpeed: "Vitesse par défaut",
    playback: "Lecture",
    autoAdvance: "Avancer automatiquement au suivant",
    data: "Données",
    resetProgress: "Réinitialiser tout le progrès",
    resetConfirm: "Appuyez à nouveau pour confirmer",
    appVersion: "Roamway MVP v0.1.0",
    appTagline: "Visites de ville axées sur l'audio",
    alerts: {
      resetSuccess: "Progrès réinitialisé avec succès",
      failedToStartPlayback: "Échec du démarrage de la lecture",
    },
  },
  tourDetailScreen: {
    tourNotFound: "Visite non trouvée",
    directions: "Itinéraires",
    minutes: "minutes",
    stops: "arrêts",
    visited: "visité",
    playTour: "Lancer la visite",
    subscribe: "S'abonner",
    premiumContent: "Contenu Premium",
    pointsOfInterest: "Points d'intérêt",
    tourRoute: "Itinéraire du tour",
    back: "Retour",
    otherToursInCity: "Autres tours à {{city}}",
    alerts: {
      started: "{{tourTitle}} démarré",
      failedToStartPlayback: "Échec du démarrage de la lecture",
      premiumSubscriptionRequired: "Cette visite nécessite un abonnement premium",
      noLocationData: "Aucune donnée de localisation pour ce POI",
    },
  },
  favoritesScreen: {
    title: "Favoris",
    premium: "Premium",
    noFavorites: "Aucun favori pour le moment",
    emptyState: "Appuyez sur l'icône cœur sur n'importe quelle visite pour l'ajouter à vos favoris",
  },
  purchasedScreen: {
    title: "Premium",
    noPremium: "Aucune visite premium disponible",
    emptyState:
      "Abonnez-vous pour accéder aux visites premium avec du contenu exclusif. Commencez à explorer pour découvrir du contenu premium !",
  },
  cityDetailScreen: {
    cityNotFound: "Ville non trouvée",
    cities: "Villes",
    tours: "{{count}} visites disponibles à {{cityName}}",
  },
  tourCard: {
    free: "Gratuit",
    premium: "Premium",
    requiresSubscription: "Nécessite un Abonnement",
  },
  tabs: {
    explore: "Explorer",
    favorites: "Favoris",
    premium: "Premium",
    profile: "Profil",
  },
  viewingHintSheet: {
    positionYourself: "Positionnez-vous",
    standAt: "Placez-vous à",
    startListening: "Commencer l'écoute",
    continueToNext: "Continuer vers le prochain arrêt",
    coordinatesDisclaimer: "Les coordonnées sont approximatives et peuvent varier légèrement",
    getDirections: "Itinéraire",
    whenReadyPressPlay: "Quand vous êtes prêt, appuyez sur play",
  },
}

export default fr
