const aeroport = "Aéroport Marco-Polo de Venise";
const ouest = "Ortisei";
const est = "Cortina d’Ampezzo";

const etapes = [
  {
    ville: ouest,
    region: "Val Gardena · Tyrol du Sud",
    logement: "Appartement près de la place Sant’Antonio, à pied des bus et des remontées de Seceda et de l’Alpe di Siusi.",
    jours: [
      {
        titre: "De la lagune au Val Gardena",
        route: [aeroport, "Verona Nord A22", "Bolzano Nord A22", ouest], km: 315, minutes: 245,
        programme: "Choisir un vol du matin. Récupérer la voiture à Marco-Polo et suivre l’A4 vers Vérone puis l’A22 vers le Brenner. Faire une pause déjeuner en route. À Ortisei, poser les valises pour sept nuits et traverser la rue piétonne jusqu’à la petite église Sant’Antonio. Acheter du pain de seigle et du speck pour le premier pique-nique."
      },
      {
        titre: "Les aiguilles de Seceda",
        marche: "1 h 30 · Modérée",
        programme: "Monter depuis Ortisei par les deux remontées de Furnes et Seceda. Suivre le balisage jusqu’au belvédère sur les Odle, en restant en retrait de la crête. Descendre vers le refuge Sofie pour les premiers canederli, ces boulettes de pain du Tyrol. Remonter à la gare à temps pour la dernière cabine. Si les nuages cachent la crête, permuter avec le jour 7."
      },
      {
        titre: "Les prairies de l’Alpe di Siusi",
        marche: "2 à 3 h · Modérée",
        programme: "Rejoindre à pied la télécabine Mont Sëuc depuis le village plutôt que de prendre la route réglementée du plateau. Descendre par les alpages vers la malga Sanon, avec le Sassolungo en toile de fond. Garder des forces pour la remontée à la gare par le même sentier. Les prés de fauche s’admirent depuis les chemins."
      },
      {
        titre: "Une journée sous les arcades de Bolzano",
        route: [ouest, "Parking Bolzano Centro", ouest], km: 76, minutes: 100,
        programme: "Laisser la voiture hors de la zone à trafic limité et rejoindre la piazza Walther. Réserver l’entrée du musée archéologique pour faire connaissance avec Ötzi. Déjeuner sous les arcades de la via dei Portici puis composer le dîner sur les étals de la piazza delle Erbe. Une sortie à garder pour un jour de pluie."
      },
      {
        titre: "Les clochers du Val di Funes",
        route: [ouest, "Santa Maddalena, Funes", ouest], km: 72, minutes: 100,
        marche: "2 h · Modérée",
        programme: "Depuis le parking public de Santa Maddalena, monter à pied vers l’église puis suivre le sentier panoramique au-dessus des fermes. Chercher l’alignement du clocher avec les dents des Odle. Après un strudel, descendre vers Ranui pour voir la chapelle San Giovanni depuis le point de vue public. Rentrer par la vallée."
      },
      {
        titre: "Au fond du vallon de Vallunga",
        marche: "2 à 3 h · Facile",
        programme: "Rejoindre Selva en bus puis le départ de Vallunga à La Ciajota. Passer la chapelle San Silvestro et avancer sur le large chemin entre les falaises. Choisir ensemble le coin du pique-nique et revenir par le même chemin : la balade se raccourcit à volonté. Au retour, faire une halte à Selva pour une glace."
      },
      {
        titre: "Ortisei au fil du bois",
        marche: "1 h · Facile",
        programme: "Matinée libre pour une lessive et le marché s’il a lieu. Au musée Gherdëina, découvrir les jouets en bois et les sculptures de la vallée. Suivre ensuite la promenade Luis Trenker sur l’ancienne voie ferrée. C’est aussi la journée de réserve pour une sortie en altitude reportée. Préparer les sacs pour l’unique déménagement."
      }
    ]
  },
  {
    ville: est,
    region: "Ampezzo · Vénétie",
    logement: "Appartement avec parking privé dans le quartier de Majon, à quelques pas de l’ancienne voie ferrée qui mène au centre.",
    jours: [
      {
        titre: "La traversée des grands cols",
        route: [ouest, "Passo Gardena", "Corvara in Badia", "Passo Valparola", est], km: 75, minutes: 130,
        programme: "Quitter Ortisei après le petit déjeuner. Faire une pause au col Gardena face aux parois du Sella, déjeuner à Corvara puis passer par les cols Valparola et Falzarego. Vérifier l’ouverture des cols avant le départ ; en cas de fermeture, préférer la vallée de la Pusteria via Brunico et Dobbiaco. S’installer à Cortina pour six nuits."
      },
      {
        titre: "Les tours de pierre des Cinque Torri",
        route: [est, "Bai de Dones", est], km: 30, minutes: 50,
        marche: "1 h 30 à 2 h · Modérée",
        programme: "Depuis Bai de Dones, monter en télésiège au refuge Scoiattoli. À quatre, parcourir les sentiers balisés du musée en plein air de la Grande Guerre, entre tranchées restaurées et blocs de dolomie. Regarder les grimpeurs depuis le chemin, puis partager une assiette de polenta aux champignons avant de reprendre le télésiège."
      },
      {
        titre: "Les reflets du lac de Braies",
        route: [est, "Lago di Braies", est], km: 96, minutes: 120,
        marche: "1 h 30 à 2 h · Modérée",
        programme: "Rejoindre le lac via Dobbiaco avec un stationnement confirmé si l’accès est contingenté. Partir du hangar à barques et faire le tour du lac si le sentier est ouvert. Pour éviter les escaliers et les passages étroits, rester sur la rive ouest et revenir sur ses pas. Sans créneau, se rabattre sur le lac de Dobbiaco."
      },
      {
        titre: "Le tour des Tre Cime di Lavaredo",
        route: [est, "Misurina", "Rifugio Auronzo", "Misurina", est], km: 48, minutes: 95,
        marche: "4 à 5 h · Soutenue · 10 km",
        programme: "Avec la réservation d’accès, monter tôt au refuge Auronzo. Si la boucle est sèche, dégagée et ouverte, suivre le 101 par le refuge Lavaredo et la Forcella Lavaredo jusqu’au refuge Locatelli. Revenir par le 105 et les pâturages de Langalm. Variante courte : aller-retour jusqu’au refuge Lavaredo. En cas d’orage annoncé, rester en vallée."
      },
      {
        titre: "Une pause à Cortina",
        marche: "1 h · Facile",
        programme: "Laisser dormir la voiture. Descendre par la promenade de l’ancienne voie ferrée jusqu’à l’ancienne gare et flâner sur le corso Italia. Chercher les fossiles du musée paléontologique Rinaldo Zardini aux heures d’ouverture. Retour à l’appartement pour cuisiner ensemble des casunziei, les raviolis roses à la betterave."
      },
      {
        titre: "Dernier balcon sur les Tofane",
        marche: "1 à 2 h · Modérée",
        programme: "Depuis le centre, prendre le téléphérique du Faloria. Au départ de la gare supérieure, suivre le sentier vers le refuge Capanna Tondi, en aller-retour partiel selon la forme du groupe. Les Tofane se dressent de l’autre côté de la vallée. Redescendre en cabine. Garder cette journée flexible en cas de report des Tre Cime, sous réserve de disponibilité."
      },
      {
        titre: "Retour à Venise par le Cadore",
        route: [est, "Tai di Cadore", aeroport], km: 150, minutes: 140,
        programme: "Choisir un vol en fin de journée pour conserver la dernière nuit à Cortina. Descendre la vallée du Boite, rejoindre l’A27 à Ponte nelle Alpi et poursuivre vers Marco-Polo. Prévoir une marge pour les bouchons, le plein, la restitution de la voiture et le délai d’enregistrement de la compagnie."
      }
    ]
  }
];
