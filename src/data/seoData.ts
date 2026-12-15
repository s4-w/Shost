export interface SeoPageMeta {
  path: string;
  title: string; // <= 60 chars
  description: string; // <= 155 chars
  canonical: string;
  h1: string;
  keywords?: string[];
  type?: "website" | "article";
}

export const BASE_URL = "https://shost-services.com";

export const SEO_DATA: Record<string, SeoPageMeta> = {
  "/": {
    path: "/",
    title: "Conciergerie Airbnb Grenoble | SHOST Gestion Locative",
    description: "Conciergerie Airbnb Grenoble : gestion complète de votre logement, ménage hôtelier et accueil 24/7. Estimez vos revenus locatifs gratuitement en 2 minutes !",
    canonical: `${BASE_URL}/`,
    h1: "Conciergerie Airbnb à Grenoble : maximisez vos revenus locatifs",
    type: "website"
  },
  "/services": {
    path: "/services",
    title: "Services Conciergerie Airbnb Grenoble | SHOST",
    description: "Découvrez les services SHOST à Grenoble : création d'annonces, ménage hôtelier, accueil 24/7, blanchisserie et optimisation dynamique des prix.",
    canonical: `${BASE_URL}/services`,
    h1: "Services de conciergerie Airbnb à Grenoble et en Isère",
    type: "website"
  },
  "/tarifs": {
    path: "/tarifs",
    title: "Tarifs & Commission Conciergerie Grenoble | SHOST",
    description: "Commission de 20 % TTC sur les nuitées, sans abonnement ni frais cachés. Ménage facturé aux voyageurs. Estimation de vos revenus gratuite.",
    canonical: `${BASE_URL}/tarifs`,
    h1: "Tarifs & Commission de notre Conciergerie Airbnb",
    type: "website"
  },
  "/qui-sommes-nous": {
    path: "/qui-sommes-nous",
    title: "Qui Sommes-Nous ? Conciergerie SHOST Grenoble",
    description: "SHOST, conciergerie Airbnb fondée à Grenoble par Salah : un interlocuteur unique pour gérer votre location courte durée en Isère.",
    canonical: `${BASE_URL}/qui-sommes-nous`,
    h1: "Qui Sommes-Nous ? L'Excellence Alpine par SHOST",
    type: "website"
  },
  "/conciergerie-airbnb-grenoble": {
    path: "/conciergerie-airbnb-grenoble",
    title: "Conciergerie Airbnb Grenoble | Gestion courte durée | SHOST",
    description: "Conciergerie Airbnb à Grenoble : hyper-centre, Europole, Presqu'île, Île Verte. Annonce, voyageurs, ménage hôtelier et revenus suivis. Estimation gratuite.",
    canonical: `${BASE_URL}/conciergerie-airbnb-grenoble`,
    h1: "Conciergerie Airbnb à Grenoble : hyper-centre, Europole & Presqu'île",
    type: "website"
  },
  "/secteur-voiron": {
    path: "/secteur-voiron",
    title: "Conciergerie Airbnb Voiron & Pays Voironnais | SHOST",
    description: "Conciergerie Airbnb à Voiron et au lac de Paladru : Caves de la Chartreuse, Pays Voironnais. Gestion complète de votre location. Estimation gratuite.",
    canonical: `${BASE_URL}/secteur-voiron`,
    h1: "Conciergerie Airbnb à Voiron & dans le Pays Voironnais",
    type: "website"
  },
  "/secteur-echirolles": {
    path: "/secteur-echirolles",
    title: "Conciergerie Airbnb Échirolles & sud grenoblois | SHOST",
    description: "Conciergerie Airbnb à Échirolles : CHU site Sud, Alpexpo, tram A, Grand'Place. Gestion complète de votre logement et de vos voyageurs. Estimation gratuite.",
    canonical: `${BASE_URL}/secteur-echirolles`,
    h1: "Conciergerie Airbnb à Échirolles & dans l'agglomération sud",
    type: "website"
  },
  "/secteur-meylan": {
    path: "/secteur-meylan",
    title: "Conciergerie Airbnb Meylan & Inovallée | SHOST",
    description: "Conciergerie Airbnb à Meylan : Inovallée, Béalières, Haut-Meylan. Logements haut de gamme pour cadres et familles, gestion complète. Estimation gratuite.",
    canonical: `${BASE_URL}/secteur-meylan`,
    h1: "Conciergerie Airbnb à Meylan, Inovallée & Grésivaudan",
    type: "website"
  },
  "/secteur-saint-martin-d-heres": {
    path: "/secteur-saint-martin-d-heres",
    title: "Conciergerie Airbnb Saint-Martin-d'Hères & campus | SHOST",
    description: "Conciergerie Airbnb à Saint-Martin-d'Hères : domaine universitaire, trams B et C, gare de Gières. Gestion complète de votre location. Estimation gratuite.",
    canonical: `${BASE_URL}/secteur-saint-martin-d-heres`,
    h1: "Conciergerie Airbnb à Saint-Martin-d'Hères & sur le campus",
    type: "website"
  },
  "/secteur-gresivaudan": {
    path: "/secteur-gresivaudan",
    title: "Conciergerie Airbnb Grésivaudan, 7 Laux & Allevard | SHOST",
    description: "Conciergerie Airbnb dans le Grésivaudan : Crolles, 7 Laux, Collet d'Allevard, Allevard-les-Bains. Gestion complète de votre location. Estimation gratuite.",
    canonical: `${BASE_URL}/secteur-gresivaudan`,
    h1: "Conciergerie Airbnb dans la vallée du Grésivaudan",
    type: "website"
  },
  "/blog": {
    path: "/blog",
    title: "Blog Gestion Locative & Airbnb Grenoble | SHOST",
    description: "Guides pratiques, rentabilité et réglementation de la location saisonnière à Grenoble et en Isère, par une conciergerie locale.",
    canonical: `${BASE_URL}/blog`,
    h1: "Blog SHOST : Conseils & Réglementation Airbnb en Isère",
    type: "website"
  },
  "/blog/classement-meuble-de-tourisme-grenoble": {
    path: "/blog/classement-meuble-de-tourisme-grenoble",
    title: "Classer son meublé de tourisme à Grenoble : démarche et fiscalité",
    description: "Classement en étoiles d'un meublé de tourisme à Grenoble et en Isère : démarche, durée, coût de la visite et impact sur l'impôt depuis 2025 (abattement 50 % contre 30 %).",
    canonical: `${BASE_URL}/blog/classement-meuble-de-tourisme-grenoble`,
    h1: "Classer son meublé de tourisme à Grenoble : démarche, coût et avantage fiscal",
    type: "article"
  },
  "/blog/heriter-appartement-grenoble-vendre-ou-louer": {
    path: "/blog/heriter-appartement-grenoble-vendre-ou-louer",
    title: "Appartement hérité à Grenoble : vendre ou louer ?",
    description: "Vendre, louer à l'année ou louer en courte durée un appartement hérité à Grenoble : les trois options, les règles de l'indivision et les démarches.",
    canonical: `${BASE_URL}/blog/heriter-appartement-grenoble-vendre-ou-louer`,
    h1: "Hériter d'un appartement à Grenoble : le vendre, le louer à l'année ou en courte durée ?",
    type: "article"
  },
  "/blog/louer-residence-principale-airbnb-grenoble": {
    path: "/blog/louer-residence-principale-airbnb-grenoble",
    title: "Louer sa résidence principale sur Airbnb à Grenoble (2026)",
    description: "120 nuits par an, numéro d'enregistrement, copropriété, sanctions : les règles pour louer sa résidence principale en meublé de tourisme à Grenoble.",
    canonical: `${BASE_URL}/blog/louer-residence-principale-airbnb-grenoble`,
    h1: "Louer sa résidence principale sur Airbnb à Grenoble : 120 nuits, déclaration et règles 2026",
    type: "article"
  },
  "/blog/taxe-de-sejour-grenoble": {
    path: "/blog/taxe-de-sejour-grenoble",
    title: "Taxe de séjour à Grenoble : tarifs et calcul pour un meublé",
    description: "5 % de la nuitée par personne, plafond de 4,18 €, 10 % pour le Département : le calcul de la taxe de séjour d'un meublé à Grenoble, avec un exemple.",
    canonical: `${BASE_URL}/blog/taxe-de-sejour-grenoble`,
    h1: "Taxe de séjour à Grenoble : combien paient vos voyageurs et qui la reverse",
    type: "article"
  },
  "/blog/combien-rapporte-un-airbnb-a-grenoble": {
    path: "/blog/combien-rapporte-un-airbnb-a-grenoble",
    title: "Combien Rapporte un Airbnb à Grenoble en 2026 ?",
    description: "Chiffres clés, loyers réels, taux d'occupation et simulation de rentabilité pour un meublé touristique à Grenoble selon la localisation et le standing.",
    canonical: `${BASE_URL}/blog/combien-rapporte-un-airbnb-a-grenoble`,
    h1: "Combien Rapporte Réellement un Airbnb à Grenoble en 2026 ?",
    type: "article"
  },
  "/blog/reglementation-location-saisonniere-isere": {
    path: "/blog/reglementation-location-saisonniere-isere",
    title: "Réglementation Location Saisonnière Isère & Grenoble",
    description: "Règles 2026 pour louer sur Airbnb à Grenoble et en Isère : déclaration en mairie, plafond 120 jours, numéro d'enregistrement et taxe de séjour.",
    canonical: `${BASE_URL}/blog/reglementation-location-saisonniere-isere`,
    h1: "Réglementation Airbnb à Grenoble & en Isère : Le Guide 2026",
    type: "article"
  },
  "/blog/conciergerie-ou-gestion-solo": {
    path: "/blog/conciergerie-ou-gestion-solo",
    title: "Conciergerie ou Gestion Solo Airbnb ? Comparatif",
    description: "Faut-il gérer seul son Airbnb ou faire appel à une conciergerie à Grenoble ? Comparatif détaillé du temps passé, des revenus nets et de la tranquillité.",
    canonical: `${BASE_URL}/blog/conciergerie-ou-gestion-solo`,
    h1: "Conciergerie Airbnb vs Gestion en Solo : Le Vrai Comparatif",
    type: "article"
  },
  "/mentions-legales": {
    path: "/mentions-legales",
    title: "Mentions Légales | SHOST Conciergerie Grenoble",
    description: "Consultez les mentions légales du site de conciergerie SHOST : éditeur, hébergeur, propriété intellectuelle et responsabilités juridiques.",
    canonical: `${BASE_URL}/mentions-legales`,
    h1: "Mentions Légales - SHOST Conciergerie",
    type: "website"
  },
  "/politique-de-confidentialite": {
    path: "/politique-de-confidentialite",
    title: "Politique de Confidentialité RGPD | SHOST",
    description: "Politique de confidentialité et protection des données personnelles (RGPD) du site SHOST Conciergerie à Grenoble. Vos droits et notre engagement.",
    canonical: `${BASE_URL}/politique-de-confidentialite`,
    h1: "Politique de Confidentialité & Protection des Données (RGPD)",
    type: "website"
  },
  "/politique-cookies": {
    path: "/politique-cookies",
    title: "Politique des Cookies | SHOST Conciergerie",
    description: "Information sur l'utilisation des cookies et traceurs sur le site SHOST Conciergerie. Paramétrez et modifiez vos préférences à tout moment.",
    canonical: `${BASE_URL}/politique-cookies`,
    h1: "Politique de Gestion des Cookies & Traceurs",
    type: "website"
  },
  "/cgv": {
    path: "/cgv",
    title: "Conditions Générales de Vente & Prestations | SHOST",
    description: "Consultez les Conditions Générales de Vente et de prestations de services de conciergerie privée et gestion locative SHOST à Grenoble.",
    canonical: `${BASE_URL}/cgv`,
    h1: "Conditions Générales de Vente & Prestations de Services (CGV)",
    type: "website"
  },
  "/404": {
    path: "/404",
    title: "Page Non Trouvée - 404 | SHOST Conciergerie",
    description: "La page que vous recherchez semble introuvable. Retrouvez nos services de conciergerie Airbnb à Grenoble et estimez vos revenus locatifs.",
    canonical: "",
    h1: "Page Non Trouvée (Erreur 404)",
    type: "website"
  }
};
