import expoLivres from './assets/illus/exposition-livres.jpg'
import enseignant from './assets/illus/enseignant-bambara.jpg'
import adama from './assets/illus/adama-dembele.jpg'

/* Langues nationales (familles, régions et lettres à valider par les commissions de l'AMALAN). */
export const LANGUES = [
  { id: 'bm', nat: 'Bamanankan', fr: 'Bambara', fam: 'Mandé', ecr: "Latin, N'Ko", z: 'Bamako, Ségou, Koulikoro, Sikasso', d: 'Langue la plus parlée du pays et principale langue véhiculaire, très présente dans les médias et la vie urbaine.', k: 'ɛ ɔ ɲ ŋ' },
  { id: 'bomu', nat: 'Bomu', fr: 'Bobo', fam: 'Gur', ecr: 'Latin', z: 'Cercles de San et de Tominian', d: 'Langue des Bwa, parlée au sud-est du pays et de part et d\'autre de la frontière avec le Burkina Faso.', k: 'ɛ ɔ ɲ ŋ' },
  { id: 'bozo', nat: 'Bozo', fr: 'Bozo', fam: 'Mandé', ecr: 'Latin', z: 'Fleuve Niger et Bani : Mopti, Ségou, Djenné', d: 'Langue des communautés de pêcheurs du fleuve, avec plusieurs variétés (jenaama, sorogaama, tiéyaxo…).', k: 'ɛ ɔ ɲ ŋ' },
  { id: 'dgo', nat: 'Dɔgɔsɔ', fr: 'Dogon', fam: 'Dogon', ecr: 'Latin', z: 'Plateau et falaise de Bandiagara, plaine du Séno', d: 'Ensemble de parlers d\'une grande diversité, liés au pays dogon et à son patrimoine culturel.', k: 'ɛ ɔ ɲ ŋ' },
  { id: 'ff', nat: 'Fulfulde', fr: 'Peul', fam: 'Atlantique', ecr: 'Latin, ajami', z: 'Delta intérieur du Niger (Macina), Mopti, tout le pays', d: 'Langue parlée dans toute l\'Afrique de l\'Ouest, très présente dans le delta intérieur du Niger.', k: 'ɓ ɗ ƴ ɲ ŋ' },
  { id: 'mey', nat: 'Hassanya', fr: 'Arabe maure', fam: 'Arabe (sémitique)', ecr: 'Arabe, Latin', z: 'Tombouctou, Taoudéni, nord-ouest', d: 'Variété d\'arabe parlée au nord-ouest du pays, partagée avec la Mauritanie.', k: 'ḥ ṣ ḍ ṭ ẓ ɣ š' },
  { id: 'myk', nat: 'Mamara', fr: 'Minianka', fam: 'Gur', ecr: 'Latin', z: 'Koutiala, Yorosso, San', d: 'Langue du groupe sénoufo parlée dans la région de Koutiala.', k: 'ɛ ɔ ɲ ŋ' },
  { id: 'emk', nat: 'Maninkakan', fr: 'Malinké', fam: 'Mandé', ecr: "Latin, N'Ko", z: 'Kita, Kangaba, Bafoulabé, Kéniéba', d: 'Langue du Manding historique, berceau de l\'Empire du Mali et de la tradition des griots.', k: 'ɛ ɔ ɲ ŋ' },
  { id: 'snk', nat: 'Soninké', fr: 'Sarakolé', fam: 'Mandé', ecr: 'Latin, ajami', z: 'Kayes, Nioro du Sahel, Yélimané, Diéma', d: 'Langue de l\'ancien Empire du Ghana, parlée à l\'ouest du pays et dans une large diaspora.', k: 'ɲ ŋ' },
  { id: 'son', nat: 'Soŋoy', fr: 'Songhaï', fam: 'Songhay', ecr: 'Latin, ajami', z: 'Gao, Tombouctou, boucle du Niger', d: 'Langue de l\'Empire songhaï, parlée le long de la boucle du Niger.', k: 'ɲ ŋ š ž' },
  { id: 'sen', nat: 'Syenara', fr: 'Sénoufo', fam: 'Gur', ecr: 'Latin', z: 'Sikasso, Kadiolo', d: 'Langue sénoufo de l\'extrême sud, partagée avec la Côte d\'Ivoire et le Burkina Faso.', k: 'ɛ ɔ ɲ ŋ' },
  { id: 'taq', nat: 'Tămašăɣt', fr: 'Tamasheq', fam: 'Berbère', ecr: 'Latin, Tifinagh', z: 'Kidal, Gao, Ménaka, Tombouctou', d: 'Langue touarègue du nord, avec sa propre écriture traditionnelle, le tifinagh.', k: 'ă ə š ɣ ḍ ṭ ẓ' },
  { id: 'kao', nat: 'Xaasongaxanŋo', fr: 'Khassonké', fam: 'Mandé', ecr: 'Latin', z: 'Région de Kayes : Kayes, Bafoulabé', d: 'Langue du Khasso, proche du malinké, parlée dans la région de Kayes.', k: 'ɛ ɔ ɲ ŋ' },
]

