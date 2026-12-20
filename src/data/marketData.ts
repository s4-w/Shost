// Données de marché de l'estimateur SHOST. Mise à jour à la demande (script build_data.py).
// Ne pas modifier à la main : chiffres relevés sur les sources ci-dessous.

export const MARKET = {
  "majLe": "2026-12-20",
  "periode": "décembre 2025 – novembre 2026 (12 mois glissants)",
  "tauxEurUsd": 1.1543,
  "sources": [
    {
      "nom": "AirDNA",
      "detail": "annonces actives, occupation, prix moyen par nuit et revenu par commune (Airbnb, Vrbo, Booking.com), mise à jour du 15 décembre 2026",
      "url": "https://www.airdna.co/vacation-rental-data/app/fr/auvergne-rhone-alpes/grenoble/overview"
    },
    {
      "nom": "AirROI",
      "detail": "saisonnalité mensuelle et prix par nuit selon la taille du logement, mise à jour du 31 octobre 2026",
      "url": "https://www.airroi.com/airbnb-data/france/auvergne-rh%C3%B4ne-alpes/grenoble"
    },
    {
      "nom": "Banque de France",
      "detail": "conversion dollar → euro au taux moyen des 12 mois (1.1543 $ pour 1 €)",
      "url": "https://www.banque-france.fr/fr/statistiques/taux-et-cours"
    }
  ],
  "fraisAirbnb": {
    "taux": 0.155,
    "tva": 0.2,
    "detail": "Frais de service unique Airbnb de 15,5 % à la charge de l'hôte en France depuis le 13 octobre 2026, plus TVA de 20 %"
  },
  "saisonnalite": {
    "ville": [0.932, 0.973, 1.005, 0.879, 0.885, 1.005, 1.05, 0.994, 1.085, 1.106, 1.0, 1.086],
    "montagne": [1.124, 2.07, 1.073, 0.726, 0.791, 0.808, 1.206, 1.294, 0.629, 0.594, 0.516, 1.168]
  },
  "tailles": {
    "ville": {
      "studio": { "prix": 0.677, "occ": 1.008, "n": 212 },
      "t2": { "prix": 0.895, "occ": 1.008, "n": 520 },
      "t3": { "prix": 1.214, "occ": 1.032, "n": 198 },
      "t4": { "prix": 1.572, "occ": 0.912, "n": 107 },
      "t5": { "prix": 1.853, "occ": 0.864, "n": 23 }
    },
    "montagne": {
      "studio": { "prix": 0.661, "occ": 0.912, "n": 482 },
      "t2": { "prix": 0.867, "occ": 1.046, "n": 505 },
      "t3": { "prix": 1.132, "occ": 1.02, "n": 448 },
      "t4": { "prix": 1.763, "occ": 1.044, "n": 129 },
      "t5": { "prix": 2.618, "occ": 1.102, "n": 45 }
    }
  },
  "secteurs": [
    "Grenoble",
    "Nord-Est (Meylan, La Tronche, Corenc…)",
    "Est (Saint-Martin-d'Hères, Gières…)",
    "Sud (Échirolles, Eybens, Pont-de-Claix…)",
    "Ouest (Fontaine, Seyssinet, Sassenage…)",
    "Voironnais",
    "Grésivaudan",
    "Stations de montagne"
  ],
  "fourchette": {
    "bas": 0.866,
    "haut": 1.162,
    "detail": "Écart entre sources pour Grenoble (revenu par nuit disponible) : AirROI 30 €, AirDNA 34.7 €, Airbtics 40.3 €"
  },
  "residencePrincipaleNuitsMax": 120
} as const;

