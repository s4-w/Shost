export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string; // <= 60 chars
  metaDescription: string; // <= 155 chars
  publishedAt: string;
  readTime: string;
  category: string;
  excerpt: string;
  author: string;
  introParagraphs?: string[];
  content: {
    sectionTitle: string;
    paragraphs: string[];
    callout?: string;
  }[];
}

export const BLOG_POSTS: Record<string, BlogPost> = {
  "classement-meuble-de-tourisme-grenoble": {
    slug: "classement-meuble-de-tourisme-grenoble",
    title: "Classer son meublé de tourisme à Grenoble : démarche, coût et avantage fiscal",
    metaTitle: "Classer son meublé de tourisme à Grenoble : démarche et fiscalité",
    metaDescription: "Classement en étoiles d'un meublé de tourisme à Grenoble et en Isère : démarche, durée, coût de la visite et impact sur l'impôt depuis 2025 (abattement 50 % contre 30 %).",
    publishedAt: "15 Décembre 2026",
    readTime: "7 min de lecture",
    category: "Législation & Fiscalité",
    author: "Salah — Fondateur de SHOST Conciergerie",
    excerpt: "Classement en étoiles d'un meublé de tourisme à Grenoble et en Isère : démarche, durée, coût de la visite et impact sur l'impôt depuis 2025 (abattement 50 % contre 30 %).",
    introParagraphs: [
      "Depuis les revenus 2025, un logement loué sur Airbnb n'est plus imposé de la même façon selon qu'il est classé ou non. Pour un propriétaire grenoblois, la différence peut représenter plusieurs centaines d'euros d'impôt par an. Le classement reste pourtant une démarche peu connue. Voici comment il fonctionne et dans quels cas il est intéressant."
    ],
    content: [
      {
        sectionTitle: "Qu'est-ce que le classement d'un meublé de tourisme ?",
        paragraphs: [
          "Le classement attribue au logement une catégorie de 1 à 5 étoiles selon son niveau de confort et d'équipement. Il est **facultatif** et reste **valable 5 ans** ([entreprises.gouv.fr](https://www.entreprises.gouv.fr/espace-entreprises/s-informer-sur-la-reglementation/les-meubles-de-tourisme)).",
          "Il ne remplace pas les obligations habituelles : la déclaration en mairie et le numéro d'enregistrement restent nécessaires, que le logement soit classé ou non. Ces règles sont détaillées dans notre [guide de la réglementation en Isère](/blog/reglementation-location-saisonniere-isere)."
        ]
      },
      {
        sectionTitle: "Ce que le classement change sur vos impôts depuis 2025",
        paragraphs: [
          "La loi Le Meur a durci la fiscalité des meublés de tourisme non classés. Pour les revenus perçus à partir de 2025, au régime micro-BIC ([impots.gouv.fr](https://www.impots.gouv.fr/particulier/questions/je-suis-proprietaire-dune-location-meublee-de-tourisme-quel-est-le-nouveau)) :",
          "| | Meublé non classé | Meublé classé |\n|---|---|---|\n| Plafond de recettes du régime micro | 15 000 € | 77 700 € |\n| Abattement forfaitaire pour charges | 30 % | 50 % |",
          "**Exemple simplifié :** un studio grenoblois qui encaisse 12 000 € de recettes sur l'année.",
          "- Non classé : 30 % d'abattement, la base imposable est de 8 400 €.\n- Classé : 50 % d'abattement, la base imposable est de 6 000 €.",
          "Soit 2 400 € de revenu imposable en moins, sur lesquels s'appliquent votre taux d'imposition et les prélèvements sociaux.",
          "Le plafond compte aussi. Au-delà de 15 000 € de recettes, un meublé non classé sort du régime micro et passe au régime réel, avec une comptabilité plus lourde. Un meublé classé peut rester au micro-BIC jusqu'à 77 700 €. Les règles de bascule tiennent compte des recettes des années précédentes : vérifiez votre situation sur [service-public.gouv.fr](https://entreprendre.service-public.gouv.fr/vosdroits/F39451) ou auprès de votre comptable."
        ]
      },
      {
        sectionTitle: "Les autres avantages du classement",
        paragraphs: [
          "- **Une taxe de séjour à tarif fixe**, selon le nombre d'étoiles, au lieu du pourcentage appliqué aux logements non classés. Le détail pour Grenoble figure dans notre article sur la [taxe de séjour à Grenoble](/blog/taxe-de-sejour-grenoble).\n- **Un repère de qualité pour les voyageurs**, notamment la clientèle étrangère et professionnelle, nombreuse à Grenoble."
        ]
      },
      {
        sectionTitle: "Comment faire classer son logement, étape par étape",
        paragraphs: [
          "1. **Choisir un organisme** accrédité par le COFRAC ou agréé. La liste officielle est publiée par Atout France sur [classement.atout-france.fr](https://www.classement.atout-france.fr/le-classement-des-meubles-de-tourisme). En Isère, la Fédération départementale des offices de tourisme (FDOT Isère, à Grenoble) fait partie des organismes agréés.\n2. **Consulter la grille de critères** d'Atout France pour viser la bonne catégorie : surface, literie, équipements de cuisine, rangements, connexion internet, accessibilité, services proposés.\n3. **Recevoir l'évaluateur** lors d'une visite sur place, en présence du propriétaire ou de son mandataire. Le logement doit être présenté prêt à louer.\n4. **Accepter ou refuser** la proposition de classement remise après la visite. Une fois acceptée, la décision vaut pour 5 ans.",
          "La visite est payante et son prix est fixé librement par chaque organisme. Il est généralement compris entre 100 et 250 € selon la surface. Demandez un devis à plusieurs organismes."
        ]
      },
      {
        sectionTitle: "Le classement est-il intéressant pour votre logement ?",
        paragraphs: [
          "Il l'est presque toujours si vous louez régulièrement en courte durée. Le gain fiscal dépasse vite le coût de la visite, et le classement vous permet de rester au régime micro au-delà de 15 000 € de recettes.",
          "Il l'est moins si vous louez seulement quelques nuits par an votre résidence principale : les recettes restent loin du plafond de 15 000 € et le gain d'abattement reste modeste. Notre article sur la [location de la résidence principale à Grenoble](/blog/louer-residence-principale-airbnb-grenoble) fait le point sur ce cas."
        ]
      },
      {
        sectionTitle: "En résumé",
        paragraphs: [
          "- Le classement est facultatif, valable 5 ans, et va de 1 à 5 étoiles.\n- Depuis 2025, il fait passer l'abattement de 30 % à 50 % et le plafond du micro-BIC de 15 000 € à 77 700 €.\n- La démarche tient en une visite d'un organisme accrédité ou agréé, à commander soi-même.",
          "Vous souhaitez savoir ce que votre logement pourrait rapporter en location courte durée à Grenoble ? [Demandez une estimation gratuite](/#estimateur).",
          "*Article mis à jour le 15 décembre 2026. Cet article donne une information générale et ne remplace pas l'avis d'un expert-comptable.*"
        ]
      }
    ]
  },
  "heriter-appartement-grenoble-vendre-ou-louer": {
    slug: "heriter-appartement-grenoble-vendre-ou-louer",
    title: "Hériter d'un appartement à Grenoble : le vendre, le louer à l'année ou en courte durée ?",
    metaTitle: "Appartement hérité à Grenoble : vendre ou louer ?",
    metaDescription: "Vendre, louer à l'année ou louer en courte durée un appartement hérité à Grenoble : les trois options, les règles de l'indivision et les démarches.",
    publishedAt: "15 Décembre 2026",
    readTime: "4 min de lecture",
    category: "Législation & Fiscalité",
    author: "Salah — Fondateur de SHOST Conciergerie",
    excerpt: "Vendre, louer à l'année ou louer en courte durée un appartement hérité à Grenoble : les trois options, les règles de l'indivision et les démarches.",
    introParagraphs: [
      "Quand un appartement entre dans une succession, la même question revient dans presque toutes les familles : qu'est-ce qu'on en fait ? Pendant qu'on réfléchit, les charges de copropriété, l'assurance et la taxe foncière continuent d'arriver. Voici les trois options possibles, et ce qu'il faut savoir avant de choisir."
    ],
    content: [
      {
        sectionTitle: "Option 1 : vendre",
        paragraphs: [
          "C'est la solution la plus simple quand les héritiers veulent récupérer leur part rapidement, ou quand personne ne peut s'occuper du logement. La vente se prépare avec le notaire chargé de la succession.",
          "Point de vigilance : vendre un bien détenu à plusieurs demande en principe l'accord de tous les héritiers ([Assemblée nationale](https://questions.assemblee-nationale.fr/dyn/14/questions/QANR5L14QE91843.pdf)). Si un seul s'y oppose, la procédure devient plus longue."
        ]
      },
      {
        sectionTitle: "Option 2 : louer à l'année",
        paragraphs: [
          "Un bail d'habitation classique apporte un loyer régulier, avec peu de gestion au quotidien. En contrepartie, le logement est occupé pour plusieurs années : un bail meublé dure au minimum un an, un bail vide trois ans pour un propriétaire particulier. Si la famille envisage de vendre dans un ou deux ans, ce n'est pas le choix le plus souple."
        ]
      },
      {
        sectionTitle: "Option 3 : louer en courte durée en attendant de décider",
        paragraphs: [
          "La location meublée de tourisme permet de louer le logement quelques nuits ou quelques semaines à la fois. Elle convient bien à une famille qui n'a pas encore tranché :",
          "- les revenus des locations peuvent couvrir les charges, l'assurance et la taxe foncière pendant la réflexion ;\n- le logement se libère entre deux séjours, ce qui laisse la possibilité de le vendre ou de le récupérer ;\n- un logement entretenu et occupé se dégrade moins qu'un logement vide pendant des mois.",
          "Elle demande en revanche une vraie organisation : annonce, messages aux voyageurs, arrivées, ménage entre chaque séjour. C'est le travail d'une conciergerie, si aucun héritier n'a le temps de s'en charger."
        ]
      },
      {
        sectionTitle: "Les règles à connaître avant de louer",
        paragraphs: [
          "**Décider à plusieurs**. Tant que la succession n'est pas partagée, les héritiers sont en indivision. Louer le bien fait partie des actes d'administration, qui se décident à la majorité des deux tiers des droits indivis, en informant les autres héritiers ([Actu-Juridique](https://www.actu-juridique.fr/fiscalite/fiscal-finances/indivision-une-reforme-pour-sortir-les-successions-de-limpasse/)). Une réforme de l'indivision successorale est en discussion au Parlement : demandez au notaire la règle applicable au moment de votre décision.",
          "**Déclarer le meublé**. Un appartement hérité n'est la résidence principale d'aucun des héritiers dans la plupart des cas. Il ne relève donc pas du plafond de 120 nuits par an, mais il doit être déclaré comme meublé de tourisme et son numéro d'enregistrement doit apparaître sur chaque annonce. Nous détaillons ces règles dans notre article sur [la location courte durée à Grenoble](/blog/louer-residence-principale-airbnb-grenoble).",
          "**Vérifier la copropriété**. Le règlement de copropriété peut encadrer les meublés de tourisme, et le syndic doit être informé du numéro d'enregistrement.",
          "**Collecter la taxe de séjour**. Elle est due par les voyageurs et perçue par Grenoble-Alpes Métropole. Le calcul est expliqué dans notre article sur [la taxe de séjour à Grenoble](/blog/taxe-de-sejour-grenoble)."
        ]
      },
      {
        sectionTitle: "Comment choisir",
        paragraphs: [
          "| Situation de la famille | Option la plus adaptée |\n| --- | --- |\n| Tout le monde veut vendre rapidement | Vendre |\n| Personne ne veut vendre, mais personne ne peut gérer | Louer à l'année |\n| La famille hésite, ou prévoit de vendre plus tard | Louer en courte durée |\n| Un héritier veut récupérer le logement dans quelques mois | Louer en courte durée |",
          "Pour décider avec des chiffres, [demandez une estimation gratuite](/#estimateur) de ce que le logement rapporterait en courte durée : nous la calculons à partir des logements comparables du quartier.",
          "*Article mis à jour le 15 décembre 2026. Cet article donne une information générale et ne remplace pas l'avis du notaire chargé de la succession.*"
        ]
      }
    ]
  },
  "louer-residence-principale-airbnb-grenoble": {
    slug: "louer-residence-principale-airbnb-grenoble",
    title: "Louer sa résidence principale sur Airbnb à Grenoble : 120 nuits, déclaration et règles 2026",
    metaTitle: "Louer sa résidence principale sur Airbnb à Grenoble (2026)",
    metaDescription: "120 nuits par an, numéro d'enregistrement, copropriété, sanctions : les règles pour louer sa résidence principale en meublé de tourisme à Grenoble.",
    publishedAt: "13 Décembre 2026",
    readTime: "4 min de lecture",
    category: "Législation & Fiscalité",
    author: "Salah — Fondateur de SHOST Conciergerie",
    excerpt: "120 nuits par an, numéro d'enregistrement, copropriété, sanctions : les règles pour louer sa résidence principale en meublé de tourisme à Grenoble.",
    introParagraphs: [
      "Vous partez trois semaines l'été et deux week-ends au ski, et votre appartement de l'Île Verte reste vide pendant ce temps. Le louer à des voyageurs est permis, à condition de respecter quelques règles. Les voici, telles qu'elles s'appliquent à Grenoble fin 2026."
    ],
    content: [
      {
        sectionTitle: "Qu'est-ce qu'une résidence principale ?",
        paragraphs: [
          "C'est le logement que vous occupez au moins huit mois par an. Mécaniquement, vous ne pouvez donc pas le louer plus de quatre mois par année civile comme meublé de tourisme, sauf à obtenir une autorisation de changement d'usage, auquel cas il cesse d'être votre résidence principale ([ministère de la Transition écologique](https://www.ecologie.gouv.fr/politiques-publiques/location-touristique-meublee)).",
          "Si vous louez un logement où vous n'habitez pas (un studio acheté pour investir, [un appartement hérité](/blog/heriter-appartement-grenoble-vendre-ou-louer)), les règles ne sont pas les mêmes : c'est une résidence secondaire, sans plafond de nuits, mais avec ses propres démarches."
        ]
      },
      {
        sectionTitle: "120 nuits par an, ou 90 si la commune le décide",
        paragraphs: [
          "Le plafond national est de 120 jours par année civile. Depuis la loi Le Meur du 19 novembre 2024, une commune peut l'abaisser jusqu'à 90 jours par une délibération motivée ([ministère de la Transition écologique](https://www.ecologie.gouv.fr/politiques-publiques/location-touristique-meublee)).",
          "À Grenoble, nous n'avons trouvé aucune délibération du conseil municipal qui abaisse ce plafond : c'est donc la limite de 120 nuits qui s'applique à notre connaissance. La règle peut changer ; avant de vous engager pour l'année, vérifiez auprès du service urbanisme de la Ville de Grenoble.",
          "Une autre limite s'ajoute, quelle que soit la commune : pas plus de 90 jours consécutifs avec un même client ([Service-Public.fr](https://www.service-public.gouv.fr/particuliers/vosdroits/F33175))."
        ]
      },
      {
        sectionTitle: "Le numéro d'enregistrement",
        paragraphs: [
          "Chaque meublé de tourisme déclaré reçoit un numéro d'enregistrement, que vous devez faire figurer sur chacune de vos annonces, y compris sur Airbnb et Booking ([Service-Public.fr](https://www.service-public.gouv.fr/particuliers/vosdroits/F33175)). Les plateformes ont l'obligation de déconnecter une annonce qui ne contient pas ce numéro ([entreprises.gouv.fr](https://www.entreprises.gouv.fr/espace-entreprises/s-informer-sur-la-reglementation/les-meubles-de-tourisme)).",
          "L'État met en place un téléservice national d'enregistrement, relié à l'« API meublés », annoncé pour le quatrième trimestre 2026 ([entreprises.gouv.fr](https://www.entreprises.gouv.fr/espace-entreprises/s-informer-sur-la-reglementation/lapi-meubles-guichet-unique-de-centralisation)). Si vous avez déjà un numéro, surveillez les annonces de la Ville et de Service-Public : un nouvel enregistrement peut vous être demandé."
        ]
      },
      {
        sectionTitle: "Copropriété, locataire : deux cas particuliers",
        paragraphs: [
          "En copropriété, vous devez signaler votre numéro d'enregistrement au syndic. Si vous êtes locataire, il vous faut l'accord écrit de votre propriétaire, et la location touristique est interdite dans un logement social ([Service-Public.fr](https://www.service-public.gouv.fr/particuliers/vosdroits/F33175)).",
          "Lisez aussi votre règlement de copropriété : pour les règlements établis à partir du 21 novembre 2024, il mentionne si les meublés de tourisme y sont autorisés."
        ]
      },
      {
        sectionTitle: "Les obligations à chaque séjour",
        paragraphs: [
          "- Collecter la taxe de séjour quand elle s'applique. À Grenoble, elle est perçue par Grenoble-Alpes Métropole ; Airbnb la collecte sur les réservations qu'il encaisse. Le détail est dans notre article sur [la taxe de séjour à Grenoble](/blog/taxe-de-sejour-grenoble).\n- Faire remplir une fiche de police aux voyageurs étrangers ([Service-Public.fr](https://www.service-public.gouv.fr/particuliers/vosdroits/F33175)).\n- Tenir le compte des nuits louées dans l'année, pour ne pas dépasser 120."
        ]
      },
      {
        sectionTitle: "Ce que vous risquez",
        paragraphs: [
          "Ne pas déclarer un meublé là où la déclaration est obligatoire expose à une amende civile pouvant aller jusqu'à 5 000 €. Dépasser le plafond annuel, ou ne pas transmettre le nombre de jours loués à la commune, expose à une amende civile de 10 000 € ([Service-Public.fr](https://www.service-public.gouv.fr/particuliers/vosdroits/F33175))."
        ]
      },
      {
        sectionTitle: "En résumé",
        paragraphs: [
          "| Règle | À Grenoble, fin 2026 |\n| --- | --- |\n| Nuits par an (résidence principale) | 120 (aucune baisse à 90 trouvée, à vérifier en mairie) |\n| Jours consécutifs avec un même client | 90 au maximum |\n| Numéro d'enregistrement | Obligatoire sur chaque annonce |\n| Copropriété | Signaler le numéro au syndic |\n| Taxe de séjour | Grenoble-Alpes Métropole |",
          "Vous voulez savoir ce que votre logement rapporterait sur vos semaines d'absence ? [Demandez une estimation gratuite](/#estimateur) : nous la calculons à partir des logements comparables de votre quartier.",
          "*Article mis à jour le 13 décembre 2026. Cet article donne une information générale et ne remplace pas l'avis de la mairie ou d'un professionnel du droit.*"
        ]
      }
    ]
  },
  "taxe-de-sejour-grenoble": {
    slug: "taxe-de-sejour-grenoble",
    title: "Taxe de séjour à Grenoble : combien paient vos voyageurs et qui la reverse",
    metaTitle: "Taxe de séjour à Grenoble : tarifs et calcul pour un meublé",
    metaDescription: "5 % de la nuitée par personne, plafond de 4,18 €, 10 % pour le Département : le calcul de la taxe de séjour d'un meublé à Grenoble, avec un exemple.",
    publishedAt: "13 Décembre 2026",
    readTime: "4 min de lecture",
    category: "Législation & Fiscalité",
    author: "Salah — Fondateur de SHOST Conciergerie",
    excerpt: "5 % de la nuitée par personne, plafond de 4,18 €, 10 % pour le Département : le calcul de la taxe de séjour d'un meublé à Grenoble, avec un exemple.",
    introParagraphs: [
      "Chaque nuit passée dans un meublé de tourisme à Grenoble donne lieu à une taxe de séjour. Ce sont les voyageurs qui la paient, et c'est Grenoble-Alpes Métropole qui la perçoit. Voici comment elle se calcule pour un appartement loué sur Airbnb ou Booking."
    ],
    content: [
      {
        sectionTitle: "Meublé non classé : 5 % de la nuitée par personne",
        paragraphs: [
          "La plupart des logements loués sur les plateformes ne sont pas classés en étoiles. Pour eux, la Métropole applique un taux de 5 % du prix de la nuitée par personne, avec un plafond de 4,18 € par personne et par nuit. La taxe additionnelle de 10 % au profit du Département de l'Isère s'ajoute ensuite ([grille de Grenoble-Alpes Métropole](https://www.grenoblealpesmetropole.fr/cms_viewFile.php?idtf=6972&path=Taxedesejour2027.pdf)).",
          "**Exemple** : deux adultes louent un T2 à 60 € la nuit.",
          "1. Prix par personne : 60 € ÷ 2 = 30 €\n2. Taxe de séjour : 5 % × 30 € = 1,50 € (sous le plafond de 4,18 €)\n3. Taxe départementale : 10 % × 1,50 € = 0,15 €\n4. Total : 1,65 € par personne et par nuit, soit 3,30 € par nuit pour les deux",
          "Pour un séjour de 4 nuits, les voyageurs paient donc 13,20 € de taxe de séjour."
        ]
      },
      {
        sectionTitle: "Meublé classé : un tarif fixe par étoile",
        paragraphs: [
          "Si votre logement est classé, la taxe ne dépend plus du prix mais du nombre d'étoiles. Selon la grille de la Métropole, par personne et par nuit :",
          "| Classement | Tarif par personne et par nuit |\n| --- | --- |\n| 1 étoile | 0,80 € |\n| 2 étoiles | 1,00 € |\n| 3 étoiles | 1,40 € |\n| 4 étoiles | 1,60 € |\n| 5 étoiles | 3,00 € |",
          "Source : [Grenoble-Alpes Métropole](https://www.grenoblealpesmetropole.fr/cms_viewFile.php?idtf=6972&path=Taxedesejour2027.pdf).",
          "Le classement est facultatif et payant. Il peut aussi ouvrir des avantages fiscaux ([Service-Public.fr](https://www.service-public.gouv.fr/particuliers/vosdroits/F33175)) : comparez avant de vous lancer."
        ]
      },
      {
        sectionTitle: "Qui ne paie pas",
        paragraphs: [
          "La grille de la Métropole exonère les personnes de moins de 18 ans, les personnes en hébergement d'urgence ou en relogement temporaire, les travailleurs saisonniers employés dans la commune, et les personnes dont le loyer est inférieur à 1 € par nuit et par personne.",
          "Dans notre exemple, si le couple vient avec un enfant, l'enfant ne paie rien."
        ]
      },
      {
        sectionTitle: "Qui la collecte et la reverse",
        paragraphs: [
          "Quand le voyageur paie par une plateforme qui encaisse pour vous, comme Airbnb, c'est la plateforme qui collecte la taxe et la reverse, si vous louez en tant que particulier. Vérifiez dans votre espace hôte que la collecte est bien active pour Grenoble.",
          "Pour une réservation en direct (un voyageur qui vous paie par virement, par exemple), c'est à vous de collecter la taxe, de la déclarer et de la reverser à Grenoble-Alpes Métropole. Renseignez-vous auprès de la Métropole sur les modalités de déclaration."
        ]
      },
      {
        sectionTitle: "À retenir",
        paragraphs: [
          "- Meublé non classé à Grenoble : 5 % de la nuitée par personne, plafonnés à 4,18 €, plus 10 % pour le Département.\n- Les mineurs ne paient pas.\n- Les plateformes s'en chargent pour les réservations qu'elles encaissent.\n- En direct, la déclaration et le paiement sont pour vous.",
          "Pour les autres règles (120 nuits, numéro d'enregistrement), lisez notre article sur [la location de sa résidence principale à Grenoble](/blog/louer-residence-principale-airbnb-grenoble).",
          "*Article mis à jour le 13 décembre 2026. Les tarifs sont votés par Grenoble-Alpes Métropole et peuvent évoluer : vérifiez la grille en vigueur sur le site de la Métropole.*"
        ]
      }
    ]
  },
  "combien-rapporte-un-airbnb-a-grenoble": {
    slug: "combien-rapporte-un-airbnb-a-grenoble",
    title: "Combien rapporte réellement un Airbnb à Grenoble en 2026 ?",
    metaTitle: "Combien Rapporte un Airbnb à Grenoble en 2026 ?",
    metaDescription: "Chiffres clés, loyers réels, taux d'occupation et simulation de rentabilité pour un meublé touristique à Grenoble selon la localisation et le standing.",
    publishedAt: "12 Mars 2026",
    readTime: "6 min de lecture",
    category: "Rentabilité & Marché",
    author: "Salah — Fondateur de SHOST Conciergerie",
    excerpt: "Analyse chiffrée du marché de la location saisonnière à Grenoble : tarifs à la nuitée, taux d'occupation selon les saisons et simulation concrète de revenus nets propriétaire.",
    content: [
      {
        sectionTitle: "1. Le marché de la location courte durée à Grenoble en quelques chiffres",
        paragraphs: [
          "Grenoble est l'une des métropoles régionales françaises les plus atypiques sur le plan locatif. Contrairement aux stations de ski pures qui subissent une saisonnalité binaire, la capitale des Alpes bénéficie d'une demande active 12 mois sur 12 grâce à sa double casquette : un pôle d'affaires et de recherche scientifique international (CEA, Minatec, ESRF, universités) d'une part, et une porte d'accès privilégiée vers les massifs de Belledonne, de Chartreuse et du Vercors d'autre part. Faire appel à notre [conciergerie Airbnb à Grenoble](/conciergerie-airbnb-grenoble) permet de capter efficacement ces deux clientèles toute l'année.",
          "En 2026, le prix moyen constaté d'une nuitée sur les plateformes comme Airbnb et Booking à Grenoble oscille entre 75 € et 180 € selon la typologie et le niveau de prestation du logement. Le taux d'occupation annuel moyen des biens bien positionnés et professionnels se situe entre 72 % et 84 %."
        ],
        callout: "Constat terrain SHOST : [Tarification dynamique ajustée chaque jour selon la demande.](/services) Elle permet d'adapter vos nuitées aux salons professionnels, vacances scolaires et pics d'activité à Grenoble."
      },
      {
        sectionTitle: "2. Exemples concrets de rentabilité selon la typologie du bien",
        paragraphs: [
          "Studio & T1 au centre-ville (20 à 30 m²) : Idéal pour les congressistes, consultants d'affaires et touristes solos. Prix moyen : 65 € à 95 € / nuit. Taux d'occupation : ~78 %. Revenu brut moyen annuel : 18 500 € à 25 000 €.",
          "Appartement T2 avec chambre séparée (35 à 50 m²) : Le format le plus recherché par les couples de voyageurs et les professionnels en mission de quelques jours. Prix moyen : 90 € à 130 € / nuit. Revenu brut annuel moyen : 24 000 € à 34 000 €.",
          "T3 / T4 familial ou meublé de standing (60 à 100 m²) : Très prisé des familles en transit vers les stations de ski en hiver et en été, ainsi que des équipes de collaborateurs. Prix moyen : 130 € à 240 € / nuit. Revenu brut annuel moyen : 35 000 € à 55 000 €."
        ]
      },
      {
        sectionTitle: "3. Calcul du revenu net réel dans la poche du propriétaire",
        paragraphs: [
          "Pour évaluer votre rentabilité réelle, il ne faut jamais se fier au seul chiffre d'affaires brut. Il est indispensable de déduire : la commission des plateformes (environ 3% à 15% selon le mode de refacturation), les frais de ménage (généralement refacturés à 100% au voyageur), la [commission de conciergerie à 20% TTC sans abonnement](/tarifs) détaillée dans nos honoraires, et les charges d'exploitation (consommables, assurance PNO, fiscalité LMNP).",
          "Grâce au régime fiscal LMNP (Loueur en Meublé Non Professionnel) au réel avec amortissement, la majorité des propriétaires ne paient aucun impôt sur leurs revenus locatifs pendant les 8 à 12 premières années d'exploitation. Pour les logements imposés au régime micro-BIC, l'[avantage fiscal du classement](/blog/classement-meuble-de-tourisme-grenoble) est également à prendre en compte."
        ],
        callout: "Envie de connaître le potentiel de votre adresse exacte ? Utilisez notre estimateur de revenus en ligne ou découvrez [nos services de gestion complète](/services) pour une étude gratuite sur site."
      }
    ]
  },
  "reglementation-location-saisonniere-isere": {
    slug: "reglementation-location-saisonniere-isere",
    title: "Réglementation de la location saisonnière à Grenoble et en Isère : Le Guide 2026",
    metaTitle: "Réglementation Location Saisonnière Isère & Grenoble",
    metaDescription: "Règles 2026 pour louer sur Airbnb à Grenoble et en Isère : déclaration en mairie, plafond 120 jours, numéro d'enregistrement et taxe de séjour.",
    publishedAt: "24 Février 2026",
    readTime: "7 min de lecture",
    category: "Législation & Fiscalité",
    author: "Salah — Fondateur de SHOST Conciergerie",
    excerpt: "Tout ce que vous devez savoir pour louer en toute conformité légale en Isère : numéro d'enregistrement en mairie de Grenoble, limite des 120 jours, changement d'usage et taxe de séjour.",
    content: [
      {
        sectionTitle: "1. La déclaration obligatoire et le numéro d'enregistrement à Grenoble",
        paragraphs: [
          "Depuis l'application des décrets encadrant les meublés de tourisme, la ville de Grenoble a mis en place une procédure d'enregistrement obligatoire par télédéclaration. Tout propriétaire (ou locataire dûment autorisé par son bailleur) souhaitant louer son logement pour de courtes durées doit obtenir un numéro à 13 chiffres délivré par la mairie. SHOST vous accompagne dès le lancement pour réaliser cette démarche.",
          "Ce numéro d'enregistrement doit figurer obligatoirement sur chaque annonce publiée (Airbnb, Abritel, Booking, etc.). L'absence de mention du numéro expose le propriétaire à une amende pouvant atteindre jusqu'à 5 000 € par annonce."
        ],
        callout: "Bonne nouvelle : grâce à [nos services de gestion complète](/services), SHOST vous guide pas à pas dans toutes les démarches administratives pour garantir la stricte conformité légale de votre bien dès le premier jour."
      },
      {
        sectionTitle: "2. Résidence principale vs Résidence secondaire : quelles règles ?",
        paragraphs: [
          "Cas de la résidence principale : Vous pouvez louer librement votre résidence principale dans la limite légale de 120 jours par an (environ 4 mois). Au-delà de ce plafond de 120 jours, le calendrier est bloqué sur les plateformes, sauf motif légitime (obligation professionnelle, raison de santé ou force majeure).",
          "Cas de la résidence secondaire ou investissement locatif : Pour un bien qui n'est pas votre résidence principale, la location touristique est soumise aux règles de changement d'usage de la commune de Grenoble. Certaines zones et typologies imposent des conditions de compensation. Dans les communes périphériques de l'agglomération comme [Voiron](/secteur-voiron), [Meylan](/secteur-meylan) ou la [vallée du Grésivaudan](/secteur-gresivaudan), les contraintes sont souvent plus souples."
        ]
      },
      {
        sectionTitle: "3. Taxe de séjour, assurance et règles de copropriété",
        paragraphs: [
          "Taxe de séjour : Sur Airbnb et la plupart des plateformes majeures, la taxe de séjour de la Métropole de Grenoble (Grenoble-Alpes Métropole) est collectée automatiquement auprès des voyageurs lors de la réservation et reversée directement à la collectivité.",
          "Assurance : Une assurance PNO (Propriétaire Non Occupant) avec extension villégiature / location meublée courte durée est indispensable pour compléter la garantie AirCover d'Airbnb.",
          "Copropriété : Il est fondamental de vérifier le règlement de copropriété de votre immeuble. La clause d'habitation bourgeoise stricte peut limiter ou interdire les locations saisonnières répétées, alors qu'une clause d'habitation bourgeoise simple autorise l'exercice d'une activité meublée dès lors qu'elle ne crée aucun trouble anormal de voisinage. Consultez également [nos tarifs de gestion locative](/tarifs) pour estimer votre rentabilité nette en toute transparence.",
          "À lire aussi : [classer son meublé de tourisme](/blog/classement-meuble-de-tourisme-grenoble) pour réduire son impôt."
        ]
      }
    ]
  },
  "conciergerie-ou-gestion-solo": {
    slug: "conciergerie-ou-gestion-solo",
    title: "Conciergerie Airbnb ou gestion en solo : quel est le meilleur choix ?",
    metaTitle: "Conciergerie ou Gestion Solo Airbnb ? Comparatif",
    metaDescription: "Faut-il gérer seul son Airbnb ou faire appel à une conciergerie à Grenoble ? Comparatif détaillé du temps passé, des revenus nets et de la tranquillité.",
    publishedAt: "5 Février 2026",
    readTime: "5 min de lecture",
    category: "Guide Pratique",
    author: "Salah — Fondateur de SHOST Conciergerie",
    excerpt: "Gérer soi-même son meublé de tourisme ou déléguer à une conciergerie professionnelle ? Analyse du temps requis, des coûts cachés, de la qualité hôtelière et du revenu net final.",
    content: [
      {
        sectionTitle: "1. La réalité du temps investi en gestion autonome",
        paragraphs: [
          "Gérer un logement sur Airbnb demande en moyenne entre 5 et 10 heures par semaine pour un seul appartement : répondre aux messages en moins de 15 minutes (indispensable pour l'algorithme Airbnb), coordonner les arrivées parfois tardives des voyageurs, nettoyer impeccablement le logement, laver et repasser le linge de lit hôtelier, gérer les imprévus (ampoule grillée, problème de wifi à 22h, retard de train).",
          "Pour un propriétaire actif ou résidant à plus de 15 minutes du bien, cette charge mentale devient rapidement insoutenable et conduit souvent à des baisses de notes voyageurs (4.3 au lieu de 4.9)."
        ],
        callout: "Le temps d'un propriétaire est précieux. Déléguer à une conciergerie locale grâce à [nos services clé en main](/services) permet de transformer un second métier chronophage en un véritable revenu 100% passif."
      },
      {
        sectionTitle: "2. Le différentiel de revenus : pourquoi une conciergerie rapporte souvent plus",
        paragraphs: [
          "L'erreur classique consiste à croire que payer [20% de commission selon nos tarifs transparents](/tarifs) réduit votre revenu final de 20%. En pratique, une conciergerie d'élite comme SHOST actionne plusieurs leviers majeurs qui augmentent le chiffre d'affaires global :",
          "• Des photographies professionnelles grand angle HDR et une annonce optimisée SEO qui multiplient par 2 le taux de clic sur la plateforme.",
          "• Une tarification dynamique en temps réel ajustée aux salons professionnels d'Alpexpo (très porteurs entre [Grenoble](/conciergerie-airbnb-grenoble) et [Échirolles](/secteur-echirolles)), aux vacances scolaires, à l'enneigement et aux pics de demande locaux.",
          "• Le statut Superhost, qui rend l'annonce plus visible et rassure les voyageurs.",
          "Avec une conciergerie, l'objectif est qu'après les 20 % d'honoraires, votre revenu net reste au moins égal à celui d'une gestion en solo, grâce à un meilleur taux d'occupation et à des prix ajustés."
        ]
      },
      {
        sectionTitle: "3. Tableau comparatif : Gestion Seul vs Conciergerie SHOST",
        paragraphs: [
          "Temps passé : 6 à 8h / semaine (Gestion Seul) vs 0h / semaine (SHOST).",
          "Réactivité messages voyageurs : Variable selon votre disponibilité vs Réponse rapide aux voyageurs, 7j/7.",
          "Ménage et blanchisserie : À votre charge ou avec prestataire indépendant vs Normes hôtelières strictes avec contrôle qualité photo avant chaque arrivée.",
          "Gestion des imprévus et maintenance : Vous devez vous déplacer en urgence vs Un interlocuteur sur place qui gère l'urgence et fait intervenir un artisan."
        ]
      }
    ]
  }
};
