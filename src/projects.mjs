// Contenu des projets : une entrée = une carte sur l'accueil + une page d'étude de cas.
// Modifier ce fichier puis lancer `node src/build.mjs` pour régénérer le site.

// Les six compétences du BUT Informatique
export const BUT = {
  C1: 'Réaliser un développement d’application',
  C2: 'Optimiser des applications',
  C3: 'Administrer des systèmes communicants',
  C4: 'Gérer des données',
  C5: 'Conduire un projet',
  C6: 'Collaborer au sein d’une équipe',
};

export const projects = [
  {
    slug: 'monster-museum',
    title: 'Monster Museum',
    tagline: 'Jeu multijoueur en ligne sur Roblox : plus de 110 000 lignes de Luau typé, serveur autoritaire et 499 tests automatisés.',
    category: 'Jeu vidéo · Projet personnel',
    featured: true,
    cover: 'assets/img/mm/hero.jpg',
    year: '2026',
    meta: { Rôle: 'Seul développeur (code, game design, 3D, audio)', Durée: 'Depuis novembre 2026', Équipe: 'Solo', Statut: 'En ligne sur Roblox, mis à jour régulièrement' },
    stack: ['Luau (strict)', 'Roblox Studio', 'Rojo', 'Lune (tests)', 'Blender + Python', 'Git', 'Claude Code'],
    but: ['C1', 'C2', 'C4', 'C5'],
    stats: [['118 k', 'lignes de code'], ['499', 'tests automatisés'], ['523', 'commits'], ['60', 'services serveur']],
    summary: `Un jeu Roblox multijoueur où l’on explore des zones, met des monstres KO, les ramène dans son musée et les expose pour gagner de l’argent. Les autres joueurs peuvent voler un monstre pendant son transport : c’est le cœur de l’interaction. Le jeu est public : 7 zones, 58 monstres, 5 langues.`,
    sections: [
      ['Le défi', `Un jeu multijoueur se fait tricher dès que le client décide de quelque chose. Il fallait aussi que les règles du jeu (combat, économie, progression) puissent être testées et équilibrées <em>sans</em> lancer Roblox Studio à chaque fois.`],
      ['Ce que j’ai construit', `<ul>
        <li><strong>Serveur autoritaire</strong> : génération, captures, transport, vol, revenus et sauvegarde sont décidés par le serveur. Chaque RemoteEvent est validé et limité par un seau à jetons par joueur.</li>
        <li><strong>Domaine pur testable</strong> : 53 modules de règles sans API Roblox (machine à états des monstres, économie, construction du musée…), testés hors Studio avec Lune.</li>
        <li><strong>Simulations d’équilibrage</strong> : scripts qui jouent des carrières complètes, des combats et des vols par agents pour calibrer les valeurs de <code>Config/</code>.</li>
        <li><strong>Pipeline de contenu</strong> : modèles low poly générés en Python dans Blender puis importés par des outils d’édition ; 58 monstres et 7 zones.</li>
        <li><strong>Qualité</strong> : typage strict, vérification de types en CI locale, linter (selene), formatage (stylua), localisation complète (aucun texte en dur).</li>
      </ul>`],
      ['Depuis la mise en ligne', `<ul>
        <li><strong>Musée à construire</strong> : le joueur part d’un terrain vide et bâtit son musée pièce par pièce. Cinq grands chantiers avancent en temps réel, même hors ligne.</li>
        <li><strong>Nouveaux systèmes</strong> : compagnons de combat, œufs et fusion, quêtes, chasseur itinérant, classements et boss final, Omnithor.</li>
        <li><strong>Décisions guidées par les mesures</strong> : un entonnoir suit chaque étape du tutoriel. Les pertes de joueurs qu’il a montrées m’ont conduit à refaire tout le début de partie.</li>
        <li><strong>Exploitation</strong> : migrations de sauvegarde versionnées (profil v22), achats confirmés seulement après écriture de la sauvegarde, page du jeu et campagnes publicitaires.</li>
      </ul>`],
      ['Méthode', `Documentation de conception versionnée (règles ✅ validées / 🟡 proposées / ❓ ouvertes), audits réguliers, et un flux de travail assisté par IA avec Claude Code : skills et serveurs MCP sur mesure (Roblox Studio, Blender), toujours relu et vérifié par les tests.`],
    ],
    video: { src: 'assets/video/mm-trailer.mp4', poster: 'assets/video/mm-trailer-poster.jpg', caption: 'Bande-annonce verticale générée par mon pipeline marketing (montage, voix, sous-titres).' },
    gallery: [
      ['assets/img/mm/musee-tycoon.jpg', 'Le nouveau musée, entièrement construit, dans Roblox Studio'],
      ['assets/img/mm/musee-etapes.jpg', 'Les étapes de construction, du terrain vide au musée complet (Blender)', 'contain'],
      ['assets/img/mm/musee-hall.jpg', 'Le hall du musée'],
      ['assets/img/mm/omnithor.jpg', 'Omnithor, le boss final (rendu Blender)'],
      ['assets/img/mm/lobby.jpg', 'Le lobby : zone sécurisée circulaire autour des six musées'],
      ['assets/img/mm/jungle.jpg', 'Zone 3, la jungle : décor low poly généré dans Blender'],
      ['assets/img/mm/thornfang.jpg', 'Thornfang, une des espèces de la zone 1'],
      ['assets/img/mm/primordrax.jpg', 'Primordrax : capture d’une attaque animée'],
      ['assets/img/mm/zone4-echelle.jpg', 'Planche d’échelle des espèces de la zone 4'],
      ['assets/img/mm/ui-boutique.jpg', 'Interface de la boutique'],
      ['assets/img/mm/vitrine.jpg', 'Vitrine centrale du musée'],
      ['assets/img/mm/foret.jpg', 'Zone 2, la forêt'],
    ],
    code: [
      ['mm-statemachine.lua', 'lua', 'src/shared/Domain/MonsterStateMachine.luau', 'Les transitions d’état d’un monstre sont une simple table de données : impossible de passer de « Sauvage » à « Capturé » sans passer par le KO.'],
      ['mm-net.lua', 'lua', 'src/server/Services/Net.luau', 'Anti-spam côté serveur : un seau à jetons par joueur et par remote.'],
    ],
    links: [['Voir le jeu sur Roblox', 'https://www.roblox.com/games/94517605287818/Build-a-Monster-Museum', true]],
  },
  {
    slug: 'dont-crack-it',
    title: 'Don’t Crack It!',
    tagline: 'Mon deuxième jeu Roblox : voler un œuf en voiture et le ramener sans le casser, avec 109 créatures et 20 zones.',
    category: 'Jeu vidéo · Projet personnel',
    cover: 'assets/img/dci/cover.jpg',
    year: '2026',
    meta: { Rôle: 'Seul développeur (code, game design, 3D)', Durée: 'Depuis décembre 2026', Équipe: 'Solo', Statut: 'En développement, pas encore publié' },
    stack: ['Luau (strict)', 'Roblox Studio', 'Rojo', 'Lune (tests)', 'Blender + Python', 'Claude Code'],
    but: ['C1', 'C2', 'C5'],
    stats: [['109', 'créatures animées'], ['20', 'zones et voitures'], ['82', 'tests automatisés'], ['108', 'commits']],
    summary: `Le joueur lance sa voiture en drift, vole un œuf dans le nid d’une maman géante, puis fonce vers sa base en évitant les obstacles. Plus l’œuf arrive intact, plus la créature qui en sort peut être rare.`,
    sections: [
      ['Ce que j’ai construit', `<ul>
        <li><strong>Serveur autoritaire</strong> : zone atteinte, chocs, tirages, argent et sauvegarde sont décidés par le serveur. Le client conduit la voiture et affiche les obstacles.</li>
        <li><strong>Équilibrage par simulation</strong> : un script joue des parties complètes et mesure le temps nécessaire pour atteindre chaque zone, avant tout essai en jeu.</li>
        <li><strong>Chaîne de production 3D</strong> : planche et première forme générées par IA, puis nettoyage, symétrie, peinture, squelette et animations par scripts Python dans Blender.</li>
        <li><strong>Tutoriel et progression</strong> : une consigne à la fois, 16 pots d’échappement, renaissances, quêtes et index des espèces.</li>
      </ul>`],
      ['Réutiliser sans repartir de zéro', `Le projet est extrait de <a href="monster-museum.html">Monster Museum</a> : j’ai repris l’architecture, les outils et les règles de qualité, et un test vérifie que le code ne dépend plus d’aucun module de l’ancien jeu. Le développement est assisté par Claude Code. J’essaie moi-même chaque passe en jeu et mes retours fixent la suivante.`],
    ],
    gallery: [
      ['assets/img/dci/monstres.jpg', 'Vingt des 109 créatures du jeu'],
      ['assets/img/dci/voitures.jpg', 'Cinq des 20 voitures, sous plusieurs angles', 'contain'],
      ['assets/img/dci/animaux-studio.jpg', 'Les premières créatures posées dans Roblox Studio'],
    ],
    code: [['dci-fortune.lua', 'lua', 'src/shared/Domain/DciFortune.luau', 'Les coups de pouce de la chance sont un calcul pur : ils se testent et se simulent sans lancer le jeu.']],
    links: [],
  },
  {
    slug: 'prospection-n8n',
    title: 'Prospection B2B avec n8n',
    tagline: 'Deux workflows n8n qui collectent des annonces, identifient les entreprises et qualifient les signaux avec un LLM contrôlé par du code.',
    category: 'Automatisation · IA',
    cover: 'assets/img/n8n/workflow.svg',
    coverContain: true,
    year: '2026',
    meta: { Rôle: 'Conception et développement', Équipe: 'Solo', Date: 'Décembre 2026', Statut: 'Étude de cas terminée' },
    stack: ['n8n', 'JavaScript', 'API REST', 'GPT-4.1', 'Google Sheets', 'JSON'],
    but: ['C1', 'C3', 'C4'],
    stats: [['66', 'annonces analysées'], ['13', 'envoyées au modèle'], ['4', 'candidats retenus'], ['≈ 0,05 $', 'coût estimé du modèle']],
    summary: `Une entreprise qui recrute pour établir des devis a sans doute un besoin sur ce sujet. Le système part de ce signal public pour proposer une courte liste d’entreprises à contacter, avec la preuve qui justifie chaque choix.`,
    sections: [
      ['Fonctionnement', `<ul>
        <li><strong>Collecter</strong> : une requête à une API d’annonces, puis un filtre qui écarte les cabinets de recrutement et les postes hors sujet. Les offres sont stockées par identifiant, sans doublon.</li>
        <li><strong>Identifier</strong> : l’annuaire public des entreprises donne le SIREN, le secteur et la taille. Un homonyme ambigu est écarté plutôt que deviné.</li>
        <li><strong>Qualifier</strong> : le modèle répond dans un format JSON imposé et doit citer l’annonce.</li>
        <li><strong>Contrôler</strong> : le code vérifie que la citation figure vraiment dans le texte, puis garde un seul signal par entreprise.</li>
      </ul>`],
      ['Ce que ça m’a appris', `Le modèle passe en dernier : les filtres classiques ont réduit 66 annonces à 13 appels, ce qui limite le coût et les erreurs. Exiger une citation vérifiable écarte les réponses inventées. La recherche des bons contacts, elle, demande encore une vérification humaine.`],
    ],
    gallery: [],
    code: [['n8n-preuve.js', 'javascript', 'Nœud Code « Chaleur » (extrait)', 'Une réponse du modèle sans citation retrouvée dans l’annonce est rejetée.']],
    links: [],
  },
  {
    slug: 'maxtcg',
    title: 'MaxTCG',
    tagline: 'Ma boutique e-commerce de cartes à collectionner sous PrestaShop, conçue et exploitée en autonomie.',
    category: 'E-commerce · Projet personnel',
    cover: 'demos/maxtcg/images/hero-cards.png',
    year: '2025 – 2026',
    meta: { Rôle: 'Conception, développement et exploitation', Équipe: 'Solo', Statut: 'Boutique hors ligne, démo disponible' },
    stack: ['PrestaShop', 'PHP', 'SQL', 'HTML / CSS', 'JavaScript'],
    but: ['C1', 'C3', 'C4', 'C5'],
    summary: `Boutique en ligne de cartes Pokémon, One Piece et Riftbound (boosters, displays, accessoires). J’ai géré le thème, le catalogue, les modules et la mise en production.`,
    sections: [
      ['Ce que j’ai fait', `<ul>
        <li>Refonte complète de la page d’accueil (thème sombre jaune/blanc) : bandeau héro, catégories, produits phares, avis clients.</li>
        <li>Construction des blocs de la page d’accueil avec mes propres modules <a href="hookbuilder.html">HookBuilder</a> et <a href="custom-css-js.html">Custom CSS &amp; JS</a>, exportés en JSON pour être réimportés.</li>
        <li>Diagnostic et correction d’un bug PHP provenant d’une requête SQL générée par l’ORM de PrestaShop.</li>
        <li>Rédaction d’un guide de reconstruction complet (catégories par import CSV avec ID forcés, hooks, CSS) pour pouvoir remonter la boutique à l’identique.</li>
      </ul>`],
      ['Ce que ça m’a appris', `Faire tourner un vrai site, c’est autant de l’exploitation que du code : sauvegardes, reproductibilité, documentation. Le guide de reconstruction est né d’une vraie panne.`],
    ],
    gallery: [
      ['demos/maxtcg/images/hero-cards.png', 'Visuel du bandeau d’accueil'],
      ['demos/maxtcg/images/cat-pokemon.png', 'Carte de catégorie Pokémon'],
      ['demos/maxtcg/images/cat-onepiece.png', 'Carte de catégorie One Piece'],
      ['demos/maxtcg/images/cat-riftbounds.png', 'Carte de catégorie Riftbound'],
    ],
    code: [],
    links: [['Tester la boutique', '#essayer', false], ['Ouvrir en plein écran', '../demos/maxtcg/', true]],
    embed: { src: 'demos/maxtcg/', url: 'MaxTCG · version démo',title: 'Essayez la boutique', note: 'Reconstitution fidèle de la boutique, en version autonome : catalogue d’exemple, filtres, fiche produit, panier, code promo MAXTCG10 et commande fictive. Aucun paiement réel.' },
  },
  {
    slug: 'hookbuilder',
    title: 'HookBuilder',
    tagline: 'Module PrestaShop : un constructeur visuel de hooks, dans l’esprit d’Elementor.',
    category: 'Module PrestaShop',
    cover: null,
    coverCode: 'hb-conditions.php',
    year: '2026',
    meta: { Rôle: 'Conception et développement', Cible: 'PrestaShop 1.7+', Statut: 'Utilisé sur la boutique MaxTCG' },
    stack: ['PHP', 'PrestaShop', 'Twig', 'JavaScript', 'SQL', 'JSON'],
    but: ['C1', 'C4'],
    summary: `Un module qui permet d’injecter du contenu HTML dans n’importe quel hook PrestaShop depuis le back-office, sans toucher au thème ni dépendre de modules payants.`,
    sections: [
      ['Fonctionnalités', `<ul>
        <li>Pages personnalisées ou natives, réorganisation des blocs par glisser-déposer.</li>
        <li>Import / export JSON des hooks (un bloc ou une page entière) : la page d’accueil de MaxTCG tient en 5 fichiers JSON.</li>
        <li>Historique des modifications et conditions d’affichage (client connecté, groupe, appareil…) combinables en ET / OU.</li>
        <li>Architecture en services (<code>HookBuilderService</code>, <code>HistoryService</code>, DTO, <code>ThemeCompatibilityService</code>) et conditions extensibles par interface.</li>
      </ul>`],
    ],
    gallery: [],
    code: [['hb-conditions.php', 'php', 'ConditionResolver.php', 'Les conditions d’affichage sont des classes enregistrées dans un registre : un autre module peut ajouter ses propres types.']],
    links: [],
  },
  {
    slug: 'custom-css-js',
    title: 'Custom CSS & JS',
    tagline: 'Module PrestaShop pour éditer le CSS et le JavaScript de chaque page depuis le back-office.',
    category: 'Module PrestaShop',
    cover: null,
    coverCode: 'ccj-header.php',
    year: '2026',
    meta: { Rôle: 'Conception et développement', Cible: 'PrestaShop 1.7 / 8', Statut: 'Utilisé sur la boutique MaxTCG' },
    stack: ['PHP', 'PrestaShop', 'Smarty', 'SQL', 'CSS'],
    but: ['C1', 'C4'],
    summary: `Un éditeur intégré au back-office : un CSS et un JS « global » plus un par type de page (accueil, produit, panier…), injectés automatiquement dans l’en-tête.`,
    sections: [
      ['Fonctionnement', `<ul>
        <li>24 types de pages front-office reconnus, chacun avec son entrée CSS et JS activable.</li>
        <li>Au rendu, le module lit le contrôleur courant et injecte d’abord le code global puis celui de la page, dans cet ordre.</li>
        <li>Requêtes protégées (<code>pSQL</code>), onglet ajouté dans le menu Design.</li>
      </ul>`],
    ],
    gallery: [],
    code: [['ccj-header.php', 'php', 'customcssjs.php', 'Le hook displayHeader assemble le CSS et le JS de la page courante.']],
    links: [],
  },
  {
    slug: 'cgshop',
    title: 'CG:SHOP 2027 Visualizer',
    tagline: 'Outil C++ en ligne de commande qui transforme des données JSON de compétition en un site web complet.',
    category: 'Projet universitaire · Équipe de 5',
    cover: 'demos/cgshop/instance.svg',
    coverContain: true,
    year: '2026',
    meta: { Rôle: 'Développeur (parsing, couverture, tests, mise à jour du site)', Équipe: '5 étudiants, méthode Scrum', Durée: '195 h d’équipe sur 4 sprints' },
    stack: ['C++17', 'Make', 'JSON (nlohmann)', 'SVG', 'HTML', 'Git / GitLab'],
    but: ['C1', 'C2', 'C5', 'C6'],
    stats: [['250', 'instances officielles lues'], ['15 s', 'pour générer tout le site'], ['104', 'tests unitaires']],
    summary: `<a href="https://cgshop.ibr.cs.tu-bs.de/competition/cg-shop-2027/" target="_blank" rel="noopener">CG:SHOP</a> est une compétition internationale d’optimisation géométrique. L’édition 2027 porte sur la tonte d’une pelouse par plusieurs robots. Notre outil ne résout pas le problème : il lit les instances et les solutions et les rend explorables.`,
    sections: [
      ['Mes contributions', `<ul>
        <li>Lecture des fichiers d’instances avec parcours de dossiers, puis lecture des solutions et calcul du score.</li>
        <li>Calcul des cellules non tondues d’une solution, puis <strong>optimisation</strong> pour les grands robots : le robot est découpé en segments, ce qui rend le calcul bien plus rapide.</li>
        <li>Détection des solutions invalides (<code>--check</code>) avec les raisons affichées.</li>
        <li>Un mini-framework de tests unitaires C++ et la cible <code>make tests</code>, puis l’adaptation des tests à la nouvelle architecture.</li>
        <li><strong>Passage à la programmation orientée objet</strong> : adaptation des modèles, du calcul de couverture, des commandes et de la génération HTML / SVG.</li>
        <li><strong>Mise à jour incrémentale</strong> (<code>--update</code>) : l’outil ajoute de nouvelles solutions à un site existant et ne réécrit que les pages concernées.</li>
        <li>Surface tondue par chaque robot, affichée sur les pages de solution.</li>
      </ul>`],
      ['Travail en équipe', `Sprints, backlog, matrice RACI, analyse des risques et feuille de temps générée par script. Branches par user story et merge requests sur le GitLab de l’université, où chaque push compile le programme et lance les tests.`],
    ],
    gallery: [
      ['assets/img/cgshop/RACI.jpg', 'Matrice RACI du projet'],
      ['assets/img/cgshop/risques.jpg', 'Analyse des risques'],
    ],
    code: [],
    links: [['Explorer le site généré', '#essayer', false], ['Ouvrir en plein écran', '../demos/cgshop/site/index.html', true]],
    embed: { src: 'demos/cgshop/site/index.html', url: 'CG:SHOP 2027 · site généré', title: 'Explorez le site généré', note: 'Sortie réelle du programme C++ sur 12 instances de la compétition : liste triable, page de chaque instance et détail des solutions.' },
  },
  {
    slug: 'coffre-mots-de-passe',
    title: 'Gestionnaire de mots de passe',
    tagline: 'Application de bureau JavaFX qui garde les mots de passe dans un coffre chiffré en AES-GCM.',
    category: 'Projet universitaire · R3.04',
    cover: 'assets/img/java/coffre.png',
    coverContain: true,
    year: '2026',
    meta: { Rôle: 'Développement en binôme', Module: 'R3.04', Équipe: '2 étudiants', Statut: 'Terminé' },
    stack: ['Java 17', 'JavaFX', 'Maven', 'JUnit', 'AES-GCM', 'PBKDF2'],
    but: ['C1', 'C4', 'C6'],
    summary: `Un mot de passe maître ouvre le coffre. On y ajoute, modifie et supprime des entrées, et l’application signale les mots de passe expirés ou qui vont bientôt l’être.`,
    sections: [
      ['Points techniques', `<ul>
        <li><strong>Chiffrement</strong> : la clé AES de 256 bits est dérivée du mot de passe maître avec PBKDF2 (600 000 itérations, sel aléatoire). Le mot de passe maître n’est jamais enregistré.</li>
        <li><strong>Intégrité</strong> : AES-GCM détecte un mauvais mot de passe ou un fichier modifié.</li>
        <li><strong>Sauvegarde sûre</strong> : le coffre est écrit dans un fichier temporaire, puis remplacé en une seule opération.</li>
        <li><strong>Architecture</strong> : MVC et patron Stratégie, pour pouvoir changer d’algorithme de chiffrement sans toucher au stockage.</li>
        <li><strong>Livraison</strong> : JAR autonome construit par Maven, 12 tests JUnit et Javadoc.</li>
      </ul>`],
    ],
    gallery: [['assets/img/java/coffre.png', 'Fenêtre principale, avec des données fictives', 'contain']],
    code: [['java-chiffreur.java', 'java', 'securite/ChiffreurAES.java', 'Dérivation de la clé à partir du mot de passe maître.']],
    links: [],
  },
  {
    slug: 'destiny-codex',
    title: 'Destiny 2 Codex',
    tagline: 'Application web client riche qui explore l’équipement de Destiny 2 via l’API officielle de Bungie.',
    category: 'Projet universitaire · R3.01',
    cover: 'assets/img/destiny/armes.jpg',
    year: '2026',
    meta: { Rôle: 'Développement complet', Module: 'R3.01 Développement web', Statut: 'Terminé' },
    stack: ['JavaScript ES6', 'POO', 'Webpack 5', 'API REST', 'HTML / CSS'],
    but: ['C1', 'C4'],
    summary: `Trois écrans : les emplacements d’équipement, la liste des objets d’un emplacement avec recherche par nom et filtre par classe (Titan, Chasseur, Arcaniste), puis la fiche détaillée avec ses statistiques. Tout est construit à partir du manifeste du jeu, en français.`,
    sections: [
      ['Points techniques', `<ul>
        <li>Quatre requêtes dépendantes : manifeste → table des emplacements → table des objets (téléchargée une seule fois et gardée en mémoire) → une requête par statistique.</li>
        <li>Code organisé en classes (<code>Codex</code>, <code>ApiBungie</code>, <code>Affichage</code>…), documenté par un diagramme de classes.</li>
        <li>Affichage limité à 300 cartes pour rester fluide, icône par défaut si l’API n’en fournit pas, clé d’API hors du dépôt.</li>
      </ul>`],
    ],
    gallery: [
      ['assets/img/destiny/menu.jpg', 'Menu des emplacements, construit à partir d’une table de l’API'],
      ['assets/img/destiny/armes.jpg', 'Armes cinétiques : 459 résultats, 300 affichés pour rester fluide'],
      ['assets/img/destiny/casques-filtre.jpg', 'Casques avec recherche par nom et filtre par classe'],
      ['assets/img/destiny/fiche-arme.jpg', 'Fiche d’une arme exotique : statistiques nommées par une requête par statistique', 'contain'],
      ['assets/img/destiny/diagramme_classe_codex.png', 'Diagramme de classes'],
    ],
    code: [['destiny-codex.js', 'javascript', 'src/Codex.js', 'La classe principale enchaîne les requêtes dépendantes.'], ['destiny-api.js', 'javascript', 'src/ApiBungie.js', 'Toutes les requêtes vers l’API passent par une seule classe.']],
    links: [],
  },
  {
    slug: 'chatbot-wordpress',
    title: 'Chatbot IA WordPress',
    tagline: 'Plugin WordPress qui ajoute un assistant IA connecté à OpenAI et qui connaît le contenu du site.',
    category: 'Plugin WordPress · IA',
    cover: null,
    coverCode: 'chatbot.php',
    year: '2025',
    meta: { Rôle: 'Conception et développement', Cible: 'WordPress', Statut: 'Prototype fonctionnel' },
    stack: ['PHP', 'WordPress', 'JavaScript', 'AJAX', 'API OpenAI'],
    but: ['C1', 'C3'],
    summary: `Un widget de chat ajouté en pied de page. Le rôle du bot, le contexte et le lien de contact se règlent dans l’administration ; le bot reçoit les pages du site pour proposer des liens pertinents sous forme de boutons.`,
    sections: [
      ['Fonctionnement', `<ul>
        <li>Échanges en AJAX (<code>admin-ajax.php</code>) entre le widget et PHP.</li>
        <li>Prompt système construit à partir des réglages et des pages WordPress, avec mémoire de la conversation.</li>
        <li>Format de réponse <code>[BUTTON:texte|URL]</code> converti en boutons cliquables côté client.</li>
      </ul>`],
    ],
    gallery: [],
    code: [['chatbot.php', 'php', 'chatbot_plugin.php (extrait)', 'Construction des messages envoyés au modèle.']],
    links: [],
  },
];

// Projets plus courts, sans page dédiée
export const otherProjects = [
  ['Paint the Islands', 'Prototype de jeu Roblox coopératif : repeindre six îles pour les restaurer. Développé avec des agents IA.', ['Luau', 'Rojo', 'Lune']],
  ['Automatisation n8n d’ordonnances', 'Agent n8n qui lit des ordonnances scannées et range les informations extraites dans un tableur.', ['n8n', 'IA', 'Automatisation']],
  ['Station météo connectée', 'Capteurs lus en temps réel sur Arduino.', ['C', 'Arduino']],
  ['Coffre-fort électronique', 'Saisie de code et verrouillage sur Arduino.', ['C++', 'Arduino']],
  ['Simulateur de cryptage sonore', 'Chiffrement d’un signal audio et traitement du signal.', ['Python']],
];