// [id, nom, secteur, profil (v=ville, m=montagne), annonces actives, occupation, prix moyen/nuit €, revenu annuel moyen €]
export const COMMUNES_RAW: [string, string, string, 'v' | 'm', number, number, number, number][] = [
  ["grenoble", "Grenoble", "Grenoble", "v", 1452, 0.65, 53, 11700],
  ["meylan", "Meylan", "Nord-Est (Meylan, La Tronche, Corenc…)", "v", 53, 0.66, 57, 12800],
  ["saint-martin-d-heres", "Saint-Martin-d'Hères", "Est (Saint-Martin-d'Hères, Gières…)", "v", 133, 0.66, 43, 9700],
  ["echirolles", "Échirolles", "Sud (Échirolles, Eybens, Pont-de-Claix…)", "v", 58, 0.57, 49, 9400],
  ["fontaine", "Fontaine", "Ouest (Fontaine, Seyssinet, Sassenage…)", "v", 75, 0.58, 55, 10700],
  ["eybens", "Eybens", "Sud (Échirolles, Eybens, Pont-de-Claix…)", "v", 32, 0.53, 59, 10400],
  ["la-tronche", "La Tronche", "Nord-Est (Meylan, La Tronche, Corenc…)", "v", 52, 0.67, 60, 13400],
  ["corenc", "Corenc", "Nord-Est (Meylan, La Tronche, Corenc…)", "v", 21, 0.7, 63, 14600],
  ["gieres", "Gières", "Est (Saint-Martin-d'Hères, Gières…)", "v", 31, 0.55, 48, 9300],
  ["seyssinet-pariset", "Seyssinet-Pariset", "Ouest (Fontaine, Seyssinet, Sassenage…)", "v", 24, 0.59, 49, 9900],
  ["seyssins", "Seyssins", "Ouest (Fontaine, Seyssinet, Sassenage…)", "v", 14, 0.58, 75, 14600],
  ["sassenage", "Sassenage", "Ouest (Fontaine, Seyssinet, Sassenage…)", "v", 21, 0.61, 55, 11300],
  ["saint-egreve", "Saint-Égrève", "Ouest (Fontaine, Seyssinet, Sassenage…)", "v", 38, 0.61, 49, 10200],
  ["saint-martin-le-vinoux", "Saint-Martin-le-Vinoux", "Ouest (Fontaine, Seyssinet, Sassenage…)", "v", 32, 0.62, 52, 11000],
  ["le-pont-de-claix", "Le Pont-de-Claix", "Sud (Échirolles, Eybens, Pont-de-Claix…)", "v", 15, 0.59, 58, 11500],
  ["claix", "Claix", "Sud (Échirolles, Eybens, Pont-de-Claix…)", "v", 25, 0.55, 71, 12800],
  ["varces", "Varces-Allières-et-Risset", "Sud (Échirolles, Eybens, Pont-de-Claix…)", "v", 24, 0.6, 70, 14000],
  ["vif", "Vif", "Sud (Échirolles, Eybens, Pont-de-Claix…)", "v", 25, 0.5, 70, 11500],
  ["vizille", "Vizille", "Sud (Échirolles, Eybens, Pont-de-Claix…)", "v", 41, 0.61, 62, 12800],
  ["domene", "Domène", "Est (Saint-Martin-d'Hères, Gières…)", "v", 16, 0.57, 55, 10600],
  ["voiron", "Voiron", "Voironnais", "v", 123, 0.6, 56, 11500],
  ["voreppe", "Voreppe", "Voironnais", "v", 28, 0.55, 80, 15000],
  ["moirans", "Moirans", "Voironnais", "v", 18, 0.56, 60, 11000],
  ["rives", "Rives", "Voironnais", "v", 17, 0.54, 68, 13000],
  ["crolles", "Crolles", "Grésivaudan", "v", 28, 0.57, 73, 13400],
  ["montbonnot", "Montbonnot-Saint-Martin", "Nord-Est (Meylan, La Tronche, Corenc…)", "v", 13, 0.61, 71, 15300],
  ["saint-ismier", "Saint-Ismier", "Nord-Est (Meylan, La Tronche, Corenc…)", "v", 12, 0.61, 104, 19300],
  ["bernin", "Bernin", "Grésivaudan", "v", 15, 0.55, 91, 14600],
  ["villard-bonnot", "Villard-Bonnot", "Grésivaudan", "v", 22, 0.61, 69, 13900],
  ["le-touvet", "Le Touvet", "Grésivaudan", "v", 17, 0.44, 84, 12600],
  ["pontcharra", "Pontcharra", "Grésivaudan", "v", 18, 0.4, 107, 14000],
  ["chamrousse", "Chamrousse", "Stations de montagne", "m", 193, 0.53, 113, 14200],
  ["villard-de-lans", "Villard-de-Lans", "Stations de montagne", "m", 520, 0.49, 99, 14700],
  ["lans-en-vercors", "Lans-en-Vercors", "Stations de montagne", "m", 84, 0.48, 122, 17800],
  ["les-adrets", "Les Adrets", "Stations de montagne", "m", 51, 0.58, 89, 11600],
  ["allevard", "Allevard", "Stations de montagne", "m", 150, 0.52, 83, 13900]
];