export const MISSIONS = [
  { k: 'r', t: 'Recherche', s: 'Décrire les langues, leurs variantes et leur grammaire ; documenter le patrimoine oral.', l: ['Enquêtes de terrain et description linguistique', 'Collecte de contes, récits et savoirs oraux', 'Études sur l\'usage des langues dans la société'] },
  { k: 'n', t: 'Normalisation', s: 'Alphabets, orthographe et terminologie pour l\'administration, la science et le numérique.', l: ['Alphabets et règles d\'orthographe', 'Terminologies spécialisées', 'Harmonisation entre les langues'] },
  { k: 'e', t: 'Édition', s: 'Dictionnaires, lexiques, manuels et littérature dans les treize langues.', l: ['Dictionnaires et lexiques bilingues', 'Manuels scolaires et livres de lecture', 'Revue scientifique de l\'Académie'] },
  { k: 'f', t: 'Formation', s: 'Former enseignants, traducteurs, journalistes et agents publics.', l: ['Formation des enseignants', 'Traduction et interprétation', 'Accompagnement des médias et des administrations'] },
  { k: 'd', t: 'Numérique', s: 'Faire entrer les langues nationales dans les ordinateurs, les téléphones et le web.', l: ['Polices et claviers', 'Corpus et outils de traitement automatique', 'Contenus en ligne dans les treize langues'] },
]

const HATCH = 'repeating-linear-gradient(135deg,var(--sf) 0 14px,var(--bd) 14px 28px)'
const img = (src) => `center/cover url(${src})`

/* Articles complets : id = adresse de la page (#actualite-<id>) ; corps = suite de [type, texte] ('q' question, 'a' réponse, 'p' paragraphe) */
const ENTRETIEN_DEMBELE = {
  id: 'adama-dembele-13-langues',
  c: 'Presse',
  d: 'Entretien',
  t: 'Adama Dembélé (AMALAN) : « Il y a 13 langues nationales au Mali »',
  p: "Dans un entretien accordé à Mali Tribune, Adama Dembélé présente le rôle de l'Académie : recherche, traduction, politique linguistique et lexiques spécialisés dans les 13 langues nationales.",
  g: `center 18%/cover url(${adama})`,
  img: adama,
  invite: 'Adama Dembélé',
  alt: "Adama Dembélé, de l'Académie Malienne des Langues, à son bureau",
  auteur: 'Propos recueillis par Aminata Agaly Yattara',
  source: { nom: 'Mali Tribune, repris par Maliweb', url: 'https://www.maliweb.net/art-culture/adama-dembele-academie-malienne-des-langues-amalan-il-y-a-13-langues-nationales-au-mali-2973219.html' },
  corps: [
    ['a', "L'Amalan est un institut de recherche, qui a été créé le 13 septembre 2012. C'est dans le cadre de la recherche et de la promotion sur les 13 langues nationales retenues par le Mali."],
    ['q', "Au-delà de la promotion, est-ce qu'Amalan joue d'autres rôles par rapport aux langues nationales ?"],
    ['a', "Dans le cadre de la promotion des 13 langues, des recherches sont faites afin de produire des documents pour servir les locuteurs de ces différentes langues nationales. En plus, l'Amalan fait la traduction des documents officiels et pour des particuliers. Ces documents sont utilisés pour faire comprendre certaines choses qui sont dans la langue française qui souvent ne sont pas tellement bien comprises par les locuteurs ou bien les usagers par qui les documents sont utilisés. Ces documents permettent à ces commanditaires, ceux qui viennent vers nous avec leurs documents pour pouvoir bien communiquer, bien faire passer leurs messages au niveau de la population à la base."],
    ['q', 'Quelles sont les 13 langues nationales ?'],
    ['a', 'Le Bamanakan, le Fulfuldé, le Sinara, le Tamasheq, le Assania, le Manigakan, le Kassogué, le Songhoy, le Bômu, le Mamaran (les mianka), le Dôkôssô (dogon), le Bozo.'],
    ['q', "Sur quelles bases les 13 langues ont été choisies comme langues nationales étant donné qu'il y a plusieurs langues ?"],
    ['a', "C'est une loi, sur la base de recherches, qui a retenu ces 13 langues. Les recherches continuent sur les autres langues. Quand ces autres langues seront expérimentées peut-être que l'Etat va prendre des lois pour les retenir aussi. Par exemple pour le Samôkô, les documents sont faits dessus mais l'Etat ne l'a pas encore retenu."],
    ['q', 'Y a-t-il une politique de promotion de ces 13 langues à Amalan ?'],
    ['a', "Effectivement, il y a le document de politiques linguistiques qui a été élaboré en son temps par l'Institut des langues Abdoulaye Barry (ILAB). L'Amalan est sorti de l'ILAB, qui a été créé en 2001 après l'éclatement de l'ex DNAFLA. Et après c'est ILAB qui a participé à l'élaboration de ce document de politique linguistique qui a été adopté par le conseil de ministre en 2014. C'est l'Amalan qui est chargé de la mise en œuvre de ce document de politique linguistique au Mali. Donc, nous avons même commencé à le traduire dans les 13 langues. Nous avons déjà fait la traduction de la première partie, il reste la deuxième partie. Quand ce document sera totalement traduit, l'Amalan va essayer de vulgariser auprès des populations à la base pour que ce document puisse être bien compris et que les populations puissent s'en approprier."],
    ['q', 'Donc il y a des linguistes qui peuvent écrire dans ces 13 langues ?'],
    ['a', "Individuellement chacun de nous peut produire un document dans sa langue qu'il utilise ici. En dehors de ça l'Amalan a initié l'élaboration des documents dans chacune de ces langues aussi. Nous avons la grammaire de référence qui a été faite par les différentes unités linguistiques et il y a aussi les lexiques spécialisés qui ont été élaborés. Ça a commencé depuis le temps de l'ILAB et l'Amalan qui a hérité de l'ILAB continue à les produire également dans les différents domaines. Nous avons les lexiques spécialisés en milieu scolaire art et linguistique, nous avons des lexiques spécialisés en histoire et géographie, lexique spécialisé en politique administrative et puis les lexiques spécialisés en science naturelle mathématique et physique chimie. Nous avons eu à élaborer ces documents et chaque unité a produit à son niveau."],
    ['q', "Pensez-vous qu'une de nos langues nationales pourrait nous servir au-delà de nos frontières au point d'en faire la langue officielle ?"],
    ['a', "C'est une décision politique. Ce que je peux dire pour le moment, le Mali est dans une logique de laisser les langues compétir et si une langue arrive à s'imposer, comme les gens sont en train de constater actuellement, c'est la langue Bamanakan qui est en train de s'imposer. On peut donner la chance à cette langue aussi d'être utilisée comme langue de travail. Effectivement, on a vu dans beaucoup de pays aussi il y a plusieurs langues qui sont parlées, mais y en a ils ont pu instituer une langue comme officielle donc à côté du français. Mais, je ne pense pas que le Mali soit dans cette logique d'abandonner totalement le français. C'est-à-dire on peut utiliser le français en plus de ça aussi décréter une de nos langues comme officielle et ces deux seront utilisées."],
    ['q', 'Quelle est la différence entre une langue officielle et une langue nationale ?'],
    ['a', "La langue nationale du Mali est le français et c'est cette langue qui est utilisée dans nos administrations. C'est une langue de travail dans nos administrations. Les langues nationales, ce sont nos différentes langues aussi appelées langues maternelles, mais qui ne sont pas utilisées. Il n'y a pas de document de loi, de texte juridique pour les instituer comme langue de travail dans nos administrations. Même si les gens les utilisent dans nos administrations, il n'y a pas de textes juridiques qui les instituent comme langue de travail dans nos administrations. Quand ces langues seront retenues comme langues officielles désormais nos textes administratifs seront traduits dans toutes ces langues ou bien si c'est une seule langue qui est retenue."],
  ],
}

