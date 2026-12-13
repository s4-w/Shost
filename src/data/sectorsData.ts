export interface SectorFaq {
  question: string;
  answer: string;
}

export interface SectorInfo {
  slug: string;
  name: string;
  postalCode: string;
  h1: string;
  intro: string;
  badges: [string, string, string];
  whySection: {
    title: string;
    paragraphs: string[];
  };
  zonesSection: {
    title: string;
    items: string[];
  };
  guestsSection: {
    title: string;
    items: string[];
  };
  managementSection: {
    title: string;
    body: string;
  };
  regulationSection: {
    title: string;
    body: string;
  };
  tipsSection: {
    title: string;
    items: string[];
  };
  faqTitle: string;
  faqs: SectorFaq[];
}

export const SECTORS_DATA: Record<string, SectorInfo> = {
  "conciergerie-airbnb-grenoble": {
    slug: "conciergerie-airbnb-grenoble",
    name: "Grenoble Hyper-Centre & Quartiers",
    postalCode: "38000",
    h1: "Conciergerie Airbnb à Grenoble : hyper-centre, Europole & Presqu'île",
    intro:
      "Grenoble a une particularité rare pour un propriétaire en location courte durée : la ville ne vit pas d'une seule saison. L'hiver, elle est la porte d'entrée des stations de ski de l'Isère. Le reste de l'année, elle accueille chercheurs, ingénieurs, étudiants, patients et familles de patients, congressistes et touristes venus pour la Bastille et les massifs qui l'entourent. SHOST gère votre appartement grenoblois de A à Z pour capter ces différentes clientèles, sans que vous ayez à répondre à un seul message.",
    badges: [
      "Demande toute l'année",
      "Voyageurs d'affaires & tourisme",
      "Tram à moins de 10 min",
    ],
    whySection: {
      title: "Pourquoi louer en courte durée à Grenoble ?",
      paragraphs: [
        "La force de Grenoble, c'est la diversité de sa demande. La **Presqu'île scientifique** concentre de grands centres de recherche internationaux, comme le CEA et le synchrotron européen (ESRF), qui font venir chaque semaine des chercheurs et des ingénieurs pour des missions de quelques jours à quelques semaines. Le **CHU Grenoble Alpes**, avec son site de La Tronche aux portes de la ville, génère lui aussi des séjours réguliers : familles qui accompagnent un proche hospitalisé, internes, professionnels de santé en remplacement.",
        "Côté loisirs, Grenoble est un point de départ naturel vers les stations de ski de Belledonne, de Chartreuse, du Vercors et de l'Oisans. De nombreux skieurs préfèrent dormir en ville, où les logements sont plus accessibles qu'en station, et monter skier à la journée. Enfin, les salons et congrès organisés à **Alpexpo** et **Alpes Congrès**, desservis par le tram A, créent des pics de demande ponctuels que la tarification dynamique permet de valoriser.",
        "Le réseau de tram (cinq lignes) relie l'hyper-centre, la gare, la Presqu'île, le campus et l'hôpital : un logement bien situé n'a pas besoin de parking pour séduire, même si une place reste un vrai plus.",
      ],
    },
    zonesSection: {
      title: "Quartiers & zones couvertes à Grenoble",
      items: [
        "**Hyper-centre et Vieille Ville** (Notre-Dame, Saint-André, Grenette) : clientèle touristique et week-ends, idéal pour les petites surfaces de caractère.",
        "**Championnet et Caserne de Bonne** : quartier vivant, très apprécié des couples et des voyageurs qui veulent tout faire à pied.",
        "**Europole et Gare** : le secteur des déplacements professionnels, à quelques minutes du TGV et des bureaux.",
        "**Presqu'île scientifique** : missions de recherche de moyenne durée, demande stable en semaine.",
        "**Île Verte et La Tronche** : proximité immédiate du CHU, séjours de familles et de soignants.",
        "**Grands Boulevards, Foch et Chavant** : appartements familiaux, bien desservis, polyvalents.",
      ],
    },
    guestsSection: {
      title: "Qui loue un logement à Grenoble ?",
      items: [
        "Chercheurs, ingénieurs et doctorants en mission sur la Presqu'île ;",
        "Familles de patients et professionnels de santé liés au CHU ;",
        "Skieurs et randonneurs qui préfèrent loger en ville ;",
        "Visiteurs de salons et de congrès (Alpexpo, Alpes Congrès) ;",
        "Étudiants internationaux et leurs proches lors de la rentrée et des remises de diplômes.",
      ],
    },
    managementSection: {
      title: "Ce que SHOST gère pour vous à Grenoble",
      body: "Nous créons ou reprenons votre annonce avec un shooting photo professionnel et un texte pensé pour chaque clientèle : on ne présente pas un studio de l'Europole comme un T3 de l'Île Verte. Nous ajustons le prix chaque jour selon la demande (vacances scolaires, salons, week-ends de ski), nous sélectionnons et accueillons les voyageurs, nous organisons le ménage et le linge aux standards hôteliers et nous gérons les petites interventions techniques. Vous suivez vos réservations et vos revenus, sans gérer le quotidien.",
    },
    regulationSection: {
      title: "Réglementation à Grenoble : ce qu'il faut savoir",
      body: "Louer en meublé de tourisme à Grenoble impose quelques règles. Si le logement est votre **résidence principale**, la location touristique est limitée à 120 nuits par an. Un **numéro d'enregistrement** doit apparaître sur toutes vos annonces. Pour une **résidence secondaire**, des démarches supplémentaires peuvent s'appliquer selon les règles de la commune : nous faisons le point avec vous avant la mise en ligne, pour que votre location soit conforme dès le premier jour. Pour aller plus loin : [les règles pour louer sa résidence principale à Grenoble](/blog/louer-residence-principale-airbnb-grenoble) et [le calcul de la taxe de séjour](/blog/taxe-de-sejour-grenoble).",
    },
    tipsSection: {
      title: "Nos conseils pour réussir sa location à Grenoble",
      items: [
        "**Pensez « télétravail ».** Une bonne connexion et un vrai bureau font la différence auprès des chercheurs et des ingénieurs qui restent plusieurs nuits.",
        "**Soignez le rangement ski.** Un espace pour les skis et les chaussures, et un séchoir, sont très appréciés l'hiver.",
        "**Ouvrez les séjours d'une à quatre semaines.** Les missions sur la Presqu'île et les remplacements à l'hôpital remplissent bien les périodes creuses du tourisme.",
      ],
    },
    faqTitle: "Questions fréquentes : conciergerie Airbnb à Grenoble",
    faqs: [
      {
        question: "Quel type de logement fonctionne le mieux à Grenoble ?",
        answer:
          "Les studios et T2 bien situés près du tram sont les plus polyvalents. Les T3 et T4 trouvent leur public auprès des familles et des groupes de skieurs, surtout l'hiver.",
      },
      {
        question: "Faut-il un parking pour louer en hyper-centre ?",
        answer:
          "Ce n'est pas indispensable grâce au tram, mais une place de stationnement rassure les voyageurs venus en voiture, notamment les skieurs.",
      },
      {
        question: "Combien puis-je gagner avec mon appartement grenoblois ?",
        answer:
          "Tout dépend de la surface, de l'emplacement et de l'équipement. Demandez une estimation gratuite : nous l'établissons à partir des logements comparables de votre quartier.",
      },
    ],
  },
  "secteur-voiron": {
    slug: "secteur-voiron",
    name: "Voiron & Pays Voironnais",
    postalCode: "38500",
    h1: "Conciergerie Airbnb à Voiron & dans le Pays Voironnais",
    intro:
      "Voiron n'est pas une simple banlieue de Grenoble : c'est une ville d'environ 20 000 habitants avec son propre attrait touristique. Elle est l'une des portes d'entrée du Parc naturel régional de Chartreuse, elle abrite les célèbres Caves de la Chartreuse et elle se trouve à une quinzaine de minutes du lac de Paladru. Pour un propriétaire, c'est la combinaison idéale : des loisirs nature l'été, une clientèle professionnelle en semaine et des prix d'achat plus doux qu'à Grenoble. SHOST s'occupe de tout pour que votre logement profite de ces atouts.",
    badges: [
      "Porte de la Chartreuse",
      "Lac de Paladru à 15 min",
      "Gare TER Grenoble–Lyon",
    ],
    whySection: {
      title: "Pourquoi louer en courte durée à Voiron ?",
      paragraphs: [
        "Le principal moteur touristique de la ville, ce sont les **Caves de la Chartreuse**. Le site de visite, situé à deux cents mètres de la gare, fait découvrir l'histoire de la célèbre liqueur verte et le savoir-faire des moines chartreux ; il attire des visiteurs toute l'année. Juste au nord, le **lac de Paladru**, surnommé le « Lac Bleu » et cinquième plus grand lac naturel de France, devient l'été la plage des familles de la région : baignade, paddle, randonnée autour du lac.",
        "Le Pays Voironnais est aussi un terrain de jeu pour les sportifs, avec des centaines de kilomètres de sentiers balisés pour la randonnée, le VTT et le trail, et un calendrier de courses nature qui attire des participants de toute la région. Les temps forts de la ville, comme la Fête de la Chartreuse, la Foire de la Saint-Martin ou le festival de jazz, ajoutent des pics de demande ponctuels.",
        "Enfin, Voiron est bien reliée : la gare TER est sur la ligne Grenoble–Lyon, ce qui en fait une base pratique pour les voyageurs d'affaires qui travaillent dans l'agglomération grenobloise ou dans les zones d'activité du Pays Voironnais, et qui préfèrent un logement plus calme.",
      ],
    },
    zonesSection: {
      title: "Quartiers & zones couvertes",
      items: [
        "**Centre-ville de Voiron** : autour de l'église Saint-Bruno et des commerces, à pied de la gare et des Caves de la Chartreuse.",
        "**Quartiers résidentiels de Voiron** : maisons et appartements familiaux, appréciés pour les séjours longs.",
        "**Lac de Paladru** (Charavines, Paladru, Le Pin, Bilieu) : locations de vacances l'été, week-ends au bord de l'eau.",
        "**Voreppe et Moirans** : à mi-chemin de Grenoble, idéal pour les déplacements professionnels.",
        "**Coublevie, Saint-Étienne-de-Crossey et contreforts de Chartreuse** : maisons avec jardin pour les familles et les amoureux de nature.",
      ],
    },
    guestsSection: {
      title: "Qui loue un logement dans le Pays Voironnais ?",
      items: [
        "Familles en vacances au lac de Paladru, surtout en juillet et en août ;",
        "Randonneurs, vététistes et traileurs venus pour la Chartreuse ;",
        "Visiteurs des Caves de la Chartreuse et des événements de la ville ;",
        "Salariés et consultants en mission dans l'agglomération, qui logent hors de Grenoble ;",
        "Proches en visite lors de mariages et de fêtes de famille, fréquents dans la région.",
      ],
    },
    managementSection: {
      title: "Ce que SHOST gère pour vous à Voiron",
      body: "Nous présentons votre logement en mettant en avant ce qui compte ici : la proximité du lac ou de la gare, le jardin, la vue sur la Chartreuse, la possibilité de garer un vélo ou un paddle. Nous adaptons les prix aux saisons, plus hauts l'été au bord du lac et lors des événements, plus attractifs pour les séjours longs hors saison. Accueil des voyageurs, ménage hôtelier, linge et petites réparations : nous gérons tout, vous suivez simplement vos réservations et vos revenus.",
    },
    regulationSection: {
      title: "Réglementation : les points à vérifier",
      body: "Comme partout en France, une **résidence principale** ne peut pas être louée plus de 120 nuits par an en meublé de tourisme, et un **numéro d'enregistrement** doit figurer sur vos annonces. Les règles applicables aux résidences secondaires peuvent varier d'une commune du Pays Voironnais à l'autre : nous vérifions la situation de votre bien avant la mise en ligne.",
    },
    tipsSection: {
      title: "Nos conseils pour réussir sa location à Voiron",
      items: [
        "**Jouez la carte du lac l'été.** Si votre logement est proche de Paladru, quelques équipements de plage (parasol, glacière, sièges) font monter les réservations de juillet et d'août.",
        "**Accueillez les sportifs.** Un local fermé pour les vélos et un point d'eau pour les nettoyer séduisent les vététistes et les traileurs.",
        "**Ne négligez pas l'hiver.** Les séjours d'une à plusieurs semaines pour les professionnels comblent la basse saison touristique.",
      ],
    },
    faqTitle: "Questions fréquentes : conciergerie Airbnb à Voiron",
    faqs: [
      {
        question: "La location courte durée fonctionne-t-elle aussi hors saison à Voiron ?",
        answer:
          "Oui, grâce aux voyageurs professionnels et aux visiteurs des Caves de la Chartreuse. La demande est plus calme qu'en été, mais les séjours sont souvent plus longs.",
      },
      {
        question: "Gérez-vous les maisons au bord du lac de Paladru ?",
        answer:
          "Oui. Nous gérons les logements de Voiron et des communes autour du lac, y compris les locations saisonnières d'été.",
      },
      {
        question: "Mon logement est loin de la gare, est-ce un problème ?",
        answer:
          "Pas forcément : les familles et les sportifs viennent souvent en voiture. Il faut alors bien mettre en avant le stationnement et l'accès à la nature.",
      },
    ],
  },
  "secteur-echirolles": {
    slug: "secteur-echirolles",
    name: "Échirolles & Agglomération Sud",
    postalCode: "38130",
    h1: "Conciergerie Airbnb à Échirolles & dans l'agglomération sud",
    intro:
      "Échirolles est souvent sous-estimée par les propriétaires, à tort. Deuxième pôle de l'agglomération grenobloise, la commune accueille le site Sud du CHU Grenoble Alpes, se trouve à deux pas d'Alpexpo et d'Alpes Congrès, et elle est reliée au centre de Grenoble par le tram A. Les prix d'achat y sont plus accessibles qu'à Grenoble, alors que la demande locative est bien réelle et régulière. SHOST gère votre logement échirollois pour en tirer le meilleur parti.",
    badges: [
      "CHU Grenoble Alpes site Sud",
      "Tram A vers Grenoble",
      "Proche Alpexpo",
    ],
    whySection: {
      title: "Pourquoi louer en courte durée à Échirolles ?",
      paragraphs: [
        "Le premier moteur de la demande, c'est l'**hôpital Sud du CHU Grenoble Alpes**, avenue de Kimberley. Une hospitalisation, des soins sur plusieurs jours ou un accouchement amènent des familles à chercher un logement proche de l'hôpital, souvent pour une semaine ou plus. Les professionnels de santé en remplacement et les internes cherchent eux aussi des logements meublés pour quelques semaines.",
        "Le deuxième moteur, ce sont les **événements du sud grenoblois**. Les salons d'Alpexpo, les congrès d'Alpes Congrès et les concerts du Summum se trouvent juste à la limite d'Échirolles, accessibles en tram. Lors des grands événements, les hôtels de l'agglomération affichent complet et les locations bien placées en profitent.",
        "Enfin, Échirolles est très bien reliée : le **tram A** dessert la commune (La Rampe, Échirolles Gare, Denis Papin) et rejoint le centre de Grenoble sans changement, la gare d'Échirolles est sur le réseau TER et la rocade donne un accès rapide aux autoroutes vers les stations de ski de l'Oisans et du Vercors. Le centre commercial Grand'Place, tout proche, est un atout pratique pour les voyageurs qui restent longtemps.",
      ],
    },
    zonesSection: {
      title: "Quartiers & zones couvertes",
      items: [
        "**Centre-ville et La Rampe** : commerces, services et tram A, polyvalent pour toutes les clientèles.",
        "**Abords de l'hôpital Sud** : la proximité du CHU est le premier critère des familles de patients.",
        "**Village Sud et Essarts** : quartiers résidentiels calmes, adaptés aux séjours longs.",
        "**Secteur gare d'Échirolles** : pratique pour les voyageurs en train et les déplacements professionnels.",
        "**Eybens, Pont-de-Claix et communes du sud** : même demande hospitalière, professionnelle et événementielle.",
      ],
    },
    guestsSection: {
      title: "Qui loue un logement à Échirolles ?",
      items: [
        "Familles de patients du CHU site Sud, pour des séjours d'une à plusieurs semaines ;",
        "Professionnels de santé, internes et remplaçants ;",
        "Visiteurs et exposants des salons d'Alpexpo et congressistes d'Alpes Congrès ;",
        "Spectateurs des concerts et spectacles du Summum ;",
        "Skieurs qui cherchent un logement bien placé sur la route des stations.",
      ],
    },
    managementSection: {
      title: "Ce que SHOST gère pour vous à Échirolles",
      body: "Nous mettons en avant ce qui rassure ces voyageurs : la distance à pied ou en tram jusqu'à l'hôpital et à Alpexpo, le stationnement, la cuisine équipée pour les séjours longs, le calme de la nuit. Nous adaptons les prix aux grands événements de l'agglomération et nous proposons des tarifs dégressifs à la semaine pour les familles de patients. Accueil, remise des clés, ménage hôtelier et entretien : SHOST gère tout.",
    },
    regulationSection: {
      title: "Réglementation : les points à vérifier",
      body: "En **résidence principale**, la location touristique est plafonnée à 120 nuits par an et un **numéro d'enregistrement** doit figurer sur vos annonces. Pour une résidence secondaire, des démarches supplémentaires peuvent être demandées selon la commune : nous vérifions votre situation avant toute mise en ligne.",
    },
    tipsSection: {
      title: "Nos conseils pour réussir sa location à Échirolles",
      items: [
        "**Pensez aux séjours longs.** Une cuisine complète, un lave-linge et des rangements font la différence pour les familles qui accompagnent un proche hospitalisé.",
        "**Soyez précis sur l'accès.** Indiquez clairement le temps de trajet jusqu'à l'hôpital Sud, à Alpexpo et à l'arrêt de tram le plus proche.",
        "**Offrez de la souplesse.** Les dates d'hospitalisation changent souvent : des conditions d'annulation flexibles attirent davantage de réservations.",
      ],
    },
    faqTitle: "Questions fréquentes : conciergerie Airbnb à Échirolles",
    faqs: [
      {
        question: "La location courte durée est-elle rentable à Échirolles ?",
        answer:
          "Les prix d'achat plus bas qu'à Grenoble et une demande régulière liée à l'hôpital et aux événements en font un secteur intéressant. Une estimation gratuite permet de chiffrer le potentiel de votre logement.",
      },
      {
        question: "Les voyageurs ont-ils besoin d'une voiture ?",
        answer:
          "Pas forcément : le tram A relie Échirolles au centre de Grenoble. Une place de parking reste toutefois un atout, notamment pour les skieurs et les visiteurs de salons.",
      },
      {
        question: "Gérez-vous aussi Eybens et Pont-de-Claix ?",
        answer:
          "Oui, nous intervenons dans les communes du sud de l'agglomération grenobloise.",
      },
    ],
  },
  "secteur-meylan": {
    slug: "secteur-meylan",
    name: "Meylan & Inovallée",
    postalCode: "38240",
    h1: "Conciergerie Airbnb à Meylan, Inovallée & Grésivaudan",
    intro:
      "Meylan est l'une des communes les plus résidentielles de l'agglomération grenobloise. Posée sur la rive droite de l'Isère, au pied du Saint-Eynard et face à la chaîne de Belledonne, elle offre un cadre calme et verdoyant tout en accueillant l'un des plus anciens parcs technologiques de France : Inovallée. Résultat, la demande en location courte et moyenne durée y est portée par une clientèle professionnelle exigeante et solvable. SHOST gère votre logement meylanais avec le niveau de service que cette clientèle attend.",
    badges: [
      "Technopole Inovallée",
      "Clientèle cadres & ingénieurs",
      "Vue Belledonne & Chartreuse",
    ],
    whySection: {
      title: "Pourquoi louer en courte durée à Meylan ?",
      paragraphs: [
        "Créée en 1972, la technopole **Inovallée** s'étend sur Meylan et Montbonnot-Saint-Martin. Elle rassemble aujourd'hui près de 380 entreprises et 12 000 emplois, principalement dans le numérique, le logiciel, l'électronique et les technologies avancées. Cette concentration d'entreprises fait venir toute l'année des consultants, des ingénieurs en mission, des formateurs, des clients internationaux et des recrues qui cherchent un logement le temps de s'installer.",
        "Ces voyageurs ont des attentes précises : un logement calme pour bien dormir, un espace de travail confortable, une connexion fiable et la possibilité de rester une ou plusieurs semaines. Ils réservent surtout du lundi au vendredi, ce qui complète très bien la demande touristique du week-end.",
        "Meylan séduit aussi des familles et des touristes qui recherchent le calme plutôt que l'agitation du centre-ville : terrasses, jardins, vue sur les massifs, proximité des sentiers du Saint-Eynard et accès rapide à la vallée du Grésivaudan et aux stations de Belledonne. Grenoble reste à quelques minutes en bus ou en voiture.",
      ],
    },
    zonesSection: {
      title: "Quartiers & zones couvertes",
      items: [
        "**Inovallée** : au plus près des entreprises, la demande en semaine y est la plus régulière.",
        "**Les Béalières** : quartier résidentiel arboré, très apprécié des familles pour les séjours longs.",
        "**Maupertuis et Buclos** : proches des commerces et des transports, polyvalents.",
        "**Haut-Meylan et pied du Saint-Eynard** : maisons et appartements avec vue, positionnement haut de gamme.",
        "**Montbonnot et Corenc** : communes voisines, même clientèle professionnelle et familiale.",
      ],
    },
    guestsSection: {
      title: "Qui loue un logement à Meylan ?",
      items: [
        "Consultants, ingénieurs et formateurs en mission chez les entreprises d'Inovallée ;",
        "Nouvelles recrues et cadres en mutation qui cherchent un pied-à-terre de transition ;",
        "Clients et partenaires étrangers des entreprises de la technopole ;",
        "Familles qui rendent visite à leurs proches dans le Grésivaudan ;",
        "Touristes à la recherche d'un logement calme avec terrasse et vue sur les montagnes.",
      ],
    },
    managementSection: {
      title: "Ce que SHOST gère pour vous à Meylan",
      body: "À Meylan, l'annonce doit rassurer une clientèle professionnelle : photos soignées de l'espace de travail, informations claires sur la connexion, les transports et le stationnement. Nous proposons des tarifs dégressifs pour les séjours d'une à quatre semaines, très recherchés par les entreprises, et nous ajustons les prix chaque jour selon la demande. Accueil, ménage hôtelier, linge de qualité, réapprovisionnement des consommables et petites réparations : nous nous occupons de tout.",
    },
    regulationSection: {
      title: "Réglementation : les points à vérifier",
      body: "La location touristique d'une **résidence principale** est limitée à 120 nuits par an, et un **numéro d'enregistrement** doit apparaître sur vos annonces. Pour une résidence secondaire, des démarches complémentaires peuvent s'appliquer selon la commune. Bon à savoir : les séjours de plusieurs mois pour une mission professionnelle peuvent relever d'un bail mobilité plutôt que du meublé de tourisme. Nous vous conseillons la formule la plus adaptée.",
    },
    tipsSection: {
      title: "Nos conseils pour réussir sa location à Meylan",
      items: [
        "**Misez sur le confort haut de gamme.** Literie de qualité, machine à café, bureau ergonomique : à Meylan, ces détails justifient un prix plus élevé.",
        "**Ouvrez la moyenne durée.** Les missions d'une à quatre semaines remplissent le calendrier en semaine, quand la demande touristique est plus faible.",
        "**Valorisez l'extérieur.** Une terrasse ou un balcon avec vue sur Belledonne fait partie des premiers critères de choix des familles et des touristes.",
      ],
    },
    faqTitle: "Questions fréquentes : conciergerie Airbnb à Meylan",
    faqs: [
      {
        question: "La demande est-elle surtout professionnelle à Meylan ?",
        answer:
          "En semaine, oui, grâce à Inovallée. Le week-end et pendant les vacances, ce sont surtout des familles et des touristes qui réservent.",
      },
      {
        question: "Peut-on louer à des entreprises pour plusieurs semaines ?",
        answer:
          "Oui. Nous proposons des séjours de moyenne durée avec des tarifs adaptés, et nous vous orientons vers le bon cadre juridique selon la durée.",
      },
      {
        question: "Mon appartement n'a pas de vue, est-il intéressant à louer ?",
        answer:
          "Oui, si l'emplacement, le calme et l'équipement sont au rendez-vous. La proximité d'Inovallée et des transports compte souvent plus que la vue pour les voyageurs d'affaires.",
      },
    ],
  },
  "secteur-saint-martin-d-heres": {
    slug: "secteur-saint-martin-d-heres",
    name: "Saint-Martin-d'Hères & Campus",
    postalCode: "38400",
    h1: "Conciergerie Airbnb à Saint-Martin-d'Hères & sur le campus",
    intro:
      "Saint-Martin-d'Hères abrite le cœur de la vie étudiante et scientifique grenobloise : le **domaine universitaire** de l'Université Grenoble Alpes, partagé avec Gières. Chaque année, ce campus fait venir des milliers d'étudiants, de chercheurs, d'enseignants invités et de familles. Pour un propriétaire, cela crée une demande de logements meublés tout au long de l'année, à des moments bien identifiés du calendrier. SHOST gère votre logement martinérois pour capter cette demande.",
    badges: [
      "Domaine universitaire",
      "Trams B, C et D",
      "Gare Grenoble Universités–Gières",
    ],
    whySection: {
      title: "Pourquoi louer en courte durée à Saint-Martin-d'Hères ?",
      paragraphs: [
        "Construit au début des années 1960, le **domaine universitaire** est le principal campus de l'Université Grenoble Alpes. Il rythme la demande locative de la commune. À la **rentrée de septembre**, étudiants et parents cherchent un logement pour quelques jours ou quelques semaines, le temps de trouver une location à l'année. Pendant l'année, **chercheurs invités, doctorants et enseignants** viennent pour des missions, des soutenances, des colloques ou des jurys. En fin d'année, les **remises de diplômes** font venir les familles.",
        "Le campus est aussi un lieu de conférences et de concours, qui attirent des participants venus de toute la France et de l'étranger.",
        "Saint-Martin-d'Hères est très bien desservie : les **trams B et C** traversent le domaine universitaire, le tram D dessert l'est de la commune et la **gare Grenoble Universités–Gières**, sur la ligne vers Chambéry, Annecy et Genève, est à quelques minutes du campus. La rocade sud donne un accès rapide aux autoroutes et à la route de Chamrousse. Les voyageurs rejoignent ainsi facilement le centre de Grenoble, l'hôpital de La Tronche ou les stations de ski.",
      ],
    },
    zonesSection: {
      title: "Quartiers & zones couvertes",
      items: [
        "**Abords du domaine universitaire** : la demande la plus régulière, au plus près des facultés et des laboratoires.",
        "**Centre de Saint-Martin-d'Hères et Neyrpic** : commerces et services, bien relié par le tram.",
        "**Quartiers résidentiels du sud de la commune** : logements familiaux, adaptés aux séjours de plusieurs semaines.",
        "**Gières** : gare Grenoble Universités–Gières et campus à proximité immédiate.",
        "**Poisat et Eybens** : communes voisines, plus calmes, appréciées des familles.",
      ],
    },
    guestsSection: {
      title: "Qui loue un logement à Saint-Martin-d'Hères ?",
      items: [
        "Étudiants et parents à la rentrée, en attente d'un logement à l'année ;",
        "Chercheurs invités, post-doctorants et enseignants en mission ;",
        "Participants à des colloques, concours et jurys organisés sur le campus ;",
        "Familles venues pour une remise de diplôme ou une soutenance de thèse ;",
        "Skieurs qui profitent de l'accès rapide à la rocade et aux stations.",
      ],
    },
    managementSection: {
      title: "Ce que SHOST gère pour vous à Saint-Martin-d'Hères",
      body: "Nous calons la stratégie de prix sur le calendrier universitaire : tarifs plus élevés à la rentrée, lors des remises de diplômes et des grands colloques, offres attractives pour les séjours d'un mois pendant l'année. Nous présentons votre logement avec les informations qui comptent pour ces voyageurs : temps de trajet jusqu'au campus, arrêt de tram le plus proche, espace de travail, connexion. Accueil, ménage hôtelier, linge et maintenance : SHOST s'occupe de tout.",
    },
    regulationSection: {
      title: "Réglementation : les points à vérifier",
      body: "Pour une **résidence principale**, la location touristique est limitée à 120 nuits par an et un **numéro d'enregistrement** doit apparaître sur vos annonces. Pour une résidence secondaire, des démarches complémentaires peuvent s'appliquer selon la commune. Pour les séjours de plusieurs mois (stage, mission de recherche), un bail mobilité peut être plus adapté : nous vous aidons à choisir la bonne formule.",
    },
    tipsSection: {
      title: "Nos conseils pour réussir sa location à Saint-Martin-d'Hères",
      items: [
        "**Anticipez la rentrée.** Ouvrez vos disponibilités de fin août et septembre très tôt : c'est la période la plus demandée.",
        "**Équipez un vrai coin bureau.** Chercheurs et doctorants passent du temps à travailler dans le logement.",
        "**Proposez des séjours d'un mois.** Ils sont très recherchés par les chercheurs invités et comblent les périodes plus calmes de l'année universitaire.",
      ],
    },
    faqTitle: "Questions fréquentes : conciergerie Airbnb à Saint-Martin-d'Hères",
    faqs: [
      {
        question: "La demande baisse-t-elle pendant les vacances universitaires ?",
        answer:
          "Elle change de nature : moins d'étudiants, mais davantage de touristes et de skieurs l'hiver, et de voyageurs de passage l'été. Une tarification dynamique permet de s'adapter.",
      },
      {
        question: "Faut-il être à côté du campus pour bien louer ?",
        answer:
          "La proximité du campus ou d'un arrêt des trams B ou C est un vrai avantage, mais un logement bien relié par les transports fonctionne aussi très bien.",
      },
      {
        question: "Gérez-vous les logements de Gières ?",
        answer:
          "Oui, nous intervenons à Saint-Martin-d'Hères, Gières et dans les communes voisines.",
      },
    ],
  },
  "secteur-gresivaudan": {
    slug: "secteur-gresivaudan",
    name: "Vallée du Grésivaudan",
    postalCode: "38330",
    h1: "Conciergerie Airbnb dans la vallée du Grésivaudan",
    intro:
      "Entre les massifs de Belledonne et de la Chartreuse, la vallée du Grésivaudan s'étire sur environ 45 kilomètres entre Grenoble et Chambéry. La communauté de communes Le Grésivaudan regroupe 43 communes et plus de 100 000 habitants. Ce territoire a un profil unique : une industrie de haute technologie dans la vallée, des stations de ski et de montagne sur les deux versants, et des stations thermales. Pour un propriétaire, cela veut dire une demande à la fois professionnelle et touristique, en hiver comme en été. SHOST gère votre logement dans le Grésivaudan, de la vallée jusqu'aux stations.",
    badges: [
      "Stations de ski Belledonne",
      "Industrie high-tech à Crolles",
      "Thermes d'Allevard",
    ],
    whySection: {
      title: "Pourquoi louer en courte durée dans le Grésivaudan ?",
      paragraphs: [
        "Le premier moteur, c'est l'**industrie**. Le Grésivaudan s'est développé autour de grands noms des semi-conducteurs, comme STMicroelectronics à Crolles et Soitec à Bernin. Ces sites et leurs nombreux sous-traitants font venir des ingénieurs, des techniciens, des auditeurs et des équipes de maintenance pour des missions de quelques jours à plusieurs mois. Ces voyageurs recherchent un logement proche de leur lieu de travail, calme et bien équipé.",
        "Le deuxième moteur, c'est la **montagne**. Côté Belledonne, les stations des **7 Laux** (Prapoutel, Pipay, Le Pleynet), du **Collet d'Allevard** et du Barioz attirent skieurs et familles l'hiver, randonneurs et vététistes l'été. Côté Chartreuse, le plateau des Petites Roches et Saint-Hilaire-du-Touvet sont des sites reconnus pour la randonnée et le parapente. Les stations sont aussi accessibles en car depuis Grenoble et la vallée.",
        "Le troisième moteur, ce sont les **thermes**. Le Grésivaudan compte les deux stations thermales de l'Isère, **Allevard-les-Bains** et Uriage-les-Bains. Les curistes restent en général trois semaines, ce qui garantit des réservations longues et régulières pendant la saison thermale.",
      ],
    },
    zonesSection: {
      title: "Communes & zones couvertes",
      items: [
        "**Crolles, Bernin et Le Versoud** : au plus près des sites industriels, la demande en semaine est la plus forte.",
        "**Montbonnot, Saint-Ismier et Biviers** : communes résidentielles entre Grenoble et la vallée, adaptées aux familles et aux cadres.",
        "**Le Touvet, La Terrasse et le plateau des Petites Roches** : accès à la Chartreuse, randonnée et parapente.",
        "**Allevard-les-Bains et le Collet d'Allevard** : thermes, ski et montagne en famille.",
        "**Les 7 Laux (Prapoutel, Pipay, Le Pleynet) et Theys** : locations au ski l'hiver, nature l'été.",
      ],
    },
    guestsSection: {
      title: "Qui loue un logement dans le Grésivaudan ?",
      items: [
        "Ingénieurs, techniciens et auditeurs en mission dans les sites industriels de la vallée ;",
        "Familles et groupes de skieurs aux 7 Laux et au Collet d'Allevard ;",
        "Curistes des thermes d'Allevard-les-Bains, pour des séjours de trois semaines ;",
        "Randonneurs, vététistes et parapentistes en Belledonne et en Chartreuse ;",
        "Cadres en mutation qui cherchent un logement de transition près de leur nouvel emploi.",
      ],
    },
    managementSection: {
      title: "Ce que SHOST gère pour vous dans le Grésivaudan",
      body: "Chaque logement du Grésivaudan a sa propre clientèle, et nous l'adaptons à elle : tarifs à la semaine et au mois pour les missions industrielles et les cures, prix de saison pour les appartements en station, mise en avant du local à skis, du parking ou de la vue. Nous gérons l'accueil, la remise des clés, le ménage hôtelier, le linge et l'entretien, y compris dans les stations, et nous suivons de près l'état de votre bien entre deux séjours.",
    },
    regulationSection: {
      title: "Réglementation : les points à vérifier",
      body: "En **résidence principale**, la location touristique est limitée à 120 nuits par an et un **numéro d'enregistrement** doit figurer sur vos annonces. Les règles applicables aux résidences secondaires peuvent varier d'une commune à l'autre, notamment en station : nous vérifions la situation de votre bien avant la mise en ligne. Pour les missions de plusieurs mois, un bail mobilité peut être plus adapté.",
    },
    tipsSection: {
      title: "Nos conseils pour réussir sa location dans le Grésivaudan",
      items: [
        "**Visez les missions longues dans la vallée.** Un logement proche de Crolles ou de Bernin, avec bureau et parking, se remplit bien en semaine toute l'année.",
        "**En station, pensez « pieds dans la neige ».** Local à skis, séchoir à chaussures et parking couvert font la différence aux 7 Laux et au Collet.",
        "**Valorisez l'été.** Lacs de montagne, randonnée et VTT permettent de louer les logements de station bien au-delà de la saison de ski.",
      ],
    },
    faqTitle: "Questions fréquentes : conciergerie Airbnb dans le Grésivaudan",
    faqs: [
      {
        question: "Gérez-vous les appartements en station de ski ?",
        answer:
          "Oui, nous gérons des logements aux 7 Laux, au Collet d'Allevard et dans les villages de montagne, avec un ménage et un accueil adaptés aux arrivées du samedi.",
      },
      {
        question: "Un logement dans la vallée peut-il bien se louer sans être en station ?",
        answer:
          "Oui, grâce aux missions industrielles et aux cadres en déplacement. La demande y est souvent plus régulière qu'en station, toute l'année.",
      },
      {
        question: "Les curistes réservent-ils longtemps à l'avance ?",
        answer:
          "Souvent, oui, car les cures thermales se planifient plusieurs semaines à l'avance. C'est une clientèle fidèle qui revient d'une année sur l'autre.",
      },
    ],
  },
};