/* Articles d'exemple, à remplacer par les publications de l'Académie. */
const ARTICLES = [
  ENTRETIEN_DEMBELE,
  { c: 'Événement', d: '21 février', t: 'Journée internationale de la langue maternelle', p: 'Lectures publiques, contes et ateliers d\'écriture dans les treize langues nationales.', g: img(expoLivres), img: expoLivres, alt: 'Exposition de livres en langues nationales' },
  { c: 'Atelier', d: 'Novembre', t: 'Terminologie du numérique', p: 'Des linguistes de chaque langue proposent des termes communs pour l\'informatique et le téléphone.', g: HATCH },
  { c: 'Publication', d: 'Octobre', t: 'Collection de lexiques bilingues', p: 'Des lexiques langue nationale – français pour l\'école et l\'administration.', g: HATCH },
  { c: 'Formation', d: 'Septembre', t: 'Former les enseignants des classes bilingues', p: 'Une session sur la lecture et l\'écriture en langues nationales.', g: img(enseignant), img: enseignant, alt: 'Un enseignant donne un cours de bambara' },
  { c: 'Événement', d: '13 septembre', t: 'Anniversaire de l\'Académie', p: 'Une journée portes ouvertes pour présenter les travaux des commissions linguistiques.', g: HATCH },
  { c: 'Publication', d: 'Juillet', t: 'Guide d\'orthographe des langues nationales', p: 'Un guide pratique des règles d\'écriture pour le grand public.', g: HATCH },
]

/* Adresse de page de chaque article : id fourni, sinon tirée du titre */
const slug = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
export const NEWS = ARTICLES.map((n) => ({ ...n, id: n.id || slug(n.t) }))

export const NAV = [
  ['accueil', 'Accueil'],
  ['academie', "L'Académie"],
  ['langues', 'Les 13 langues'],
  ['missions', 'Missions'],
  ['ressources', 'Ressources'],
  ['actualites', 'Actualités'],
  ['contact', 'Contact'],
]

/* Couleurs alternées (vert / or / rouge) */
export const TILE = ['t0', 't1', 't2']
export const BG = ['var(--vi)', 'var(--cy)', 'var(--pk)']
export const FG = ['#fff', '#0f1a12', '#fff']

export const num = (i) => String(i + 1).padStart(2, '0')
export const letters = (l) => l.k.split(' ')
